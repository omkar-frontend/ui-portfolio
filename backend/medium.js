const FEED_URL = "https://medium.com/feed/@omkar.frontenddev";
const CACHE_MS = 60 * 60 * 1000;
const RETRY_MS = 60 * 1000;
const EXCERPT_LENGTH = 220;

let cache = { at: 0, articles: null };
let failedAt = 0;

function unwrap(value) {
  return value.replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "").trim();
}

function tag(xml, name) {
  const match = xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  return match ? unwrap(match[1]) : "";
}

function decodeEntities(text) {
  return text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function excerptFrom(html) {
  const text = decodeEntities(html.replace(/<figure[\s\S]*?<\/figure>/g, "").replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= EXCERPT_LENGTH) return text;
  return text.slice(0, text.lastIndexOf(" ", EXCERPT_LENGTH)) + "…";
}

function parseFeed(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].flatMap(([, item]) => {
    const link = tag(item, "link").split("?")[0];
    const published = new Date(tag(item, "pubDate"));
    // One malformed item must not take the whole feed down.
    if (!link || Number.isNaN(published.getTime())) return [];
    return {
      key: tag(item, "guid") || link,
      title: decodeEntities(tag(item, "title")),
      link,
      publishedAt: published.toISOString(),
      description: excerptFrom(tag(item, "content:encoded")),
    };
  });
}

// Latest Medium posts, cached for an hour. Serves the last good copy if Medium is unreachable.
async function getArticles() {
  if (cache.articles && Date.now() - cache.at < CACHE_MS) return cache.articles;
  // Medium failed a moment ago: do not hit it again on every request.
  if (Date.now() - failedAt < RETRY_MS) {
    if (cache.articles) return cache.articles;
    throw new Error("Medium feed recently failed");
  }

  try {
    const res = await fetch(FEED_URL, { headers: { "User-Agent": "Mozilla/5.0 (portfolio feed reader)" } });
    if (!res.ok) throw new Error(`Medium feed returned ${res.status}`);
    const articles = parseFeed(await res.text());
    cache = { at: Date.now(), articles };
    return articles;
  } catch (err) {
    failedAt = Date.now();
    if (cache.articles) {
      console.error("Medium feed failed, serving cached copy:", err);
      return cache.articles;
    }
    throw err;
  }
}

module.exports = { getArticles };
