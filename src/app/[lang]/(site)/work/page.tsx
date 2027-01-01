import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import { isLocale } from "@/content/types";
import { ogImage } from "@/lib/site";
import { indexItems } from "@/lib/index-items";
import { workData } from "@/lib/structured-data";
import { WorkIndex } from "@/components/sections/WorkIndex";
import { JsonLd } from "@/components/site/JsonLd";
import { Motion } from "@/components/site/Motion";
import { SceneDirector } from "@/components/site/SceneDirector";

export async function generateMetadata({ params }: PageProps<"/[lang]/work">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: ui.index.pageTitle[lang],
    description: ui.index.description[lang],
    alternates: { canonical: `/${lang}/work`, languages: { en: "/en/work", ar: "/ar/work", "x-default": "/en/work" } },
    openGraph: {
      type: "website",
      locale: lang === "ar" ? "ar_SY" : "en_US",
      url: `/${lang}/work`,
      siteName: profile.shortName[lang],
      images: [ogImage("home", lang, profile.name)],
    },
  };
}

export default async function WorkPage({ params }: PageProps<"/[lang]/work">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <div className="container-x pt-32 pb-28 sm:pt-36">
      <JsonLd data={workData(lang)} />
      <SceneDirector shape={0} offset={0} dim={0.04} />
      <p className="eyebrow">{ui.index.eyebrow[lang]}</p>
      <h1 className="mt-4 mb-10 font-display text-[clamp(2.3rem,5vw,4.4rem)] leading-[1] font-bold tracking-[-0.035em] rtl:leading-[1.25] rtl:tracking-normal">{ui.index.pageTitle[lang]}</h1>
      <WorkIndex items={indexItems(lang)} lang={lang} variant="page" />
      <Motion />
    </div>
  );
}
