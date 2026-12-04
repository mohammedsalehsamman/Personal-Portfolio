// Site copies of the project screenshots: ../portfolio-kit/<slug>/screens/*.{png,jpg} -> public/work/<slug>/*.webp
// Originals stay in the kit at full size for posts and covers. Re-run after capture-projects.mjs.
// Usage: node scripts/optimize-images.mjs [--force]
import { mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.join(here, "..", "..", "portfolio-kit");
const OUT = path.join(here, "..", "public", "work");
const force = process.argv.includes("--force");
const MAX_WIDTH = 1600;

const mtime = (f) => stat(f).then((s) => s.mtimeMs, () => 0);

let made = 0;
let kept = 0;
for (const slug of await readdir(KIT)) {
  const src = path.join(KIT, slug, "screens");
  const files = await readdir(src).catch(() => []);
  const images = files.filter((f) => /\.(png|jpe?g)$/i.test(f));
  if (!images.length) continue;
  const dest = path.join(OUT, slug);
  await mkdir(dest, { recursive: true });
  const wanted = new Set();
  for (const f of images) {
    const from = path.join(src, f);
    const name = f.replace(/\.(png|jpe?g)$/i, ".webp");
    const to = path.join(dest, name);
    wanted.add(name);
    if (!force && (await mtime(to)) >= (await mtime(from))) {
      kept++;
      continue;
    }
    await sharp(from).resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 80 }).toFile(to);
    made++;
  }
  // drop site copies whose original is gone
  for (const f of await readdir(dest)) if (!wanted.has(f)) await rm(path.join(dest, f));
}
console.log(`webp: ${made} made, ${kept} up to date`);
