// Covers for posts and marketplaces, in the portfolio's look, from the original screenshots in the kit.
// Output per project in ../portfolio-kit/<slug>/covers/:
//   linkedin-en.png / linkedin-ar.png   1200x1200  single-image post
//   carousel-en.pdf / carousel-ar.pdf   1080x1350  LinkedIn document (carousel) post, one slide per screen
//   upwork.png                          1600x1200  Upwork / Mostaql portfolio thumbnail (4:3, English)
//   mostaql.png                         1600x1200  the same in Arabic
//   fiverr.png                          1280x769   Fiverr gig image
// Usage: node scripts/make-covers.mjs [slug ...]
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.join(here, "..", "..", "portfolio-kit");
const { projects } = await import("../src/content/projects.ts");
const { profile } = await import("../src/content/profile.ts");
const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? profile.links.portfolio).replace(/\/$/, "");
const SITE_HOST = new URL(SITE).host;

const only = new Set(process.argv.slice(2));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const isClient = (p) => p.client || /client|freelance/i.test(p.role?.en ?? "");
const kindLabel = (p, lang) =>
  isClient(p) ? (lang === "ar" ? "عمل لعميل" : "Client work") : p.kind === "graduation" ? (lang === "ar" ? "مشروع تخرّج" : "Graduation project") : lang === "ar" ? "مشروع" : "Project";

