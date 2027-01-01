import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bio } from "@/content/bio";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import { isLocale } from "@/content/types";
import { shapeIndex } from "@/lib/scene-state";
import { bySlug, cvFiles, ogImage, workHref } from "@/lib/site";
import { aboutData } from "@/lib/structured-data";
import { Bidi } from "@/components/ui/Bidi";
import { Arrow } from "@/components/ui/Frames";
import { JsonLd } from "@/components/site/JsonLd";
import { Motion } from "@/components/site/Motion";
import { SceneDirector } from "@/components/site/SceneDirector";
import { TransitionLink } from "@/components/site/TransitionLink";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: { absolute: `${bio.title[lang]} ${profile.role[lang]}` },
    description: bio.description[lang],
    alternates: { canonical: `/${lang}/about`, languages: { en: "/en/about", ar: "/ar/about", "x-default": "/en/about" } },
    openGraph: {
      type: "profile",
      locale: lang === "ar" ? "ar_SY" : "en_US",
      url: `/${lang}/about`,
      siteName: profile.shortName[lang],
      images: [ogImage("home", lang, profile.name)],
    },
  };
}

const row = "grid grid-cols-1 gap-x-16 gap-y-4 border-t border-white/10 py-10 md:grid-cols-[18rem_minmax(0,1fr)] md:py-12";
const question = "font-display text-xl leading-snug font-bold";
const answer = "max-w-2xl text-lg leading-relaxed text-fg/75";

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = (text: string) => <Bidi text={text} lang={lang} />;
  const other = lang === "ar" ? "en" : "ar";
  const facts = [
    { label: bio.facts.name[lang], value: profile.name[lang], also: profile.name[other] },
    { label: bio.facts.role[lang], value: profile.role[lang] },
    { label: bio.facts.place[lang], value: profile.location[lang] },
    { label: bio.facts.study[lang], value: `${profile.education.degree[lang]}${lang === "ar" ? "، " : ", "}${profile.education.school[lang]}` },
  ];

  return (
    <div className="container-x pt-32 pb-28 sm:pt-36">
      <JsonLd data={aboutData(lang)} />
      <SceneDirector shape={shapeIndex("monogram")} offset={0} dim={0.04} />

      <div className="grid grid-cols-1 gap-10 pb-16 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <p className="eyebrow">{bio.title[lang]}</p>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.2rem)] leading-[1] font-bold tracking-[-0.035em] rtl:leading-[1.25] rtl:tracking-normal">{profile.shortName[lang]}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-fg/85">{t(bio.lead[lang])}</p>
        </div>
        <dl className="grid content-end gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {facts.map(({ label, value, also }) => (
            <div key={label} className="border-t border-white/10 pt-3">
              <dt className="eyebrow">{label}</dt>
              <dd className="mt-2 font-medium">{t(value)}</dd>
              {also && (
                <dd lang={other} className={`mt-1 text-fg/70 ${other === "ar" ? "font-[family-name:var(--font-arabic)]" : ""}`}>
                  <bdi>{also}</bdi>
                </dd>
              )}
            </div>
          ))}
        </dl>
      </div>

      <section className={row}>
        <h2 className={question}>{bio.built.q[lang]}</h2>
        <div>
          <ul className="space-y-5">
            {bio.built.projects.map(bySlug).map((p) => (
              <li key={p.slug} className="max-w-2xl">
                <TransitionLink href={workHref(lang, p.slug)} className="font-display text-lg font-semibold text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:text-fg">
                  {t(p.name[lang])}
                </TransitionLink>
                <p className="mt-1 leading-relaxed text-fg/70">{t(p.tagline[lang])}</p>
              </li>
            ))}
          </ul>
          <TransitionLink href={`/${lang}/work`} className="link-accent group mt-8 inline-flex text-sm">
            {bio.built.all[lang]} <Arrow />
          </TransitionLink>
        </div>
      </section>

      {[...bio.answers, bio.accounts].map(({ q, a }) => (
        <section key={q.en} className={row}>
          <h2 className={question}>{t(q[lang])}</h2>
          <p className={answer}>{t(a[lang])}</p>
        </section>
      ))}

      <section className={row}>
        <h2 className={question}>{bio.contact.q[lang]}</h2>
        <div>
          <p className={answer}>{bio.contact.a[lang]}</p>
          <ul className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
            <li>
              <a href={`mailto:${profile.email}`} className="btn" dir="ltr">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={cvFiles.find((f) => f.lang === lang)?.file} download className="link-muted">
                {ui.cv.title[lang]}
              </a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noopener me" className="link-muted group">
                GitHub <Arrow external />
              </a>
            </li>
            <li>
              <a href={profile.links.instagram} target="_blank" rel="noopener me" className="link-muted group">
                Instagram <Arrow external />
              </a>
            </li>
          </ul>
        </div>
      </section>
      <Motion />
    </div>
  );
}
