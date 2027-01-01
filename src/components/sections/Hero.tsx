import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { cvFiles, heroReel, imageSrc, workHref } from "@/lib/site";
import { Arrow } from "@/components/ui/Frames";
import { HeroReel } from "@/components/sections/HeroReel";
import { TransitionLink } from "@/components/site/TransitionLink";

export function Hero({ lang }: { lang: Locale }) {
  const cv = cvFiles.find((f) => f.lang === lang)!.file;
  const [first, ...others] = profile.name[lang].split(" ");
  const rest = others.join(" ");
  const items = heroReel.filter((p) => p.video || p.images?.length).map((p) => ({
    slug: p.slug,
    name: p.name[lang],
    tagline: p.tagline[lang],
    href: workHref(lang, p.slug),
    images: (p.images ?? []).slice(0, 4).map((i) => ({ src: imageSrc(i, lang), alt: i.alt[lang], frame: i.frame })),
    video: p.video,
  }));
  return (
    <section data-shape={0} data-offset={1} data-dim={0.22} data-y-mobile={-1.6} className="relative flex min-h-[100svh] items-center pt-28 pb-16">
      <div className="container-x relative z-10 grid w-full items-center gap-12 lg:grid-cols-[minmax(0,9fr)_minmax(0,13fr)] lg:gap-14">
        <div>
          <p className="eyebrow rise">{ui.hero.eyebrow[lang]}</p>
          <h1 className="rise mt-5 font-display text-[clamp(2.7rem,4.7vw,4.5rem)] leading-[0.94] font-bold tracking-[-0.045em] rtl:leading-[1.2] rtl:tracking-normal">
            <span className="block">{first}</span>
            <span className="block">{rest}</span>
          </h1>
          <p className="text-gradient rise mt-6 font-display text-xl font-semibold sm:text-2xl">{profile.role[lang]}</p>
          <p className="rise mt-4 max-w-xl text-base leading-relaxed text-fg/75 sm:text-lg">{ui.hero.intro[lang]}</p>
          <div className="rise mt-8 flex flex-wrap items-center gap-3">
            <TransitionLink href={`/${lang}#work`} className="btn group" data-magnetic>
              {ui.hero.viewWork[lang]} <Arrow />
            </TransitionLink>
            <a href={cv} download className="btn-ghost" data-magnetic>
              {ui.cv.title[lang]}
            </a>
          </div>
        </div>
        <HeroReel items={items} lang={lang} />
      </div>
    </section>
  );
}
