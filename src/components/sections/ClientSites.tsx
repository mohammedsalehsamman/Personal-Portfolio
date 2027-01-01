import Image from "next/image";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { shapeIndex } from "@/lib/scene-state";
import { clientSites, liveLabel, workHref } from "@/lib/site";
import { Bidi } from "@/components/ui/Bidi";
import { Arrow, BrowserFrame } from "@/components/ui/Frames";
import { TransitionLink } from "@/components/site/TransitionLink";

export function ClientSites({ lang }: { lang: Locale }) {
  return (
    <section data-shape={shapeIndex("knot")} data-offset={0} data-dim={0.05} className="relative py-20 md:py-28">
      <div className="container-x">
        <p data-reveal className="eyebrow">
          {ui.clients.eyebrow[lang]}
        </p>
        <h2 data-split className="mt-5 max-w-3xl font-display text-[clamp(2rem,3.8vw,3.4rem)] leading-[1] font-bold tracking-[-0.03em] rtl:leading-[1.25] rtl:tracking-normal">
          {ui.clients.title[lang]}
        </h2>
        <p data-reveal className="mt-5">
          <TransitionLink href={`/${lang}/services`} className="link-accent group text-sm">
            {ui.clients.services[lang]} <Arrow />
          </TransitionLink>
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          {clientSites.map((p, i) => {
            const host = liveLabel(p);
            const img = p.images?.find((x) => x.frame === "browser") ?? p.images?.[0];
            return (
              <article key={p.slug} data-reveal data-delay={i * 0.1} className="group">
                <TransitionLink href={workHref(lang, p.slug)} className="block" aria-label={`${p.name[lang]}: ${ui.clients.view[lang]}`}>
                  <BrowserFrame url={host}>
                    {img && <Image src={img.src} alt={img.alt[lang]} fill sizes="(min-width: 768px) 32vw, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />}
                  </BrowserFrame>
                </TransitionLink>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-bold">
                    <Bidi text={p.name[lang]} lang={lang} />
                  </h3>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener" className="link-accent group/link shrink-0 text-sm" aria-label={`${ui.clients.visit[lang]}: ${p.name[lang]}`}>
                      {ui.clients.visit[lang]} <Arrow external />
                    </a>
                  )}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-fg/70">
                  <Bidi text={p.tagline[lang]} lang={lang} />
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
