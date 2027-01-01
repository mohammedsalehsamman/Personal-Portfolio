import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import { isLocale } from "@/content/types";
import { flagship, ogImage, SUITE } from "@/lib/site";
import { indexItems } from "@/lib/index-items";
import { homeData } from "@/lib/structured-data";
import { About } from "@/components/sections/About";
import { CinemaStrip } from "@/components/sections/CinemaStrip";
import { ClientSites } from "@/components/sections/ClientSites";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { MoreWork } from "@/components/sections/MoreWork";
import { ProjectChapter } from "@/components/sections/ProjectChapter";
import { SuiteGrid } from "@/components/sections/SuiteGrid";
import { WorkIndex } from "@/components/sections/WorkIndex";
import { JsonLd } from "@/components/site/JsonLd";
import { Motion } from "@/components/site/Motion";
import { TransitionLink } from "@/components/site/TransitionLink";
import { Arrow } from "@/components/ui/Frames";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    alternates: { canonical: `/${lang}`, languages: { en: "/en", ar: "/ar", "x-default": "/en" } },
    openGraph: {
      type: "profile",
      locale: lang === "ar" ? "ar_SY" : "en_US",
      url: `/${lang}`,
      siteName: profile.shortName[lang],
      images: [ogImage("home", lang, profile.name)],
    },
  };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <>
      <JsonLd data={homeData(lang)} />
      <Hero lang={lang} />

      <section id="work" data-shape={0} data-offset={0} data-dim={0.03} className="relative pt-10 pb-20 md:pb-24">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <p className="eyebrow">{ui.index.eyebrow[lang]}</p>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] font-bold tracking-[-0.03em] rtl:leading-[1.3] rtl:tracking-normal">{ui.index.title[lang]}</h2>
            </div>
            <TransitionLink href={`/${lang}/work`} className="link-accent group text-sm">
              {ui.index.full[lang]} <Arrow />
            </TransitionLink>
          </div>
          <WorkIndex items={indexItems(lang)} lang={lang} />
        </div>
      </section>

      {flagship.map((p, i) => (p.slug === SUITE ? <SuiteGrid key={p.slug} index={i} lang={lang} /> : <ProjectChapter key={p.slug} project={p} index={i} lang={lang} />))}
      <CinemaStrip lang={lang} />
      <ClientSites lang={lang} />
      <MoreWork lang={lang} />
      <About lang={lang} />
      <Contact lang={lang} />
      {/* Last child: its effects run only after this page's content has hydrated. */}
      <Motion />
    </>
  );
}
