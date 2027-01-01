"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { ui } from "@/content/ui";
import type { Locale, ProjectImage, ProjectVideo } from "@/content/types";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { PlayPause } from "@/components/ui/LoopVideo";
import { Bidi } from "@/components/ui/Bidi";
import { TransitionLink } from "@/components/site/TransitionLink";

export type ReelItem = { slug: string; name: string; tagline: string; href: string; images: (Pick<ProjectImage, "frame"> & { src: string; alt: string })[]; video?: ProjectVideo };

const STEP = 5200;

/** Real screens and films, one project at a time. Every name below the picture goes straight to its project. */
export function HeroReel({ items, lang }: { items: ReelItem[]; lang: Locale }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  // null: the visitor has not touched the button, so the system setting decides
  const [choice, setChoice] = useState<boolean | null>(null);
  const running = choice ?? !reduced;
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(true);
  // the first film, and every picture after the first one, are fetched when the page has settled
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let id: ReturnType<typeof setTimeout>;
    const settle = () => (id = setTimeout(() => setReady(true), 1200));
    if (document.readyState === "complete") settle();
    else window.addEventListener("load", settle, { once: true });
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    if (root.current) io.observe(root.current);
    return () => {
      clearTimeout(id);
      window.removeEventListener("load", settle);
      io.disconnect();
    };
  }, []);

  const moving = running && !held && seen;
  useEffect(() => {
    if (!moving) return;
    const id = setTimeout(() => {
      if (!document.hidden) setActive((i) => (i + 1) % items.length);
    }, STEP);
    return () => clearTimeout(id);
  }, [moving, active, items.length]);

  const current = items[active];
  if (items[0].video) preload(items[0].video.poster, { as: "image", fetchPriority: "high" });
  return (
    <div
      ref={root}
      className="reel"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="relative">
        <TransitionLink href={current.href} className="reel-stage group" aria-label={`${ui.hero.show[lang]}: ${current.name}`} data-cursor-label={lang === "ar" ? "افتح" : "Open"}>
          {items.map((item, i) => {
            const on = i === active;
            if (!on && !ready) return null;
            return (
              <div key={item.slug} className={`reel-slide ${on ? "is-on" : ""}`} aria-hidden={!on}>
                <Slide item={item} active={on} first={i === 0} moving={running && seen && ready} />
              </div>
            );
          })}
        </TransitionLink>
        <button type="button" className="media-toggle" onClick={() => setChoice(!running)} aria-label={(running ? ui.hero.pause : ui.hero.play)[lang]}>
          <PlayPause playing={running} />
        </button>
      </div>

      <p className="mt-4 min-h-[3em] text-sm leading-relaxed text-fg/75 sm:text-base" aria-live={running ? "off" : "polite"}>
        <Bidi text={current.tagline} lang={lang} />
      </p>

      <ul className="mt-3 grid grid-cols-2 gap-x-5 sm:grid-cols-3" aria-label={ui.hero.reel[lang]}>
        {items.map((item, i) => (
          <li key={item.slug}>
            <TransitionLink
              href={item.href}
              className={`reel-tab ${i === active ? "is-on" : ""}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              style={{ "--step": `${STEP}ms` } as React.CSSProperties}
              data-moving={i === active && moving ? "" : undefined}
            >
              <Bidi text={item.name} lang={lang} />
            </TransitionLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Slide({ item, active, first, moving }: { item: ReelItem; active: boolean; first: boolean; moving: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (active && moving) el.play().catch(() => {});
    else el.pause();
  }, [active, moving]);

  if (item.video)
    return (
      <video
        ref={video}
        src={item.video.src}
        poster={item.video.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        className="absolute inset-0 size-full object-cover"
      />
    );

  const phones = item.images.filter((x) => x.frame === "phone").slice(0, 3);
  if (item.images[0]?.frame === "phone")
    return (
      <div className="absolute inset-0 flex items-start justify-center gap-[4%] bg-[radial-gradient(circle_at_50%_0%,#3a1420,transparent_70%)] px-[7%] pt-[7%]">
        {phones.map((img, i) => (
          <div key={img.src} className={`relative aspect-[9/19.5] w-[28%] overflow-hidden rounded-[9%/4.2%] border-[3px] border-[#1a1e28] bg-black shadow-2xl ${i === 1 ? "" : "mt-[7%]"}`}>
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 200px, 28vw" className="object-cover object-top" />
          </div>
        ))}
      </div>
    );

  const img = item.images[0];
  return <Image src={img.src} alt={img.alt} fill preload={first} sizes="(min-width: 1024px) 730px, 100vw" className="object-cover object-top" />;
}
