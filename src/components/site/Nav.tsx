"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { gsap } from "@/lib/gsap";
import { Logo } from "@/components/ui/Logo";
import { TransitionLink } from "./TransitionLink";

export function Nav({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const bar = useRef<HTMLElement>(null);
  const other: Locale = lang === "en" ? "ar" : "en";
  const switchHref = pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${other}`);

  // Hide while scrolling down, reveal when scrolling up.
  useEffect(() => {
    let last = window.scrollY;
    let hidden = false;
    const onScroll = () => {
      const y = window.scrollY;
      const hide = y > last && y > 160;
      if (hide !== hidden && bar.current) {
        hidden = hide;
        gsap.to(bar.current, { yPercent: hide ? -110 : 0, duration: 0.5, ease: "power3.out" });
      }
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const link = "relative py-1 text-[13px] min-[390px]:text-sm text-fg/70 transition-colors hover:text-fg after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left rtl:after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-500 hover:after:scale-x-100";

  return (
    <header ref={bar} className="pointer-events-none fixed inset-x-0 top-0 z-50 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-28 before:bg-gradient-to-b before:from-bg before:via-bg/80 before:to-transparent *:pointer-events-auto">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-5 py-4 sm:px-8" aria-label="Primary">
        <TransitionLink href={`/${lang}`} className="-m-2 p-2" aria-label={profile.shortName[lang]} data-magnetic>
          <Logo className="h-6 w-auto" />
        </TransitionLink>
        <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-bg/40 px-3 py-2 backdrop-blur-md min-[390px]:gap-5 min-[390px]:px-5 sm:gap-7">
          <TransitionLink href={`/${lang}/work`} className={link} aria-current={pathname === `/${lang}/work` ? "page" : undefined}>
            {ui.nav.work[lang]}
          </TransitionLink>
          <TransitionLink href={`/${lang}/services`} className={link} aria-current={pathname === `/${lang}/services` ? "page" : undefined}>
            {ui.nav.services[lang]}
          </TransitionLink>
          <TransitionLink href={`/${lang}/about`} className={`${link} hidden sm:block`} aria-current={pathname === `/${lang}/about` ? "page" : undefined}>
            {ui.nav.about[lang]}
          </TransitionLink>
          <TransitionLink href={`/${lang}#contact`} className={link}>
            {ui.nav.contact[lang]}
          </TransitionLink>
          <span className="h-4 w-px bg-white/15" aria-hidden />
          {/* Plain anchor: a language switch is a full document change (lang/dir, fonts). */}
          <a href={switchHref} hrefLang={other} lang={other} className={`${link} font-medium text-accent`}>
            {ui.nav.switchTo[lang]}
          </a>
        </div>
      </nav>
    </header>
  );
}
