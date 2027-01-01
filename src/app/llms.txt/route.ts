import { categories } from "@/content/types";
import { bio } from "@/content/bio";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { services, servicesPage } from "@/content/services";
import { ui } from "@/content/ui";
import { SITE_URL } from "@/lib/site";

/** A plain-text map of the site for language models (llmstxt.org). */
export function GET() {
  const sections = categories.map((c) => {
    const items = projects.filter((p) => p.categories[0] === c);
    return `## ${ui.categories[c].en}\n\n${items.map((p) => `- [${p.name.en}](${SITE_URL}/en/work/${p.slug}): ${p.tagline.en}.${p.live ? ` Live: ${p.live}` : ""}`).join("\n")}`;
  });
  const text = `# ${profile.name.en} (${profile.name.ar})

> ${bio.lead.en}

Other spellings of the name: ${profile.aliases.join(", ")}.

Every page exists in English (/en) and Arabic (/ar). Numbers on a project page state how they were measured.

## About

- [${bio.title.en}](${SITE_URL}/en/about)
- [${bio.title.ar}](${SITE_URL}/ar/about)
${[...bio.answers, bio.accounts].map(({ q, a }) => `- ${q.en} ${a.en}`).join("\n")}

## Services

- [${servicesPage.title.en}](${SITE_URL}/en/services)
- [${servicesPage.title.ar}](${SITE_URL}/ar/services)
${services.map((s) => `- ${s.title.en}: ${s.body.en}`).join("\n")}

${sections.join("\n\n")}

## Contact

- Email: ${profile.email}
- GitHub: ${profile.links.github}
- Instagram: ${profile.links.instagram}
- CV (PDF): ${SITE_URL}/cv/Mohammed_Saleh_Samman_CV_Backend_Engineer.pdf
`;
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
