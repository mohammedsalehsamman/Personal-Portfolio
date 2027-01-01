// What capture-projects.mjs photographs. `cwd` is relative to ROOT (the folder holding all projects).
// Shot fields: name, path, viewport ("desktop" | "mobile"), wait (ms), waitFor (selector),
// action(page) before the shot, hide (selectors), fullPage, locale.
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

const scrollTo = (selector, offset = 0) => async (page) => {
  await page.evaluate(
    ([s, o]) => {
      const el = document.querySelector(s);
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + o);
    },
    [selector, offset],
  );
};
const scrollBy = (y) => async (page) => {
  // step through the page so scroll-triggered animations fire
  for (let i = 0; i < 10; i++) {
    await page.mouse.wheel(0, y / 10);
    await page.waitForTimeout(120);
  }
};

// ---------- signed-in screens without touching real accounts ----------
// ASPU Insight: a real JWT for a local account, minted from the local Django database.
const ASPU_API = path.join(ROOT, "ASPU Insight", "aspu-insight-backend");
const aspuSession = (email) => () =>
  JSON.parse(execFileSync(path.join(ASPU_API, ".venv", "Scripts", "python.exe"), [path.join(ROOT, "portfolio-v2", "scripts", "aspu-session.py"), email], { cwd: ASPU_API, encoding: "utf8" }).trim().split("\n").pop());
const putAspu = ({ access, refresh, user }) => {
  localStorage.setItem("access_token", access);
  localStorage.setItem("refresh_token", refresh);
  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("aspu:lang", navigator.language.startsWith("ar") ? "ar" : "en");
};

// Hide marketing claims that no file backs up (see the MSS rule). Each group is a list of patterns;
// the smallest element whose text matches every pattern in the group is removed from the layout.
const hideClaims = (groups) => async (page) => {
  await page.evaluate((gs) => {
    for (const g of gs) {
      const res = g.map((p) => new RegExp(p, "i"));
      const all = [...document.body.querySelectorAll("*")].filter((el) => res.every((r) => r.test(el.textContent)));
      const smallest = all.filter((el) => !all.some((o) => o !== el && el.contains(o)));
      smallest.forEach((el) => (el.style.display = "none"));
    }
  }, groups);
};
const mssClaims = hideClaims([["win rate", "volume processed"], ["[0-9][0-9,]*[+] traders"]]);

export const projects = [
  // ---------- live client sites ----------
  {
    slug: "sada-almasar",
    base: "https://sada-almasar.com",
    hide: ['[class*="z-[9000]"]'],
    shots: [
      { name: "hero", wait: 4000 },
      { name: "services", wait: 3500, action: scrollTo("#services") },
      { name: "projects", wait: 3500, action: scrollTo("#projects") },
      { name: "home-mobile", viewport: "mobile", wait: 4000 },
    ],
  },
  {
    slug: "direct-ways",
    // directways.ae resets connections from this network, so it is captured from source
    cwd: "Direct Ways",
    dev: "npm run dev -- --port 5174 --strictPort",
    base: "http://localhost:5174",
    locale: "en",
    shots: [
      { name: "home", wait: 4000 },
      { name: "offers", wait: 3500, action: scrollTo("#offers") },
      { name: "packages", path: "/packages", wait: 4000 },
      { name: "home-mobile", viewport: "mobile", wait: 4000 },
    ],
  },

  // ---------- local projects ----------
  {
    slug: "label",
    cwd: "LABEL/web",
    dev: "npm run dev",
    base: "http://localhost:3000",
    startTimeout: 240_000,
    hide: ["nextjs-portal"],
    init: () => localStorage.setItem("label-lang", "en"),
    shots: [
      { name: "hero", wait: 9000, waitUntil: "load" },
      { name: "chapter", wait: 5000, waitUntil: "load", action: scrollBy(1800) },
      { name: "hero-mobile", viewport: "mobile", wait: 9000, waitUntil: "load" },
      { name: "admin-login", path: "/admin/login", wait: 3000, waitUntil: "load" },
    ],
  },
  {
    slug: "aspu-insight",
    services: [{ cwd: "ASPU Insight/aspu-insight-backend", dev: `"${path.join(ASPU_API, ".venv", "Scripts", "python.exe")}" manage.py runserver 8000 --noreload`, base: "http://localhost:8000/admin/login/", env: { CORS_ALLOWED_ORIGINS: "http://localhost:5175" } }],
    cwd: "ASPU Insight/aspu-insight-frontend/ASPU-Insight",
    dev: "npm run dev -- --port 5175 --strictPort",
    base: "http://localhost:5175",
    // an admin account of the local database
    setup: aspuSession(process.env.ASPU_CAPTURE_USER ?? "admin@example.com"),
    init: putAspu,
    shots: [
      { name: "home.en", locale: "en", wait: 5000 },
      { name: "home.ar", locale: "ar", wait: 5000 },
      { name: "admin", path: "/admin", locale: "en", wait: 5000 },
      { name: "phone.en", locale: "en", viewport: "mobile", wait: 5000 },
      { name: "phone.ar", locale: "ar", viewport: "mobile", wait: 5000 },
    ],
  },
  {
    // needs: pnpm services:up (Docker) and a seeded database
    slug: "spacecraft",
    cwd: "design-your-room",
    dev: "pnpm dev --port 3000",
    base: "http://localhost:3000",
    warmup: "/ar",
    init: () => localStorage.setItem("sc_onboarded_v1", "1"),
    startTimeout: 240_000,
    hide: ["nextjs-portal"],
    shots: [
      { name: "store", path: "/ar", wait: 5000, waitUntil: "load" },
      { name: "rooms", path: "/ar/rooms", wait: 5000, waitUntil: "load" },
      { name: "product", path: "/ar/products/nora-sofa", wait: 8000, waitUntil: "load" },
      { name: "editor", path: "/ar/design/new?template=living-furnished-01", wait: 15000, waitUntil: "load" },
      { name: "editor-en", path: "/en/design/new?template=living-furnished-01", wait: 15000, waitUntil: "load", locale: "en" },
      { name: "editor-mobile", path: "/ar/design/new?template=living-furnished-01", viewport: "mobile", wait: 15000, waitUntil: "load" },
    ],
  },
  {
    // Belle's app screens as designed (docs/design/mobile-screens), rendered from their HTML
    slug: "belle-biens",
    base: "file:///" + path.join(ROOT, "..", "Belle", "docs", "design", "mobile-screens").replaceAll("\\", "/"),
    shots: ["07_shop", "12_pbouquet", "21_checkout", "27_track"].map((d) => ({
      name: `screen-${d.slice(3)}`, path: `/${d}/code.html`, viewport: "mobile", wait: 2500, waitUntil: "load",
    })),
  },
  {
    slug: "momentum-signal-system",
    cwd: "../MSS - Momentum System Signal/frontend",
    dev: "npm run dev -- --port 5176 --strictPort",
    base: "http://localhost:5176",
    init: () => localStorage.setItem("language", navigator.language.startsWith("ar") ? "ar" : "en"),
    shots: [
      { name: "landing", locale: "en", wait: 5000, waitUntil: "load", action: mssClaims },
      { name: "landing.ar", locale: "ar", wait: 5000, waitUntil: "load", action: mssClaims },
      { name: "mt5-docs", path: "/mt5-docs", locale: "en", wait: 4000, waitUntil: "load", action: mssClaims },
    ],
  },
];
