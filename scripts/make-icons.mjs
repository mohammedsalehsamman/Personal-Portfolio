// Every icon from one drawing, public/icon.svg. Change it there, then run: node scripts/make-icons.mjs
//   public/favicon.ico (16, 32, 48), icon-192.png, apple-icon.png     this site
//   ../computer-portfolio/public/…                                    the same for Samman OS
//   ../portfolio-kit/logo/…                                           for profile pictures and documents
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.join(here, "..", "public");
const OS = path.join(here, "..", "..", "computer-portfolio", "public");
const KIT = path.join(here, "..", "..", "portfolio-kit", "logo");

const svg = await readFile(path.join(SITE, "icon.svg"), "utf8");
const swap = (from, to) => {
  if (!from.test(svg)) throw new Error(`icon.svg has no ${from}`);
  return svg.replace(from, to);
};
const square = swap(/ rx="14"/, ""); // phones and profile pictures round the corners themselves
const mark = swap(/<rect[^>]*\/>/, "").replace('viewBox="0 0 64 64"', 'viewBox="10 15 44 34"');
const png = (source, width, height = width) => sharp(Buffer.from(source), { density: 1200 }).resize(width, height).png({ compressionLevel: 9 }).toBuffer();

async function ico(sizes) {
  const images = await Promise.all(sizes.map((n) => png(svg, n)));
  const head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(sizes.length, 4);
  let at = head.length;
  sizes.forEach((n, i) => {
    const o = 6 + 16 * i;
    head[o] = n;
    head[o + 1] = n;
    head.writeUInt16LE(1, o + 4);
    head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(images[i].length, o + 8);
    head.writeUInt32LE(at, o + 12);
    at += images[i].length;
  });
  return Buffer.concat([head, ...images]);
}

const favicon = await ico([16, 32, 48]);
const [icon192, apple, avatar, clear] = await Promise.all([png(svg, 192), png(square, 180), png(square, 1080), png(mark, 1320, 1020)]);
await mkdir(KIT, { recursive: true });
await Promise.all([
  writeFile(path.join(SITE, "favicon.ico"), favicon),
  writeFile(path.join(SITE, "icon-192.png"), icon192),
  writeFile(path.join(SITE, "apple-icon.png"), apple),
  writeFile(path.join(OS, "favicon.ico"), favicon),
  writeFile(path.join(OS, "icon.svg"), svg),
  writeFile(path.join(OS, "icon-192.png"), icon192),
  writeFile(path.join(OS, "apple-touch-icon.png"), apple),
  writeFile(path.join(KIT, "logo.svg"), svg),
  writeFile(path.join(KIT, "logo-transparent.svg"), mark),
  writeFile(path.join(KIT, "logo-transparent.png"), clear),
  writeFile(path.join(KIT, "profile-picture-1080.png"), avatar),
]);
console.log("icons written for the site, Samman OS and portfolio-kit/logo");
