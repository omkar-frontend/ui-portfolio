// Runs after `vite build`: renders every page in src/entry-server.tsx to static HTML so crawlers and
// link-preview bots see real content, then writes robots.txt and (when VITE_SITE_URL is set) sitemap.xml.
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { loadEnv } from "vite";

const dist = path.resolve("dist");
const ssrDir = path.resolve("dist-ssr");
const env = loadEnv("production", process.cwd(), "VITE_");
const siteUrl = (process.env.VITE_SITE_URL ?? env.VITE_SITE_URL ?? "").replace(/\/$/, "");

// A missing value breaks the contact form or the social previews without any visible error, so stop the build.
const required = ["VITE_BACKEND_URL", "VITE_TURNSTILE_SITE_KEY", "VITE_SITE_URL"];
const missing = required.filter((name) => !(process.env[name] ?? env[name]));
if (missing.length) {
  console.error(`Missing build env: ${missing.join(", ")}. Set them in the host or in frontend/.env.`);
  process.exit(1);
}

const { render, pages } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const template = await readFile(path.join(dist, "index.html"), "utf8");

const escapeAttr = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function setMeta(html, attr, key, content) {
  const pattern = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`);
  return pattern.test(html)
    ? html.replace(pattern, `$1${escapeAttr(content)}$2`)
    : html.replace("</head>", `    <meta ${attr}="${key}" content="${escapeAttr(content)}" />\n  </head>`);
}

function outputFile(pagePath) {
  if (pagePath === "/") return "index.html";
  if (pagePath === "/404") return "404.html";
  // Served without the extension thanks to `cleanUrls` in vercel.json.
  return `${pagePath.slice(1)}.html`;
}

for (const page of pages) {
  const appHtml = await render(page.path);
  let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(page.meta.title)}</title>`);
  html = setMeta(html, "name", "description", page.meta.description);
  html = setMeta(html, "property", "og:title", page.meta.title);
  html = setMeta(html, "property", "og:description", page.meta.description);
  html = setMeta(html, "name", "twitter:title", page.meta.title);
  html = setMeta(html, "name", "twitter:description", page.meta.description);

  if (siteUrl) {
    const url = page.path === "/" ? `${siteUrl}/` : `${siteUrl}${page.path}`;
    if (page.path !== "/404") {
      html = html.replace("</head>", `    <link rel="canonical" href="${url}" />\n  </head>`);
      html = setMeta(html, "property", "og:url", url);
    }
    html = setMeta(html, "property", "og:image", `${siteUrl}/og-image.png`);
    html = setMeta(html, "property", "og:image:width", "1200");
    html = setMeta(html, "property", "og:image:height", "630");
    html = setMeta(html, "name", "twitter:image", `${siteUrl}/og-image.png`);
    html = html.replace('<meta name="twitter:card" content="summary" />', '<meta name="twitter:card" content="summary_large_image" />');
  }

  const file = path.join(dist, outputFile(page.path));
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`prerendered ${page.path} -> ${path.relative(dist, file)}`);
}

const indexable = pages.filter((page) => page.path !== "/404");
await writeFile(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ""}`
);

{
  const today = new Date().toISOString().slice(0, 10);
  const urls = indexable
    .map((page) => `  <url>\n    <loc>${siteUrl}${page.path === "/" ? "/" : page.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
    .join("\n");
  await writeFile(
    path.join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
  console.log("wrote robots.txt and sitemap.xml");
}

await rm(ssrDir, { recursive: true, force: true });
