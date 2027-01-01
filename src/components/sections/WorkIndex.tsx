"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ui } from "@/content/ui";
import { categories, type Category, type Locale } from "@/content/types";
import { Bidi } from "@/components/ui/Bidi";
import { TransitionLink } from "@/components/site/TransitionLink";

export type IndexItem = {
  slug: string;
  href: string;
  name: string;
  tagline: string;
  period: string;
  categories: Category[];
  thumb?: { src: string; phone: boolean };
};

const isCategory = (v: string): v is Category => (categories as readonly string[]).includes(v);

/** All projects in one place, with filters. "compact" sits under the hero; "page" is /[lang]/work with larger pictures. */
export function WorkIndex({ items, lang, variant = "compact" }: { items: IndexItem[]; lang: Locale; variant?: "compact" | "page" }) {
  const [filter, setFilter] = useState<Category | "all">("all");

  // /work#tools opens with that filter
  useEffect(() => {
    if (variant !== "page") return;
    const read = () => {
      const h = window.location.hash.slice(1);
      setFilter(isCategory(h) ? h : "all");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [variant]);

  const choose = (c: Category | "all") => {
    setFilter(c);
    if (variant === "page") history.replaceState(history.state, "", c === "all" ? window.location.pathname : `#${c}`);
  };

  const shown = items.filter((p) => filter === "all" || p.categories.includes(filter));
  const count = (c: Category | "all") => (c === "all" ? items.length : items.filter((p) => p.categories.includes(c)).length);

  return (
    <>
      <div role="group" aria-label={ui.index.filter[lang]} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {(["all", ...categories] as const).map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => choose(c)} className="filter">
            {ui.categories[c][lang]}
            <span dir="ltr">{count(c)}</span>
          </button>
        ))}
      </div>

      {variant === "compact" ? (
        <ul className={`mt-6 grid grid-cols-1 md:grid-cols-2 md:gap-x-10 ${filter === "all" ? "index-short" : ""}`}>
          {shown.map((p) => (
            <li key={p.slug}>
              <TransitionLink href={p.href} className="index-row group">
                <span className="index-thumb">{p.thumb && <Thumb thumb={p.thumb} sizes="96px" />}</span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 font-display text-lg leading-snug font-semibold transition-colors group-hover:text-accent md:line-clamp-1">
                    <Bidi text={p.name} lang={lang} />
                  </span>
                  <span className="line-clamp-3 text-sm text-muted md:line-clamp-1">
                    <Bidi text={p.tagline} lang={lang} />
                  </span>
                </span>
                <span aria-hidden className="text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
                  →
                </span>
              </TransitionLink>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <li key={p.slug}>
              <TransitionLink href={p.href} className="group block">
                <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                  {p.thumb && <Thumb thumb={p.thumb} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" eager={i < 3} />}
                </span>
                <span className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="font-display text-xl font-semibold transition-colors group-hover:text-accent">
                    <Bidi text={p.name} lang={lang} />
                  </span>
                  <span className="shrink-0 font-mono text-xs text-muted" dir="ltr">
                    {p.period}
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-fg/70">
                  <Bidi text={p.tagline} lang={lang} />
                </span>
              </TransitionLink>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Thumb({ thumb, sizes, eager = false }: { thumb: { src: string; phone: boolean }; sizes: string; eager?: boolean }) {
  return (
    <Image
      src={thumb.src}
      alt=""
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={`transition-transform duration-700 group-hover:scale-[1.04] ${thumb.phone ? "object-cover object-[50%_12%]" : "object-cover object-top"}`}
    />
  );
}
