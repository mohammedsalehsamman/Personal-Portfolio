// portfolio-v2 is the source of truth for content and project screenshots.
// This copies src/content/*.ts, public/work/** and the CV files into ../computer-portfolio (Samman OS),
// removing files there that no longer exist here. Run after editing content or images.
// Usage: node scripts/sync-to-os.mjs [--dry]
import { cp, mkdir, readdir, readFile, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(here, "..");
const DEST = path.join(SRC, "..", "computer-portfolio");
const dry = process.argv.includes("--dry");

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

const same = async (a, b) => {
  try {
    const [x, y] = await Promise.all([readFile(a), readFile(b)]);
    return x.equals(y);
  } catch {
    return false;
  }
};

const changes = [];
async function mirror(rel, filter = () => true) {
  const from = path.join(SRC, rel);
  const to = path.join(DEST, rel);
  const wanted = new Set();
  for await (const f of walk(from)) {
    if (!filter(f)) continue;
    const r = path.relative(from, f);
    wanted.add(r);
    const target = path.join(to, r);
    if (await same(f, target)) continue;
    changes.push(`copy   ${path.join(rel, r)}`);
    if (!dry) {
      await mkdir(path.dirname(target), { recursive: true });
      await cp(f, target);
    }
  }
  for await (const f of walk(to)) {
    const r = path.relative(to, f);
    if (filter(f) && !wanted.has(r)) {
      changes.push(`remove ${path.join(rel, r)}`);
      if (!dry) await rm(f);
    }
  }
}

if (!(await stat(DEST).catch(() => null))) throw new Error(`${DEST} not found`);
await mirror("src/content", (f) => f.endsWith(".ts"));
await mirror("public/work");
await mirror("public/cv");
console.log(changes.length ? changes.join("\n") : "already in sync");
if (dry) console.log("(dry run, nothing written)");
