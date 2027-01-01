import { bio } from "@/content/bio";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { services, servicesPage } from "@/content/services";
import { ui } from "@/content/ui";
import type { Locale, Project } from "@/content/types";
import { imageSrc, localHref, SITE_URL, workHref } from "./site";

const personId = `${SITE_URL}/#person`;
const abs = (path: string) => `${SITE_URL}${path}`;

const person = {
  "@type": "Person",
  "@id": personId,
  name: profile.name.en,
  alternateName: [...profile.aliases, profile.handle],
  givenName: "Mohammed",
  familyName: "Samman",
  description: bio.lead.en,
  jobTitle: profile.role.en,
  email: `mailto:${profile.email}`,
  url: SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Damascus", addressCountry: "SY" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Alsham Private University" },
  mainEntityOfPage: abs("/en/about"),
  knowsLanguage: ["ar", "en"],
  sameAs: [profile.links.github, profile.links.instagram],
  knowsAbout: ["Backend Engineering", "Django", "NestJS", "PostgreSQL", ".NET", "Machine Learning", "NLP", "WebGL"],
};

export const homeData = (lang: Locale) => ({
  "@context": "https://schema.org",
  "@graph": [
    person,
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: abs(`/${lang}`), name: profile.shortName[lang], alternateName: [profile.name[lang], "mohammedsamman.com"], description: profile.metaDescription[lang], inLanguage: lang, publisher: { "@id": personId } },
  ],
});

export const aboutData = (lang: Locale) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: bio.title[lang],
  url: abs(`/${lang}/about`),
  inLanguage: lang,
  mainEntity: { ...person, description: bio.lead[lang] },
});

export const servicesData = (lang: Locale) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: servicesPage.title[lang],
  description: servicesPage.description[lang],
  url: abs(`/${lang}/services`),
  inLanguage: lang,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: services.length,
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Service", name: s.title[lang], description: s.body[lang], url: abs(`/${lang}/services#${s.id}`), provider: { "@type": "Person", "@id": personId, name: profile.name.en, url: SITE_URL } },
    })),
  },
});

const list = (lang: Locale) =>
  projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(workHref(lang, p.slug)), name: p.name[lang] }));

export const workData = (lang: Locale) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: ui.index.pageTitle[lang],
  url: abs(`/${lang}/work`),
  inLanguage: lang,
  author: { "@type": "Person", "@id": personId, name: profile.name.en, url: SITE_URL },
  mainEntity: { "@type": "ItemList", numberOfItems: projects.length, itemListElement: list(lang) },
});

const windowsApp = (p: Project) => p.links?.some((l) => l.href.includes("-Download/releases/"));

export function projectData(p: Project, lang: Locale) {
  const url = abs(workHref(lang, p.slug));
  const common = {
    name: p.name[lang],
    description: p.tagline[lang],
    inLanguage: lang,
    image: p.images?.slice(0, 3).map((i) => abs(imageSrc(i, lang))),
    author: { "@type": "Person", "@id": personId, name: profile.name.en, url: SITE_URL },
  };
  const download = p.links?.find((l) => l.href.includes("/releases/"))?.href;
  return {
    "@context": "https://schema.org",
    "@graph": [
      windowsApp(p)
        ? { "@type": "SoftwareApplication", ...common, url: p.live ? localHref({ href: p.live }, lang) : url, mainEntityOfPage: url, applicationCategory: "DeveloperApplication", operatingSystem: "Windows 11", downloadUrl: download, offers: { "@type": "Offer", price: 0, priceCurrency: "USD" } }
        : { "@type": "CreativeWork", ...common, url, ...(p.live && { sameAs: p.live }), keywords: p.stack.join(", ") },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: profile.name[lang], item: abs(`/${lang}`) },
          { "@type": "ListItem", position: 2, name: ui.index.pageTitle[lang], item: abs(`/${lang}/work`) },
          { "@type": "ListItem", position: 3, name: p.name[lang], item: url },
        ],
      },
    ],
  };
}
