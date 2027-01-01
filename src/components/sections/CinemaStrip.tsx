import Image from "next/image";
import { ui } from "@/content/ui";
import type { Locale, Project } from "@/content/types";
import { shapeIndex } from "@/lib/scene-state";
import { cinema, imageSrc, workHref } from "@/lib/site";
import { Bidi } from "@/components/ui/Bidi";
import { Arrow } from "@/components/ui/Frames";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { TransitionLink } from "@/components/site/TransitionLink";

/** The 3D work, shown as film: silent loops recorded from the real sites, playing only while visible. */
export function CinemaStrip({ lang }: { lang: Locale }) {
  return (
    <section id="film" data-shape={shapeIndex("knot")} data-offset={0} data-dim={0.05} className="relative py-20 md:py-28">
      <div className="container-x">
        <p data-reveal className="eyebrow">
          {ui.cinema.eyebrow[lang]}
        </p>
        <h2 data-split className="mt-5 max-w-3xl font-display text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[0.98] font-bold tracking-[-0.035em] rtl:leading-[1.25] rtl:tracking-normal">
          {ui.cinema.title[lang]}
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-6">
          {cinema.map((p, i) => (
            <Film key={p.slug} project={p} lang={lang} className={i === 0 ? "aspect-[16/10] md:col-span-4 md:aspect-video" : i === 1 ? "aspect-[16/11] md:col-span-2 md:aspect-auto" : "aspect-[16/11] md:col-span-2"} wide={i === 0} delay={(i % 3) * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Film({ project: p, lang, className, wide, delay }: { project: Project; lang: Locale; className: string; wide: boolean; delay: number }) {
  const img = p.images?.[0];
  return (
    <article data-reveal data-delay={delay} className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-black ${className}`}>
      {p.video ? (
        <LoopVideo video={p.video} lang={lang} />
      ) : (
        img && <Image src={imageSrc(img, lang)} alt={img.alt[lang]} fill sizes={wide ? "(min-width: 768px) 820px, 100vw" : "(min-width: 768px) 400px, 100vw"} className="object-cover" />
      )}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-4/5 bg-gradient-to-t from-black/95 via-black/65 via-45% to-transparent" />
      {/* the whole card is the link; the play button stays above it */}
      <TransitionLink href={workHref(lang, p.slug)} className="absolute inset-0 z-[1] flex flex-col justify-end p-5" data-cursor-label={lang === "ar" ? "افتح" : "Open"}>
        <h3 className={`font-display font-bold ${wide ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          <Bidi text={p.name[lang]} lang={lang} /> <Arrow />
        </h3>
        <p className={`mt-1 text-sm leading-relaxed text-fg/80 ${wide ? "max-w-md" : "line-clamp-2"}`}>
          <Bidi text={p.tagline[lang]} lang={lang} />
        </p>
      </TransitionLink>
    </article>
  );
}
