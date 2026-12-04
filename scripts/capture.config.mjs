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
// Supabase apps: a fake session in localStorage plus mocked REST responses (demo data, never sent anywhere).
const supabaseUser = { id: "00000000-0000-4000-8000-000000000001", aud: "authenticated", role: "authenticated", email: "demo@example.com", app_metadata: { provider: "email" }, user_metadata: { full_name: "Demo" }, created_at: "2026-01-01T00:00:00Z" };
const supabaseSession = (ref) => () => ({
  key: `sb-${ref}-auth-token`,
  session: { access_token: "demo", refresh_token: "demo", token_type: "bearer", expires_in: 86400, expires_at: Math.floor(Date.now() / 1000) + 86400, user: supabaseUser },
});
const putSession = ({ key, session }) => localStorage.setItem(key, JSON.stringify(session));
const supabaseMock = (ref, tables) => async (ctx) => {
  await ctx.route(`https://${ref}.supabase.co/**`, (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.startsWith("/auth/v1/user")) return route.fulfill({ json: supabaseUser });
    const table = url.pathname.match(/^\/rest\/v1\/([^/?]+)/)?.[1];
    if (table) return route.fulfill({ json: tables[table] ?? [] });
    return route.fulfill({ json: {} });
  });
};

const ago = (h) => new Date(Date.now() - h * 3600_000).toISOString();
const morPlayers = ["أبو سامر", "خالد", "مازن", "رامي", "أبو علي", "فادي"].map((name, i) => ({ id: `p${i}`, name, user_id: supabaseUser.id, created_at: ago(500 - i) }));
const morMatches = [
  [0, 1, 2, 3, 640, 515, 1], [4, 5, 0, 2, 410, 655, 2], [1, 3, 4, 5, 700, 590, 1], [0, 4, 1, 5, 620, 480, 1],
  [2, 3, 0, 1, 530, 645, 2], [0, 1, 4, 5, 665, 600, 1], [3, 5, 1, 2, 625, 610, 1], [0, 2, 3, 4, 455, 630, 2],
].map(([a, b, c, d, t1, t2, w], i) => ({
  id: `m${i}`, user_id: supabaseUser.id, team1_player1_id: `p${a}`, team1_player2_id: `p${b}`, team2_player1_id: `p${c}`, team2_player2_id: `p${d}`,
  team1_total: t1, team2_total: t2, winner_team: w, is_extended: t1 > 620 && t2 > 600, created_at: ago(20 + i * 26), completed_at: ago(19 + i * 26),
}));
const tradeNotes = [
  { id: "n1", title: "BTC price alert", message: "BTC crossed your alert level", type: "alert", symbol: "BTCUSDT", price: null, created_at: ago(1) },
  { id: "n2", title: "Order filled", message: "Bought 0.25 ETH", type: "buy", symbol: "ETHUSDT", price: null, created_at: ago(5) },
  { id: "n3", title: "Order filled", message: "Sold 12 SOL", type: "sell", symbol: "SOLUSDT", price: null, created_at: ago(26) },
];

// ASPU Insight: a real JWT for a local account, minted from the local Django database.
const ASPU_API = path.join(ROOT, "ASPU Insight", "aspu-insight-backend");
const aspuSession = (email) => () =>
  JSON.parse(execFileSync(path.join(ASPU_API, ".venv", "Scripts", "python.exe"), [path.join(ROOT, "portfolio-v2", "scripts", "aspu-session.py"), email], { cwd: ASPU_API, encoding: "utf8" }).trim().split("\n").pop());
