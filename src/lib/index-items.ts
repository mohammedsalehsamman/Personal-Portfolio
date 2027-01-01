import { projects } from "@/content/projects";
import type { Locale } from "@/content/types";
import type { IndexItem } from "@/components/sections/WorkIndex";
import { imageSrc, workHref } from "./site";

/** The work index needs only names and one small picture per project, so that is all it sends to the browser. */
export const indexItems = (lang: Locale): IndexItem[] =>
  projects.map((p) => {
    const img = p.images?.find((i) => i.frame !== "phone") ?? p.images?.[0];
    return {
      slug: p.slug,
      href: workHref(lang, p.slug),
      name: p.name[lang],
      tagline: p.tagline[lang],
      period: p.period,
      categories: p.categories,
      thumb: img ? { src: imageSrc(img, lang), phone: img.frame === "phone" } : undefined,
    };
  });
