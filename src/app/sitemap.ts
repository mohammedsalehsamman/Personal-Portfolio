import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { locales } from "@/content/types";
import { imageSrc, SITE_URL, workPageSlugs } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", "/work", ...workPageSlugs.map((s) => `/work/${s}`)];
  return paths.flatMap((path) =>
    locales.map((lang) => {
      const project = projects.find((p) => path === `/work/${p.slug}`);
      return {
        url: `${SITE_URL}/${lang}${path}`,
        alternates: { languages: { ...Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}${path}`])), "x-default": `${SITE_URL}/en${path}` } },
        images: project?.images?.map((i) => `${SITE_URL}${imageSrc(i, lang)}`),
      };
    }),
  );
}
