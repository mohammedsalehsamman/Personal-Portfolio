// Site copies of the project media, from ../portfolio-kit/<slug>/:
//   screens/*.{png,jpg}             -> public/work/<slug>/*.webp
//   video/loop.mp4, loop-poster.*   -> public/work/<slug>/ (the video as it is, the poster as webp)
// Originals stay in the kit at full size for posts and covers. Re-run after capture-projects.mjs.
// Folders that start with "_" or "." (the archive, temporary files) are skipped.
// Usage: node scripts/optimize-images.mjs [--force]
import { copyFile, mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.join(here, "..", "..", "portfolio-kit");
const OUT = path.join(here, "..", "public", "work");
const force = process.argv.includes("--force");
const MAX_WIDTH = 1600;

const mtime = (f) => stat(f).then((s) => s.mtimeMs, () => 0);
const list = (dir) => readdir(dir).catch(() => []);
const IMAGE = /\.(png|jpe?g|webp)$/i;

let made = 0;
let kept = 0;
const slugs = (await readdir(KIT, { withFileTypes: true })).filter((e) => e.isDirectory() && !/^[._]/.test(e.name)).map((e) => e.name);
for (const slug of slugs) {
  const screens = path.join(KIT, slug, "screens");
  const video = path.join(KIT, slug, "video");
  const sources = [
    ...(await list(screens)).filter((f) => IMAGE.test(f)).map((f) => path.join(screens, f)),
    ...(await list(video)).filter((f) => IMAGE.test(f) || f.endsWith(".mp4")).map((f) => path.join(video, f)),
  ];
  if (!sources.length) continue;
  const dest = path.join(OUT, slug);
  await mkdir(dest, { recursive: true });
  const wanted = new Set();
  for (const from of sources) {
    const name = path.basename(from).replace(IMAGE, ".webp");
    const to = path.join(dest, name);
    wanted.add(name);
    if (!force && (await mtime(to)) >= (await mtime(from))) {
      kept++;
      continue;
    }
    if (name.endsWith(".mp4")) await copyFile(from, to);
    else await sharp(from).resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 80 }).toFile(to);
    made++;
  }
  // drop site copies whose original is gone
  for (const f of await readdir(dest)) if (!wanted.has(f)) await rm(path.join(dest, f));
}
console.log(`media: ${made} made, ${kept} up to date`);

// every file the content names has to exist
const { projects } = await import("../src/content/projects.ts");
const named = projects.flatMap((p) => [...(p.images ?? []).flatMap((i) => [i.src, i.srcAr]), p.video?.src, p.video?.poster]).filter(Boolean);
const missing = [];
for (const src of named) if (!(await mtime(path.join(here, "..", "public", src)))) missing.push(src);
if (missing.length) {
  console.log(`named in projects.ts but missing:\n  ${missing.join("\n  ")}`);
  process.exitCode = 1;
}
