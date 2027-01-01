import { caseStudies } from "@/content/case-studies";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { workPageSlugs } from "@/content/work-pages";
import type { L, Link, Locale, Project, ProjectImage } from "@/content/types";
import { shapeIndex, type ShapeName } from "./scene-state";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? profile.links.portfolio).replace(/\/$/, "");

/** Short label for a project's live link: host without "www.", plus the path when there is one (t.me/bot). */
export const liveLabel = (p: Pick<Project, "live" | "slug">) => {
  if (!p.live) return p.slug;
  const u = new URL(p.live);
  return u.host.replace(/^www\./, "") + u.pathname.replace(/^\/en(?=\/)/, "").replace(/\/$/, "");
};

/** Pages of MSS Hub exist once per language: an Arabic visitor gets the Arabic one. */
export const localHref = (link: Pick<Link, "href" | "hrefAr">, lang: Locale) =>
  lang === "ar" ? (link.hrefAr ?? link.href.replace(/^(https:\/\/mss\.[^/]+)\/en(?=\/|$)/, "$1/ar")) : link.href;

export const imageSrc = (img: ProjectImage, lang: Locale) => (lang === "ar" ? (img.srcAr ?? img.src) : img.src);

/** Only the Backend Engineer CV is published. */
export const cvFiles = [
  { variant: "backend", lang: "en", file: "/cv/Mohammed_Saleh_Samman_CV_Backend_Engineer.pdf" },
  { variant: "backend", lang: "ar", file: "/cv/Mohammed_Saleh_Samman_CV_Backend_Engineer_AR.pdf" },
] as const;

export const bySlug = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project ${slug}`);
  return p;
};

/** The flagship chapters on the home page, in the order of projects.ts. The suite has a section of its own. */
export const flagship = projects.filter((p) => p.flagship);
export const SUITE = "mss-suite";
export const suiteApps = projects.filter((p) => p.categories[0] === "tools" && !p.flagship && p.slug !== "mss-hub");
export const cinema = projects.filter((p) => p.categories[0] === "3d");
export const clientSites = projects.filter((p) => p.client);
export const moreWork = projects.filter((p) => p.categories[0] === "apps");

/** What the hero shows, strongest mix first: each one is a real screen or film. */
export const heroReel = ["mss-airlines", "belle-biens", "gt3rs", "mss-suite", "al-mawwar", "spacecraft"].map(bySlug);

export const chapterKind = (p: Project) => (p.kind === "graduation" ? "graduation" : p.categories.includes("clients") ? "client" : "product");

/** Shape shown behind each project, on the home page and on its own page. */
const shapes: Record<string, ShapeName> = {
  "belle-biens": "bloom",
  label: "bloom",
  "mss-airlines": "globe",
  "mss-suite": "chain",
  "aspu-insight": "graph",
  "momentum-signal-system": "candles",
  "telecom-churn": "candles",
  spacecraft: "globe",
  "building-3d": "graph",
};
export const shapeFor = (p: Pick<Project, "slug" | "categories">) =>
  shapeIndex(shapes[p.slug] ?? (p.categories[0] === "tools" ? "chain" : p.categories[0] === "3d" ? "knot" : "neural"));

/** Every project with a /work page: a written case study, or at least screenshots. */
export { workPageSlugs };
export const hasCaseStudy = (slug: string) => slug in caseStudies;
export const hasWorkPage = (slug: string) => workPageSlugs.includes(slug);

export const workHref = (lang: Locale, slug: string) => `/${lang}/work/${slug}`;

/** Work pages in order of importance, used for "next project". */
export const caseOrder = workPageSlugs;

/** A 1200×630 card per page and language, made by scripts/make-covers.mjs --og. */
export const ogImage = (slug: string, lang: Locale, alt: L) => ({ url: `/og/${slug}.${lang}.jpg`, width: 1200, height: 630, alt: alt[lang] });
