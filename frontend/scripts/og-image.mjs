// One-off: generates public/og-image.png, the 1200×630 card shown when the site is shared.
// Re-run with `node scripts/og-image.mjs` after changing the text below.
import sharp from "sharp";

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#ffffff"/>
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#000" stroke-opacity="0.05" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect x="0" y="0" width="12" height="630" fill="#059669"/>
  <g font-family="Helvetica Neue, Helvetica, Arial, sans-serif">
    <text x="96" y="210" font-size="30" fill="#78716c">Hello, I'm</text>
    <text x="92" y="320" font-size="104" font-weight="700" fill="#0a0a0a">Omkar Bokil<tspan fill="#059669">.</tspan></text>
    <text x="96" y="392" font-size="40" fill="#292524">Software Developer</text>
    <text x="96" y="500" font-size="28" fill="#57534e">React  ·  TypeScript  ·  Node.js  ·  UI Design</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
console.log("wrote public/og-image.png");
