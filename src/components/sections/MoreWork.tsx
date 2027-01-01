import Image from "next/image";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { shapeIndex } from "@/lib/scene-state";
import { hasCaseStudy, imageSrc, moreWork, workHref } from "@/lib/site";
import { Bidi } from "@/components/ui/Bidi";
import { Arrow } from "@/components/ui/Frames";
import { TransitionLink } from "@/components/site/TransitionLink";

export function MoreWork({ lang }: { lang: Locale }) {
  return (
    <section data-shape={shapeIndex("knot")} data-offset={0} data-dim={0.05} className="relative py-20 md:py-28">
      <div className="container-x">
        <p data-reveal className="eyebrow">
          {ui.more.eyebrow[lang]}
        </p>
        <h2 data-split className="mt-5 max-w-3xl font-display text-[clamp(2rem,3.8vw,3.4rem)] leading-[1] font-bold tracking-[-0.03em] rtl:leading-[1.25] rtl:tracking-normal">
          <Bidi text={ui.more.title[lang]} lang={lang} />
        </h2>
        <ul className="snap-row mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {moreWork.map((p, i) => {
            const source = p.links?.find((l) => l.href.includes("github.com"));
            const thumb = p.images?.find((x) => x.frame !== "phone") ?? p.images?.[0];
            return (
              <li key={p.slug} data-reveal data-delay={(i % 3) * 0.08} className="tile group">
                <TransitionLink href={workHref(lang, p.slug)} className="tile-media" aria-label={`${p.name[lang]}: ${ui.clients.view[lang]}`}>
                  {thumb && (
                    <Image
                      src={imageSrc(thumb, lang)}
                      alt={thumb.alt[lang]}
                      fill
                      sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw"
                      className={`transition-transform duration-700 group-hover:scale-[1.03] ${thumb.frame === "phone" ? "object-contain" : "object-cover object-top"}`}
                    />
                  )}
                </TransitionLink>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-bold">
                    <Bidi text={p.name[lang]} lang={lang} />
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg/70">
                    <Bidi text={p.tagline[lang]} lang={lang} />
                  </p>
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm">
                    <TransitionLink href={workHref(lang, p.slug)} className="link-accent" aria-label={`${(hasCaseStudy(p.slug) ? ui.more.caseStudy : ui.more.screens)[lang]}: ${p.name[lang]}`}>
                      {(hasCaseStudy(p.slug) ? ui.more.caseStudy : ui.more.screens)[lang]}
                    </TransitionLink>
                    {source && (
                      <a href={source.href} target="_blank" rel="noopener" className="link-muted group/link" aria-label={`${ui.more.source[lang]}: ${p.name[lang]}`}>
                        {ui.more.source[lang]} <Arrow external />
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
