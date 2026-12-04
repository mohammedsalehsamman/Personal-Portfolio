// Screenshots of the projects shown in the portfolio, into ../portfolio-kit/<slug>/screens/.
// Each project is either a live URL or a local dev server that this script starts and stops.
// Usage: node scripts/capture-projects.mjs            (all projects)
//        node scripts/capture-projects.mjs label 3d   (only these slugs)
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { projects, ROOT } from "./capture.config.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
// originals go to the portfolio kit; scripts/optimize-images.mjs makes the site copies
const OUT = path.join(here, "..", "..", "portfolio-kit");

const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

const only = new Set(process.argv.slice(2));
const todo = projects.filter((p) => !only.size || only.has(p.slug));
if (!todo.length) throw new Error(`No project matches: ${[...only].join(", ")}`);

const reachable = async (url) => {
  try {
    const r = await fetch(url, { redirect: "manual" });
    return r.status < 500;
  } catch {
    return false;
  }
};

async function startServer(p) {
  if (await reachable(p.base)) throw new Error(`${p.base} is already in use: stop that server first`);
  console.log(`… starting ${p.slug} (${p.dev})`);
  const cwd = path.join(ROOT, p.cwd);
  const child = spawn(p.dev, { cwd, shell: true, stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, BROWSER: "none", ...p.env } });
  let log = "";
  child.stdout.on("data", (d) => (log += d));
  child.stderr.on("data", (d) => (log += d));
  const deadline = Date.now() + (p.startTimeout ?? 180_000);
  while (Date.now() < deadline) {
    if (await reachable(p.base)) return child;
    if (child.exitCode !== null) throw new Error(`${p.slug} dev server exited:\n${log.slice(-2000)}`);
    await new Promise((r) => setTimeout(r, 1000));
  }
  stop(child);
  throw new Error(`${p.slug} dev server did not answer at ${p.base}:\n${log.slice(-2000)}`);
}

function stop(child) {
  if (!child) return;
  if (process.platform === "win32") spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  else child.kill();
}

const browser = await chromium.launch({
  channel: process.env.PW_CHANNEL ?? "msedge",
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});

const report = [];
try {
  for (const p of todo) {
    const dir = path.join(OUT, p.slug, "screens");
    await mkdir(dir, { recursive: true });
    const servers = [];
    try {
      // extra servers the page needs (an API, say), then the page's own dev server
      for (const svc of p.services ?? []) servers.push(await startServer({ slug: `${p.slug}:api`, ...svc }));
      if (p.dev) servers.push(await startServer(p));
      if (p.warmup) await fetch(p.base + p.warmup).catch(() => {});
      const data = p.setup ? await p.setup() : undefined;
      for (const shot of p.shots) {
        const vp = VIEWPORTS[shot.viewport ?? "desktop"];
        const ctx = await browser.newContext({ ...vp, locale: shot.locale ?? p.locale ?? "ar", colorScheme: shot.colorScheme ?? "dark" });
        if (p.init && shot.init !== false) await ctx.addInitScript(p.init, data);
        if (p.mock) await p.mock(ctx);
        const page = await ctx.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(e.message));
        const file = path.join(dir, `${shot.name}.png`);
        try {
          await page.goto(p.base + (shot.path ?? "/"), { waitUntil: shot.waitUntil ?? "networkidle", timeout: 90_000 });
          if (shot.waitFor) await page.waitForSelector(shot.waitFor, { timeout: 60_000 });
          const hide = [...(p.hide ?? []), ...(shot.hide ?? [])];
          if (hide.length) await page.addStyleTag({ content: `${hide.join(",")}{display:none!important}` });
          await page.addStyleTag({ content: "*{caret-color:transparent!important}" });
          if (shot.action) await shot.action(page);
          await page.waitForTimeout(shot.wait ?? 2500);
          await page.screenshot({ path: file, fullPage: !!shot.fullPage });
          report.push(`ok   ${p.slug}/${shot.name}.png${errors.length ? `  (${errors.length} page errors: ${errors[0].slice(0, 80)})` : ""}`);
        } catch (e) {
          report.push(`FAIL ${p.slug}/${shot.name}: ${e.message.split("\n")[0]}`);
        } finally {
          await ctx.close();
        }
      }
    } catch (e) {
      report.push(`FAIL ${p.slug}: ${e.message}`);
    } finally {
      servers.forEach(stop);
      if (servers.length) await new Promise((r) => setTimeout(r, 2500));
    }
  }
} finally {
  await browser.close();
}
console.log(report.join("\n"));