const putAspu = ({ access, refresh, user }) => {
  localStorage.setItem("access_token", access);
  localStorage.setItem("refresh_token", refresh);
  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("aspu:lang", "en");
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
const both = (...fns) => async (page) => { for (const fn of fns) await fn(page); };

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
    slug: "building-3d",
    cwd: "3D",
    dev: "npm run dev -- --port 5173 --strictPort",
    base: "http://localhost:5173",
    shots: [
      { name: "overview", wait: 9000, waitUntil: "load" },
      { name: "exploded", path: "/?explode=1&hour=15", wait: 9000, waitUntil: "load" },
      { name: "section", path: "/?section=0.5&hour=10", wait: 9000, waitUntil: "load" },
      { name: "unit", path: "/?space=F3-S06&instant=1", wait: 9000, waitUntil: "load" },
      { name: "schedule", path: "/?schedule=1", wait: 9000, waitUntil: "load" },
    ],
  },
  {
    slug: "al-maydani",
    cwd: "al-maydani-almumayaz",
    dev: "npm run dev",
    base: "http://localhost:8080",
    shots: [
      { name: "hero", wait: 3000 },
      { name: "featured", wait: 3000, action: scrollTo("#featured") },
      { name: "branches", wait: 3000, action: scrollTo("#branches") },
      { name: "hero-mobile", viewport: "mobile", wait: 3000 },
    ],
  },
  {
    slug: "sheda-online",
    cwd: "sheda-online",
    dev: "npm run dev -- --port 8080 --strictPort",
    base: "http://localhost:8080",
    shots: [
      { name: "home", wait: 3000 },
      { name: "levels", path: "/solo", wait: 3000 },
      { name: "table", path: "/solo?level=3", wait: 6000 },
      { name: "rules", path: "/rules", wait: 3000 },
      { name: "table-mobile", path: "/solo?level=3", viewport: "mobile", wait: 6000 },
    ],
  },
  {
    slug: "nextrade",
    cwd: "NexTrade",
    dev: "npm run dev -- --port 8080 --strictPort",
    base: "http://localhost:8080",
    locale: "en",
    setup: supabaseSession("ggtnepojcfamlbkfdbhx"),
    init: putSession,
    mock: supabaseMock("ggtnepojcfamlbkfdbhx", { notifications: tradeNotes }),
    shots: [
      { name: "dashboard", path: "/dashboard", wait: 6000, waitUntil: "load" },
      { name: "chart", path: "/chart/btc", wait: 7000, waitUntil: "load" },
      { name: "wallet", path: "/wallet", wait: 5000, waitUntil: "load" },
      { name: "sign-in", path: "/", wait: 3000, waitUntil: "load", init: false },
      { name: "dashboard-mobile", path: "/dashboard", viewport: "mobile", wait: 6000, waitUntil: "load" },
    ],
  },
  {
    slug: "mor-scores",
    cwd: "حسابات-المور",
    dev: "npm run dev -- --port 8080 --strictPort",
    base: "http://localhost:8080",
    setup: supabaseSession("ibrlxsmykvznebmmfnwq"),
    init: putSession,
    mock: supabaseMock("ibrlxsmykvznebmmfnwq", { players: morPlayers, matches: morMatches, match_scores: [] }),
    shots: [
      { name: "home", path: "/", viewport: "mobile", wait: 3500 },
      { name: "stats", path: "/stats", viewport: "mobile", wait: 3500 },
      { name: "history", path: "/history", viewport: "mobile", wait: 3500 },
      { name: "players", path: "/players", viewport: "mobile", wait: 3500 },
      { name: "stats-desktop", path: "/stats", wait: 3500 },
    ],
  },
  {
    slug: "multi-chain-wallet",
    cwd: "multi-chain-wallet",
    dev: "npx expo start --web --port 8081",
    base: "http://localhost:8081",
    startTimeout: 300_000,
    locale: "en",
    shots: [
      { name: "start", viewport: "mobile", wait: 12000, waitUntil: "load" },
    ],
  },
  {
    slug: "aspu-insight",
    services: [{ cwd: "ASPU Insight/aspu-insight-backend", dev: `"${path.join(ASPU_API, ".venv", "Scripts", "python.exe")}" manage.py runserver 8000 --noreload`, base: "http://localhost:8000/admin/login/", env: { CORS_ALLOWED_ORIGINS: "http://localhost:5175" } }],
    cwd: "ASPU Insight/aspu-insight-frontend/ASPU-Insight",
    dev: "npm run dev -- --port 5175 --strictPort",
    base: "http://localhost:5175",
    locale: "en",
    setup: aspuSession("mohammedsalehsamman@gmail.com"),
    init: putAspu,
    shots: [
      { name: "home", wait: 5000 },
      { name: "admin", path: "/admin", wait: 5000 },
      { name: "editor", path: "/Editor", wait: 5000 },
      { name: "home-mobile", viewport: "mobile", wait: 5000 },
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
    locale: "en",
    shots: [
      { name: "landing", wait: 5000, waitUntil: "load", action: mssClaims },
      { name: "landing-2", wait: 4000, waitUntil: "load", action: both(mssClaims, scrollBy(900)) },
      { name: "mt5-docs", path: "/mt5-docs", wait: 4000, waitUntil: "load", action: mssClaims },
    ],
  },
];
