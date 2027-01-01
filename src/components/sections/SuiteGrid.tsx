import Image from "next/image";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { bySlug, imageSrc, localHref, shapeFor, SUITE, suiteApps, workHref } from "@/lib/site";
import { Bidi } from "@/components/ui/Bidi";
import { Arrow, Metrics } from "@/components/ui/Frames";
import { TransitionLink } from "@/components/site/TransitionLink";

/** The MSS Developer Suite: six released apps, each with its screen, one line and its download. */
export function SuiteGrid({ lang, index }: { lang: Locale; index: number }) {
  const suite = bySlug(SUITE);
  return (
    <section id="suite" data-shape={shapeFor(suite)} data-offset={1} data-dim={0.05} className="relative py-20 md:py-28">
      <div className="container-x">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p data-reveal className="eyebrow flex items-center gap-3">
              <span dir="ltr">0{index + 1}</span>
              <span className="h-px w-8 bg-accent/60" />
              <span>{ui.suite.eyebrow[lang]}</span>
            </p>
            <h2 data-split className="mt-5 font-display text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[0.98] font-bold tracking-[-0.035em] rtl:leading-[1.25] rtl:tracking-normal">
              {ui.suite.title[lang]}
            </h2>
            <p data-reveal className="mt-5 max-w-xl text-lg leading-relaxed text-fg/80">
              {ui.suite.body[lang]}
            </p>
            <div data-reveal className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={suite.live} target="_blank" rel="noopener" className="btn group" data-magnetic>
                {ui.suite.hub[lang]} <Arrow external />
              </a>
              <TransitionLink href={workHref(lang, suite.slug)} className="link-accent group text-sm">
                {ui.chapter.readCase[lang]} <Arrow />
              </TransitionLink>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Metrics metrics={suite.metrics} lang={lang} />
          </div>
        </div>

        <ul className="snap-row mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {suiteApps.map((p, i) => {
            const img = p.images?.[0];
            const download = p.links?.find((l) => l.href.includes("/releases/"));
            return (
              <li key={p.slug} data-reveal data-delay={(i % 3) * 0.08} className="tile group">
                <TransitionLink href={workHref(lang, p.slug)} className="tile-media" aria-label={`${p.name[lang]}: ${ui.suite.details[lang]}`}>
                  {img && <Image src={imageSrc(img, lang)} alt={img.alt[lang]} fill sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />}
                </TransitionLink>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-bold" dir="ltr">
                    <span className="block rtl:text-right">{p.name[lang]}</span>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg/70">
                    <Bidi text={p.tagline[lang]} lang={lang} />
                  </p>
                  <div className="mt-auto flex gap-5 pt-5 text-sm">
                    {download && (
                      <a href={localHref(download, lang)} target="_blank" rel="noopener" className="link-accent group/link" aria-label={`${ui.suite.download[lang]} ${p.name[lang]}`}>
                        {ui.suite.download[lang]} <Arrow external />
                      </a>
                    )}
                    <TransitionLink href={workHref(lang, p.slug)} className="link-muted" aria-label={`${ui.suite.details[lang]}: ${p.name[lang]}`}>
                      {ui.suite.details[lang]}
                    </TransitionLink>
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
