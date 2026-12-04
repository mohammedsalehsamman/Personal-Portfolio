import { caseStudies } from "./case-studies";
import { projects } from "./projects";

/** Projects that get a /[lang]/work/[slug] page: a written case study, or at least screenshots. */
export const workPageSlugs = projects.filter((p) => p.slug in caseStudies || (p.images?.length ?? 0) > 0).map((p) => p.slug);
