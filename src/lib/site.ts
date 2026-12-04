import { caseStudies } from "@/content/case-studies";
import { projects } from "@/content/projects";
import { workPageSlugs } from "@/content/work-pages";
import type { Locale, Project } from "@/content/types";
import { shapeIndex, type ShapeName } from "./scene-state";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mss--portfolio.vercel.app").replace(/\/$/, "");

/** Short label for a project's live link: host without "www.", plus the path when there is one (t.me/bot). */
export const liveLabel = (p: Pick<Project, "live" | "slug">) => {
  if (!p.live) return p.slug;
  const u = new URL(p.live);
  return u.host.replace(/^www\./, "") + u.pathname.replace(/\/$/, "");
};

/** Only the Backend Engineer CV is published. */
export const cvFiles = [
  { variant: "backend", lang: "en", file: "/cv/Mohammed_Saleh_Samman_CV_Backend_Engineer.pdf" },
  { variant: "backend", lang: "ar", file: "/cv/Mohammed_Saleh_Samman_CV_Backend_Engineer_AR.pdf" },
] as const;

const bySlug = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project ${slug}`);
  return p;
};

/** The three flagship chapters on the home page, each with its particle shape. */
export const flagship: { project: Project; shape: ShapeName; offset: number; kind: "client" | "graduation" | "product" }[] = [
  { project: bySlug("belle-biens"), shape: "bloom", offset: 1, kind: "client" },
  { project: bySlug("momentum-signal-system"), shape: "candles", offset: -1, kind: "product" },
  { project: bySlug("aspu-insight"), shape: "graph", offset: 1, kind: "graduation" },
];

export const clientSites = projects.filter((p) => p.client);

const flagshipSlugs = new Set(flagship.map((f) => f.project.slug));
export const moreWork = projects
  .filter((p) => !p.client && !flagshipSlugs.has(p.slug))
  .sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99));

/** Shape shown behind each work page, matching its home chapter where there is one. */
const caseShape: Record<string, ShapeName> = {
  "belle-biens": "bloom",
  "momentum-signal-system": "candles",
  "aspu-insight": "graph",
  "multi-chain-wallet": "chain",
  "telecom-churn": "knot",
  "sheda-online": "neural",
  spacecraft: "globe",
  "building-3d": "graph",
  label: "bloom",
  nextrade: "candles",
};

/** Every project with a /work page: a written case study, or at least screenshots. */
export { workPageSlugs };
export const hasCaseStudy = (slug: string) => slug in caseStudies;
export const hasWorkPage = (slug: string) => workPageSlugs.includes(slug);
export const caseStudyShape = (slug: string) => shapeIndex(caseShape[slug] ?? "neural");

export const workHref = (lang: Locale, slug: string) => `/${lang}/work/${slug}`;

/** Work pages in home order, used for "next project". */
export const caseOrder = [...flagship.map((f) => f.project.slug), ...clientSites.map((p) => p.slug), ...moreWork.map((p) => p.slug)].filter(hasWorkPage);