/** Kit screenshots that the site uses, in the site's order, with their frame and caption. */
async function shotsFor(p) {
  const dir = path.join(KIT, p.slug, "screens");
  const files = await readdir(dir).catch(() => []);
  const shots = await Promise.all(
    (p.images ?? []).map(async (img) => {
      const base = path.basename(img.src).replace(/\.\w+$/, "");
      const file = files.find((f) => f.replace(/\.\w+$/, "") === base);
      if (!file) return null;
      const { width, height } = await sharp(path.join(dir, file)).metadata();
      // portrait "plain" shots (chat screenshots) get their own dark frame at their real aspect ratio
      const tall = img.frame === "plain" && height > width;
      return { ...img, url: pathToFileURL(path.join(dir, file)).href, ratio: width / height, tall };
    }),
  );
  return shots.filter(Boolean);
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#05060a;--fg:#eef1f6;--muted:#8a93a3;--accent:#7cf2d4;--accent-2:#8b7bff}
body{background:var(--bg);color:var(--fg);font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
[dir=rtl] body,[dir=rtl] .display{font-family:'IBM Plex Sans Arabic',Inter,sans-serif}
.slide{position:relative;overflow:hidden;display:flex;flex-direction:column;background:
  radial-gradient(60% 50% at 85% 10%, rgb(124 242 212 / .16), transparent 70%),
  radial-gradient(50% 45% at 5% 95%, rgb(139 123 255 / .18), transparent 70%), var(--bg);page-break-after:always}
.slide:after{content:"";position:absolute;inset:0;background-image:radial-gradient(rgb(255 255 255 / .05) 1px, transparent 1px);background-size:28px 28px;pointer-events:none}
.display{font-family:'Space Grotesk',Inter,sans-serif;font-weight:700;letter-spacing:-.035em;line-height:.98}
[dir=rtl] .display{letter-spacing:0;line-height:1.25}
.eyebrow{font:500 22px/1 ui-monospace,'Cascadia Code',monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);display:flex;gap:16px;align-items:center}
[dir=rtl] .eyebrow{letter-spacing:0;font-family:'IBM Plex Sans Arabic',sans-serif;font-weight:500}
.eyebrow i{display:block;width:44px;height:2px;background:var(--accent);opacity:.6}
.tag{color:rgb(238 241 246 / .75)}
.chips{display:flex;flex-wrap:wrap;gap:10px;direction:ltr}
[dir=rtl] .chips{justify-content:flex-end}
.chip{border:1px solid rgb(255 255 255 / .14);background:rgb(255 255 255 / .04);border-radius:999px;padding:8px 18px;font:500 20px/1.2 Inter,sans-serif;color:rgb(238 241 246 / .85)}
.browser{border-radius:18px;border:1px solid rgb(255 255 255 / .12);background:#0b0e15;overflow:hidden;box-shadow:0 40px 90px -30px #000}
.bar{display:flex;gap:8px;align-items:center;padding:12px 16px;border-bottom:1px solid rgb(255 255 255 / .06);direction:ltr}
.bar b{width:12px;height:12px;border-radius:50%}
.bar span{margin-left:12px;font:13px ui-monospace,monospace;color:var(--muted);background:rgb(255 255 255 / .05);padding:3px 12px;border-radius:99px}
.browser .shot{aspect-ratio:16/10;background-size:cover;background-position:top center}
.phone{border-radius:44px;border:9px solid #1a1e28;background:#000 center top/cover;aspect-ratio:9/19.5;box-shadow:0 40px 90px -20px #000;position:relative}
.phone:before{content:"";position:absolute;top:10px;left:50%;transform:translateX(-50%);width:34%;height:22px;border-radius:99px;background:#000}
.plain{border-radius:24px;border:1px solid rgb(255 255 255 / .12);background:#fff center/contain no-repeat}
.tall{border-radius:22px;border:1px solid rgb(255 255 255 / .12);background:#0b0e15 top center/cover no-repeat;box-shadow:0 40px 90px -30px #000}
.foot{display:flex;justify-content:space-between;align-items:center;font:500 20px/1 Inter,sans-serif;color:var(--muted)}
[dir=rtl] .foot{font-family:'IBM Plex Sans Arabic',sans-serif}
.foot b{color:var(--fg);font-weight:600}
.metric b{display:block;font:700 64px/1 'Space Grotesk',sans-serif;direction:ltr;text-align:start}
.metric span{color:var(--muted);font-size:22px}
`;

const browserFrame = (shot, host, style = "") =>
  `<div class="browser" style="${style}"><div class="bar"><b style="background:#ff5f57"></b><b style="background:#febc2e"></b><b style="background:#28c840"></b><span>${esc(host)}</span></div><div class="shot" style="background-image:url('${shot.url}')"></div></div>`;
const phoneFrame = (shot, style = "") => `<div class="phone" style="background-image:url('${shot.url}');${style}"></div>`;
const plainFrame = (shot, style = "") => `<div class="plain" style="background-image:url('${shot.url}');${style}"></div>`;
const tallFrame = (shot, style = "") => `<div class="tall" style="background-image:url('${shot.url}');aspect-ratio:${shot.ratio};${style}"></div>`;
const anyFrame = (shot, host, w) =>
  shot.tall ? tallFrame(shot, `width:${Math.round(w * 0.45)}px`) : shot.frame === "phone" ? phoneFrame(shot, `width:${Math.round(w * 0.42)}px`) : shot.frame === "plain" ? plainFrame(shot, `width:${w}px;aspect-ratio:${shot.ratio}`) : browserFrame(shot, host, `width:${w}px`);

const page = (lang, w, h, body) =>
  `<!doctype html><html dir="${lang === "ar" ? "rtl" : "ltr"}" lang="${lang}"><head><meta charset="utf-8"><style>${css}
  @page{size:${w}px ${h}px;margin:0} .slide{width:${w}px;height:${h}px}</style></head><body>${body}</body></html>`;

const footer = (lang, padX) =>
  `<div class="foot" style="padding:0 ${padX}px ${Math.round(padX * 0.8)}px"><span><b>${esc(profile.name[lang])}</b></span><span dir="ltr">${SITE_HOST}</span></div>`;

/** Hero composition: the first browser-style shot, with the first phone shot over its corner. */
function hero(shots, host, width) {
  if (shots[0]?.tall) {
    const talls = shots.filter((s) => s.tall).slice(0, 3);
    return `<div style="display:flex;gap:24px;justify-content:center;align-items:flex-end">${talls.map((s, i) => tallFrame(s, `width:${Math.round(width * 0.31)}px;${i === 1 && talls.length > 2 ? "transform:translateY(-30px)" : ""}`)).join("")}</div>`;
  }
  const big = shots.find((s) => s.frame !== "phone");
  const phone = shots.find((s) => s.frame === "phone");
  const phoneFirst = shots[0]?.frame === "phone" && shots.filter((s) => s.frame === "phone").length >= 2;
  if (big && phone && !phoneFirst)
    return `<div style="position:relative;width:${width}px">${anyFrame(big, host, Math.round(width * 0.86))}<div style="position:absolute;inset-inline-end:0;bottom:-30px">${phoneFrame(phone, `width:${Math.round(width * 0.24)}px`)}</div></div>`;
  if (big && !phoneFirst) return anyFrame(big, host, width);
  if (phone) {
    const phones = shots.filter((s) => s.frame === "phone").slice(0, 3);
    return `<div style="display:flex;gap:28px;justify-content:center;align-items:flex-end">${phones.map((s, i) => phoneFrame(s, `width:${Math.round(width * 0.27)}px;${i === 1 ? "transform:translateY(-30px)" : ""}`)).join("")}</div>`;
  }
  return "";
}

function square(p, shots, lang, host) {
  return page(
    lang,
    1200,
    1200,
    `<section class="slide">
      <div style="padding:80px 80px 0">
        <p class="eyebrow"><span>${esc(kindLabel(p, lang))}</span><i></i><span dir="ltr">${esc(p.period)}</span></p>
        <h1 class="display" style="font-size:${p.name[lang].length > 22 ? 70 : 92}px;margin-top:28px">${esc(p.name[lang])}</h1>
        <p class="tag" style="font-size:32px;line-height:1.35;margin-top:22px;max-width:960px">${esc(p.tagline[lang])}</p>
        <div class="chips" style="margin-top:28px">${p.stack.slice(0, 5).map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
      </div>
      <div style="flex:1;display:flex;align-items:flex-end;justify-content:center;padding:40px 80px 60px">${hero(shots, host, p.name[lang].length > 22 || p.tagline[lang].length > 70 ? 840 : 1000)}</div>
      ${footer(lang, 80)}
    </section>`,
  );
}

function wide(p, shots, lang, host, w, h) {
  const textW = Math.round(w * 0.4);
  const pad = Math.round(w * 0.05);
  const gap = Math.round(w * 0.04);
  const room = w - textW - gap - pad * 2;
  return page(
    lang,
    w,
    h,
    `<section class="slide" style="flex-direction:row;align-items:center;gap:${gap}px;padding:0 ${pad}px">
      <div style="width:${textW}px;flex-shrink:0;position:relative;z-index:1">
        <p class="eyebrow" style="font-size:${Math.round(h / 50)}px"><span>${esc(kindLabel(p, lang))}</span></p>
        <h1 class="display" style="font-size:${Math.round(h / (p.name[lang].length > 22 ? 14 : 11))}px;margin-top:${Math.round(h / 40)}px">${esc(p.name[lang])}</h1>
        <p class="tag" style="font-size:${Math.round(h / 34)}px;line-height:1.35;margin-top:${Math.round(h / 50)}px">${esc(p.tagline[lang])}</p>
        <div class="chips" style="margin-top:${Math.round(h / 34)}px">${p.stack.slice(0, 4).map((s) => `<span class="chip" style="font-size:${Math.round(h / 52)}px">${esc(s)}</span>`).join("")}</div>
        <p class="foot" style="margin-top:${Math.round(h / 20)}px;font-size:${Math.round(h / 55)}px;justify-content:flex-start;gap:18px"><b>${esc(profile.name[lang])}</b><span dir="ltr">${SITE_HOST}</span></p>
      </div>
      <div style="flex:1;display:flex;justify-content:center;align-items:center">${hero(shots, host, room)}</div>
    </section>`,
  );
}

function carousel(p, shots, lang, host) {
  const L = (en, ar) => (lang === "ar" ? ar : en);
  const pageUrl = `${SITE_HOST}/${lang}/work/${p.slug}`;
  const slides = [
    `<section class="slide"><div style="padding:90px 80px 0">
      <p class="eyebrow"><span>${esc(kindLabel(p, lang))}</span><i></i><span dir="ltr">${esc(p.period)}</span></p>
      <h1 class="display" style="font-size:${p.name[lang].length > 22 ? 76 : 100}px;margin-top:30px">${esc(p.name[lang])}</h1>
      <p class="tag" style="font-size:36px;line-height:1.35;margin-top:26px">${esc(p.tagline[lang])}</p></div>
      <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:40px 70px">${hero(shots, host, 920)}</div>
      <div class="foot" style="padding:0 80px 70px"><b>${esc(profile.name[lang])}</b><span>${L("Swipe →", "← اسحب")}</span></div></section>`,
    ...shots.slice(0, 6).map(
      (s, i) => `<section class="slide"><div style="padding:80px 80px 0"><p class="eyebrow"><span dir="ltr">${String(i + 1).padStart(2, "0")}</span><i></i><span>${esc(p.name[lang])}</span></p>
      <p class="display" style="font-size:52px;margin-top:26px;line-height:1.15">${esc(s.alt[lang])}</p></div>
      <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:30px 60px 60px">${s.frame === "phone" ? phoneFrame(s, "height:900px") : s.tall ? tallFrame(s, "height:860px") : s.frame === "plain" ? plainFrame(s, "width:960px;height:860px") : browserFrame(s, host, "width:960px")}</div>
      ${footer(lang, 80)}</section>`,
    ),
    `<section class="slide"><div style="padding:90px 80px;display:flex;flex-direction:column;gap:46px;flex:1">
      <p class="eyebrow"><span>${L("Built with", "التقنيات")}</span></p>
      <div class="chips">${p.stack.map((s) => `<span class="chip" style="font-size:26px;padding:12px 24px">${esc(s)}</span>`).join("")}</div>
      ${p.metrics.length ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:40px">${p.metrics.slice(0, 4).map((m) => `<div class="metric"><b>${esc(m.value)}</b><span>${esc(m.label[lang])}</span></div>`).join("")}</div>` : ""}
      <div style="margin-top:auto"><p class="display" style="font-size:64px">${L("Need something like this?", "تحتاج شيئاً مشابهاً؟")}</p>
      <p class="tag" style="font-size:30px;margin-top:20px">${L("Full write-up and screens:", "التفاصيل الكاملة واللقطات:")} <span dir="ltr" style="color:var(--accent)">${esc(pageUrl)}</span></p></div>
    </div>${footer(lang, 80)}</section>`,
  ];
  return page(lang, 1080, 1350, slides.join(""));
}

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "msedge" });
const tmp = path.join(KIT, ".tmp-covers");
await mkdir(tmp, { recursive: true });
const report = [];
try {
  for (const p of projects) {
    if (only.size && !only.has(p.slug)) continue;
    const shots = await shotsFor(p);
    if (!shots.length) {
      report.push(`skip ${p.slug}: no screenshots in the kit yet`);
      continue;
    }
    const host = p.live ? new URL(p.live).host : p.slug;
    const out = path.join(KIT, p.slug, "covers");
    await mkdir(out, { recursive: true });
    const jobs = [
      ["linkedin-en.png", square(p, shots, "en", host), 1200, 1200],
      ["linkedin-ar.png", square(p, shots, "ar", host), 1200, 1200],
      ["upwork.png", wide(p, shots, "en", host, 1600, 1200), 1600, 1200],
      ["mostaql.png", wide(p, shots, "ar", host, 1600, 1200), 1600, 1200],
      ["fiverr.png", wide(p, shots, "en", host, 1280, 769), 1280, 769],
      ["carousel-en.pdf", carousel(p, shots, "en", host), 1080, 1350],
      ["carousel-ar.pdf", carousel(p, shots, "ar", host), 1080, 1350],
    ];
    for (const [name, html, w, h] of jobs) {
      const file = path.join(tmp, `${p.slug}-${name}.html`);
      await writeFile(file, html);
      const pg = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: name.endsWith(".pdf") ? 1 : 1 });
      await pg.goto(pathToFileURL(file).href, { waitUntil: "networkidle" });
      await pg.evaluate(() => document.fonts.ready);
      if (name.endsWith(".pdf")) await pg.pdf({ path: path.join(out, name), width: `${w}px`, height: `${h}px`, printBackground: true });
      else await pg.screenshot({ path: path.join(out, name) });
      await pg.close();
    }
    report.push(`ok   ${p.slug}: ${jobs.length} files`);
  }
} finally {
  await browser.close();
  await rm(tmp, { recursive: true, force: true });
}
console.log(report.join("\n"));
