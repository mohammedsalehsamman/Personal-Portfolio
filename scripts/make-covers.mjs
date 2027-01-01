// Covers for posts and marketplaces, in the portfolio's look, from the original screenshots in the kit.
// Output per project in ../portfolio-kit/<slug>/covers/:
//   linkedin-en.png / linkedin-ar.png   1200x1200  single-image post
//   carousel-en.pdf / carousel-ar.pdf   1080x1350  LinkedIn document (carousel) post, one slide per screen
//   upwork.png                          1600x1200  Upwork / Mostaql portfolio thumbnail (4:3, English)
//   mostaql.png                         1600x1200  the same in Arabic
//   fiverr.png                          1280x769   Fiverr gig image
// Usage: node scripts/make-covers.mjs [slug ...]
//        node scripts/make-covers.mjs --slides [slug ...]   the carousel as pictures for Instagram: covers/slides-<lang>/01.jpg (1080x1350)
//        node scripts/make-covers.mjs --og [slug ...]   share images of the site: public/og/<slug>.<lang>.jpg (and home, services)
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.join(here, "..", "..", "portfolio-kit");
const { projects } = await import("../src/content/projects.ts");
const { profile } = await import("../src/content/profile.ts");
const { services, servicesPage } = await import("../src/content/services.ts");
const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? profile.links.portfolio).replace(/\/$/, "");
const SITE_HOST = new URL(SITE).host;

