// Visual check: every section of the home page and a few work pages, in both languages, on desktop and phone.
// Prints console errors, failed requests, the page height and anything wider than the screen.
// Usage: pnpm build && node scripts/shots.mjs [outDir] [--only=en-d,ar-p] [--pages=work/camry]
// SHOTS_BASE=http://localhost:3125 uses a server that is already running.
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const flag = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split("=")[1].split(",");
const out = args.find((a) => !a.startsWith("--")) ?? "shots";
const PORT = 3125;
const BASE = process.env.SHOTS_BASE ?? `http://localhost:${PORT}`;
const only = flag("only");
const extra = flag("pages") ?? ["work", "work/mss-airlines", "work/belle-biens", "work/keyflow", "work/label"];
await mkdir(out, { recursive: true });

const server = process.env.SHOTS_BASE ? null : spawn("pnpm", ["exec", "next", "start", "-p", String(PORT)], { shell: true, stdio: "ignore" });
for (let i = 0; i < 60; i++) {
  if (await fetch(`${BASE}/en`).then((r) => r.ok, () => false)) break;
  if (i === 59) throw new Error("server did not start");
  await new Promise((r) => setTimeout(r, 500));
}

const problems = [];
const browser = await chromium.launch({
  channel: process.env.PW_CHANNEL ?? "msedge",
  args: process.env.SOFT_GL ? ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] : ["--ignore-gpu-blocklist", "--enable-gpu"],
});

async function run(lang, phone) {
  const id = `${lang}-${phone ? "p" : "d"}`;
  if (only && !only.includes(id)) return;
  const viewport = phone ? { width: 390, height: 844 } : { width: 1440, height: 900 };
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone });
  const p = await ctx.newPage();
  p.on("console", (m) => m.type() === "error" && problems.push(`${id} console: ${m.text()}`));
  p.on("pageerror", (e) => problems.push(`${id} error: ${e.message}`));
  p.on("response", (r) => r.status() >= 400 && problems.push(`${id} ${r.status()} ${r.url()}`));

  const check = async (path) => {
    const wide = await p.evaluate(() => {
      const w = document.documentElement.clientWidth;
      return document.documentElement.scrollWidth > w ? document.documentElement.scrollWidth - w : 0;
    });
    if (wide) problems.push(`${id} /${path}: ${wide}px too wide`);
  };

  await p.goto(`${BASE}/${lang}`, { waitUntil: "load" });
  await p.waitForTimeout(3000);
  await p.screenshot({ path: `${out}/${id}-00-hero.png` });
  const info = await p.evaluate(() => ({ n: document.querySelectorAll("main > section").length, h: document.documentElement.scrollHeight / window.innerHeight }));
  console.log(`${id}: ${info.n} sections, ${info.h.toFixed(1)} screens tall`);
  for (let i = 1; i < info.n; i++) {
    await p.evaluate((k) => {
      const el = document.querySelectorAll("main > section")[k];
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 20);
    }, i);
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${out}/${id}-${String(i).padStart(2, "0")}.png` });
  }
  await check("");

  for (const path of extra) {
    await p.goto(`${BASE}/${lang}/${path}`, { waitUntil: "load" });
    await p.waitForTimeout(1800);
    await p.screenshot({ path: `${out}/${id}-${path.replaceAll("/", "-")}.png` });
    await check(path);
  }
  await ctx.close();
}

try {
  await Promise.all([run("en", false), run("ar", false)]);
  await Promise.all([run("en", true), run("ar", true)]);
} finally {
  await browser.close();
  if (server) {
    if (process.platform === "win32") spawn("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
    else server.kill();
  }
}
console.log(problems.length ? [...new Set(problems)].join("\n") : "no problems");
