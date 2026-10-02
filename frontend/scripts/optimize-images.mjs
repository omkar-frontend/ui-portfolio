// One-off: converts the PNG screenshots in src/assets/images to resized WebP.
// Run with `node scripts/optimize-images.mjs` after adding or replacing a screenshot.
import sharp from "sharp";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve("src/assets/images");
const MAX_WIDTH = 1600;

for (const file of await readdir(dir)) {
  if (!file.endsWith(".png")) continue;
  const input = path.join(dir, file);
  const output = input.replace(/\.png$/, ".webp");
  await sharp(input).resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 80 }).toFile(output);
  const [before, after] = await Promise.all([stat(input), stat(output)]);
  console.log(`${file}: ${(before.size / 1024).toFixed(0)} KB -> ${(after.size / 1024).toFixed(0)} KB`);
}