const args = process.argv.slice(2);
const OG = args.includes("--og");
const SLIDES = args.includes("--slides");
const only = new Set(args.filter((a) => !a.startsWith("--")));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
/** Same rule as src/components/ui/Bidi.tsx: a Latin name inside Arabic keeps its own order. */
const LATIN_RUN = /([.@]?[A-Za-z0-9](?:(?:(?!: \d)[^\u0600-\u06FF\n«»()؛])*[A-Za-z0-9%+#_])?)/g;
const txt = (s, lang) =>
  lang !== "ar"
    ? esc(s)
    : s
        .split(LATIN_RUN)
        .map((part, i) => (i % 2 && /[A-Za-z]/.test(part) ? `<bdi dir="ltr">${esc(part)}</bdi>` : esc(part)))
        .join("");

const isClient = (p) => p.client || /client|freelance/i.test(p.role?.en ?? "");
const kindLabel = (p, lang) =>
  isClient(p) ? (lang === "ar" ? "عمل لعميل" : "Client work") : p.kind === "graduation" ? (lang === "ar" ? "مشروع تخرّج" : "Graduation project") : lang === "ar" ? "مشروع" : "Project";

/** Kit screenshots that the site uses, in the site's order, with their frame and caption. */
async function shotsFor(p, lang) {
  const shots = await Promise.all(
    (p.images ?? []).map(async (img) => {
      // "/work/<folder>/<name>.webp" comes from "<kit>/<folder>/screens/<name>.*"
      const src = (lang === "ar" && img.srcAr) || img.src;
      const [folder, name] = src.replace(/\.\w+$/, "").split("/").slice(-2);
      const dir = path.join(KIT, folder, "screens");
      const file = (await readdir(dir).catch(() => [])).find((f) => f.replace(/\.\w+$/, "") === name);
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
/** The largest box of the picture's own shape inside w x h, so no empty bars appear around it. */
const fitBox = (shot, w, h) => {
  const [a, b = 1] = String(shot.ratio).split("/").map(Number);
  const width = Math.round(Math.min(w, (h * a) / b));
  return `width:${width}px;aspect-ratio:${shot.ratio}`;
};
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
        <h1 class="display" style="font-size:${p.name[lang].length > 22 ? 70 : 92}px;margin-top:28px">${txt(p.name[lang], lang)}</h1>
        <p class="tag" style="font-size:32px;line-height:1.35;margin-top:22px;max-width:960px">${txt(p.tagline[lang], lang)}</p>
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
        <h1 class="display" style="font-size:${Math.round(h / (p.name[lang].length > 22 ? 14 : 11))}px;margin-top:${Math.round(h / 40)}px">${txt(p.name[lang], lang)}</h1>
        <p class="tag" style="font-size:${Math.round(h / 34)}px;line-height:1.35;margin-top:${Math.round(h / 50)}px">${txt(p.tagline[lang], lang)}</p>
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
      <h1 class="display" style="font-size:${p.name[lang].length > 22 ? 76 : 100}px;margin-top:30px">${txt(p.name[lang], lang)}</h1>
      <p class="tag" style="font-size:36px;line-height:1.35;margin-top:26px">${txt(p.tagline[lang], lang)}</p></div>
      <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:40px 70px">${hero(shots, host, 920)}</div>
      <div class="foot" style="padding:0 80px 70px"><b>${esc(profile.name[lang])}</b><span>${L("Swipe →", "← اسحب")}</span></div></section>`,
    ...shots.slice(0, 6).map(
      (s, i) => `<section class="slide"><div style="padding:80px 80px 0"><p class="eyebrow"><span dir="ltr">${String(i + 1).padStart(2, "0")}</span><i></i><span>${txt(p.name[lang], lang)}</span></p>
      <p class="display" style="font-size:52px;margin-top:26px;line-height:1.15">${txt(s.alt[lang], lang)}</p></div>
      <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:30px 60px 60px">${s.frame === "phone" ? phoneFrame(s, "height:900px") : s.tall ? tallFrame(s, "height:860px") : s.frame === "plain" ? plainFrame(s, fitBox(s, 960, 860)) : browserFrame(s, host, "width:960px")}</div>
      ${footer(lang, 80)}</section>`,
    ),
    `<section class="slide"><div style="padding:90px 80px;display:flex;flex-direction:column;gap:46px;flex:1">
      <p class="eyebrow"><span>${L("Built with", "التقنيات")}</span></p>
      <div class="chips">${p.stack.map((s) => `<span class="chip" style="font-size:26px;padding:12px 24px">${esc(s)}</span>`).join("")}</div>
      ${p.metrics.length ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:40px">${p.metrics.slice(0, 4).map((m) => `<div class="metric"><b>${esc(m.value)}</b><span>${esc(m.label[lang])}</span></div>`).join("")}</div>` : ""}
      <div style="margin-top:auto"><p class="display" style="font-size:64px">${L("Need something like this?", "تحتاج شيئاً مشابهاً؟")}</p>
      <p class="tag" style="font-size:30px;margin-top:20px">${L("Full write-up and screens:", "التفاصيل الكاملة واللقطات:")} <span dir="ltr" style="display:block;white-space:nowrap;color:var(--accent)">${esc(pageUrl)}</span></p></div>
    </div>${footer(lang, 80)}</section>`,
  ];
  return page(lang, 1080, 1350, slides.join(""));
}

/** Share image (1200x630): what it is on one side, the real screen running off the other. */
function og({ eyebrow, title, line, stack }, shots, lang, host) {
  const first = shots[0];
  const phones = shots.filter((s) => s.frame === "phone").slice(0, 3);
  const talls = shots.filter((s) => s.tall).slice(0, 3);
  const side = lang === "ar" ? "left" : "right";
  const art = !first
    ? ""
    : stack
      ? shots.map((s, i) => `<div style="position:absolute;${side}:${[-40, -150, -60][i]}px;top:${[-96, 158, 412][i]}px">${anyFrame({ ...s, frame: "plain" }, host, 620)}</div>`).join("")
    : first.tall
      ? `<div style="position:absolute;${side}:44px;top:70px;display:flex;gap:18px">${talls.map((s, i) => tallFrame(s, `width:190px;margin-top:${i === 1 ? 0 : 34}px`)).join("")}</div>`
      : first.frame === "phone"
        ? `<div style="position:absolute;${side}:44px;top:64px;display:flex;gap:18px">${phones.map((s, i) => phoneFrame(s, `width:196px;border-width:6px;border-radius:32px;margin-top:${i === 1 ? 0 : 40}px`)).join("")}</div>`
        : `<div style="position:absolute;${side}:-150px;top:92px">${anyFrame(first, host, 800)}</div>`;
  const size = title.length > 24 ? 50 : title.length > 15 ? 60 : 72;
  return page(
    lang,
    1200,
    630,
    `<section class="slide"><div style="position:relative;z-index:1;width:${first ? 480 : 1000}px;height:100%;padding:64px 0 56px;margin-inline-start:64px;display:flex;flex-direction:column">
      <p class="eyebrow" style="font-size:17px">${txt(eyebrow, lang)}</p>
      <h1 class="display" style="font-size:${size}px;margin-top:22px">${txt(title, lang)}</h1>
      <p class="tag" style="font-size:25px;line-height:1.42;margin-top:22px">${txt(line, lang)}</p>
      <p style="margin-top:auto;font-size:21px;line-height:1.5"><b>${esc(profile.name[lang])}</b><br><span dir="ltr" style="color:var(--accent)">${SITE_HOST}</span></p>
    </div>${art}</section>`,
  );
}

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "msedge" });
// one context for all pages, so the fonts are fetched once
const context = await browser.newContext();
const tmp = path.join(KIT, OG ? ".tmp-og" : ".tmp-covers");
await mkdir(tmp, { recursive: true });
const report = [];

/** Renders jobs a few at a time: { html, to, w, h }. */
async function render(jobs) {
  const queue = jobs.map((job, i) => ({ ...job, file: path.join(tmp, `${i}-${path.basename(job.to)}.html`) }));
  const worker = async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      await writeFile(job.file, job.html);
      const pg = await context.newPage();
      await pg.setViewportSize({ width: job.w, height: job.h });
      await pg.goto(pathToFileURL(job.file).href, { waitUntil: "networkidle" });
      await pg.evaluate(() => document.fonts.ready);
      if (job.slides) {
        const slides = await pg.locator(".slide").all();
        for (const [i, slide] of slides.entries()) await slide.screenshot({ path: path.join(job.to, `${String(i + 1).padStart(2, "0")}.jpg`), type: "jpeg", quality: 90 });
      } else if (job.to.endsWith(".pdf")) await pg.pdf({ path: job.to, width: `${job.w}px`, height: `${job.h}px`, printBackground: true });
      else await pg.screenshot({ path: job.to, ...(job.to.endsWith(".jpg") ? { type: "jpeg", quality: 84 } : {}) });
      await pg.close();
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
}

try {
  const jobs = [];
  if (OG) {
    const out = path.join(here, "..", "public", "og");
    await mkdir(out, { recursive: true });
    for (const lang of ["en", "ar"]) {
      if (!only.size || only.has("home")) {
        const pick = ["mss-suite", "gt3rs", "al-mawwar"].map((slug) => projects.find((p) => p.slug === slug));
        const shots = (await Promise.all(pick.map((p) => shotsFor(p, lang)))).map((s) => s[0]).filter(Boolean);
        const html = og({ eyebrow: lang === "ar" ? "معرض الأعمال" : "Portfolio", title: profile.name[lang], line: profile.role[lang], stack: true }, shots, lang, SITE_HOST);
        jobs.push({ html, to: path.join(out, `home.${lang}.jpg`), w: 1200, h: 630 });
      }
      if (!only.size || only.has("services")) {
        const pick = ["sada-almasar", "building-3d", "label"].map((slug) => projects.find((p) => p.slug === slug));
        const shots = (await Promise.all(pick.map((p) => shotsFor(p, lang)))).map((s) => s[0]).filter(Boolean);
        const html = og({ eyebrow: servicesPage.eyebrow[lang], title: servicesPage.title[lang], line: services.map((s) => s.short[lang]).join(" · "), stack: true }, shots, lang, SITE_HOST);
        jobs.push({ html, to: path.join(out, `services.${lang}.jpg`), w: 1200, h: 630 });
      }
      for (const p of projects) {
        if (only.size && !only.has(p.slug)) continue;
        const shots = await shotsFor(p, lang);
        const host = p.live ? new URL(p.live).host : p.slug;
        const html = og({ eyebrow: `${kindLabel(p, lang)} · ${p.period}`, title: p.name[lang], line: p.tagline[lang] }, shots, lang, host);
        jobs.push({ html, to: path.join(out, `${p.slug}.${lang}.jpg`), w: 1200, h: 630 });
        if (!shots.length) report.push(`${p.slug}.${lang}: text only, no screenshots in the kit yet`);
      }
    }
    await render(jobs);
    report.push(`share images: ${jobs.length} files`);
  } else {
    for (const p of projects) {
      if (only.size && !only.has(p.slug)) continue;
      const [en, ar] = await Promise.all([shotsFor(p, "en"), shotsFor(p, "ar")]);
      if (!en.length) {
        report.push(`skip ${p.slug}: no screenshots in the kit yet`);
        continue;
      }
      const host = p.live ? new URL(p.live).host : p.slug;
      const out = path.join(KIT, p.slug, "covers");
      await mkdir(out, { recursive: true });
      if (SLIDES) {
        for (const [lang, shots] of [["en", en], ["ar", ar]]) {
          const to = path.join(out, `slides-${lang}`);
          await rm(to, { recursive: true, force: true });
          await mkdir(to, { recursive: true });
          jobs.push({ html: carousel(p, shots, lang, host), to, w: 1080, h: 1350, slides: true });
        }
        report.push(`ok   ${p.slug}: slides in both languages`);
        continue;
      }
      const add = (name, html, w, h) => jobs.push({ html, to: path.join(out, name), w, h });
      add("linkedin-en.png", square(p, en, "en", host), 1200, 1200);
      add("linkedin-ar.png", square(p, ar, "ar", host), 1200, 1200);
      add("upwork.png", wide(p, en, "en", host, 1600, 1200), 1600, 1200);
      add("mostaql.png", wide(p, ar, "ar", host, 1600, 1200), 1600, 1200);
      add("fiverr.png", wide(p, en, "en", host, 1280, 769), 1280, 769);
      add("carousel-en.pdf", carousel(p, en, "en", host), 1080, 1350);
      add("carousel-ar.pdf", carousel(p, ar, "ar", host), 1080, 1350);
      report.push(`ok   ${p.slug}: 7 files`);
    }
    await render(jobs);
  }
} finally {
  await browser.close();
  await rm(tmp, { recursive: true, force: true });
}
console.log(report.join("\n"));
