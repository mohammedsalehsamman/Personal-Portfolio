import Image from "next/image";
import { ui } from "@/content/ui";
import type { Locale, Project } from "@/content/types";
import { chapterKind, imageSrc, liveLabel, localHref, shapeFor, workHref } from "@/lib/site";
import { Bidi } from "@/components/ui/Bidi";
import { Arrow, Chips, FramedImage, Metrics } from "@/components/ui/Frames";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { TransitionLink } from "@/components/site/TransitionLink";

/** One flagship project: the text on one side, its real screens on the other. On phones the screens come before the numbers. */
export function ProjectChapter({ project: p, index, lang }: { project: Project; index: number; lang: Locale }) {
  const flip = index % 2 === 1;
  const phones = (p.images ?? []).filter((i) => i.frame === "phone").slice(0, 3);
  const first = p.images?.[0];
  const inset = p.images?.find((i) => i.inset);
  return (
    <section data-shape={shapeFor(p)} data-offset={flip ? -1 : 1} data-dim={0.2} className="relative py-20 md:py-28">
      <div className="container-x grid gap-9 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-14 lg:gap-y-0">
        <div className={`lg:col-span-5 lg:row-start-2 ${flip ? "lg:col-start-8" : "lg:col-start-1"}`}>
          <p data-reveal className="eyebrow flex items-center gap-3">
            <span dir="ltr">0{index + 1}</span>
            <span className="h-px w-8 bg-accent/60" />
            <span>
              {ui.chapter[chapterKind(p)][lang]} · {p.period}
            </span>
          </p>
          <h2 data-split className="mt-5 font-display text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[0.98] font-bold tracking-[-0.035em] rtl:leading-[1.25] rtl:tracking-normal">
            <Bidi text={p.name[lang]} lang={lang} />
          </h2>
          <p data-reveal className="mt-5 text-lg leading-relaxed text-fg/80">
            <Bidi text={p.tagline[lang]} lang={lang} />
          </p>
          {p.role && (
            <p data-reveal className="mt-2 text-sm text-muted">
              {p.role[lang]}
            </p>
          )}
        </div>

        <div data-reveal className={`self-center lg:col-span-7 lg:row-span-4 lg:row-start-1 ${flip ? "lg:col-start-1" : "lg:col-start-6"}`}>
          {first?.frame === "phone" ? (
            <div className="flex items-start justify-center gap-[4%]">
              {phones.map((img, i) => (
                <div key={img.src} className={`w-[30%] max-w-[250px] ${i === 1 ? "" : "mt-[8%]"}`}>
                  <FramedImage image={img} lang={lang} url={liveLabel(p)} />
                </div>
              ))}
            </div>
          ) : p.video ? (
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
              <LoopVideo video={p.video} lang={lang} />
            </div>
          ) : (
            first && (
              <div className={inset ? "relative pb-[7%]" : undefined}>
                <FramedImage image={first} lang={lang} url={liveLabel(p)} />
                {inset && (
                  <div className="absolute end-[4%] bottom-0 w-[42%] overflow-hidden rounded-xl border border-black/10 shadow-[0_24px_60px_-18px_rgb(0_0_0/0.75)]">
                    <Image src={imageSrc(inset, lang)} alt={inset.alt[lang]} width={1280} height={1360} sizes="(min-width: 1024px) 22vw, 42vw" className="block h-auto w-full" />
                  </div>
                )}
              </div>
            )
          )}
        </div>

        <div className={`lg:col-span-5 lg:row-start-3 ${flip ? "lg:col-start-8" : "lg:col-start-1"}`}>
          <Metrics metrics={p.metrics} lang={lang} className="lg:mt-8" />
          <div data-reveal>
            <Chips items={p.stack.slice(0, 6)} className="mt-7" />
          </div>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <TransitionLink href={workHref(lang, p.slug)} className="btn group" data-magnetic>
              {ui.chapter.readCase[lang]} <Arrow />
            </TransitionLink>
            {p.live && (
              <a href={localHref({ href: p.live }, lang)} target="_blank" rel="noopener" className="link-accent group text-sm">
                {ui.clients.visit[lang]} <Arrow external />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
