import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies } from "@/content/case-studies";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { isLocale } from "@/content/types";
import { caseOrder, chapterKind, hasWorkPage, liveLabel, localHref, ogImage, shapeFor, SUITE, suiteApps, workHref, workPageSlugs } from "@/lib/site";
import { projectData } from "@/lib/structured-data";
import { Bidi } from "@/components/ui/Bidi";
import { Arrow, Chips, FramedImage } from "@/components/ui/Frames";
import { Gallery } from "@/components/ui/Gallery";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { JsonLd } from "@/components/site/JsonLd";
import { Motion } from "@/components/site/Motion";
import { SceneDirector } from "@/components/site/SceneDirector";
import { TransitionLink } from "@/components/site/TransitionLink";

export const instant = false;

export function generateStaticParams() {
  return workPageSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!isLocale(lang) || !p) return {};
  return {
    title: p.name[lang],
    description: p.tagline[lang],
    alternates: { canonical: `/${lang}/work/${slug}`, languages: { en: `/en/work/${slug}`, ar: `/ar/work/${slug}`, "x-default": `/en/work/${slug}` } },
    openGraph: {
      type: "article",
      locale: lang === "ar" ? "ar_SY" : "en_US",
      url: `/${lang}/work/${slug}`,
      siteName: profile.shortName[lang],
      images: [ogImage(slug, lang, p.name)],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  // a written case study is optional: projects with only screenshots get the header, highlights and gallery
  const cs = caseStudies[slug];
  if (!isLocale(lang) || !p || !hasWorkPage(slug)) notFound();
  const highlights = p.bullets.map((b) => b.text[lang]);

  const nextSlug = caseOrder[(caseOrder.indexOf(slug) + 1) % caseOrder.length];
  const next = projects.find((x) => x.slug === nextSlug)!;
  const host = liveLabel(p);
  const measured = p.metrics.filter((m) => m.note);
  const t = (text: string) => <Bidi text={text} lang={lang} />;
  const inSuite = slug === SUITE || suiteApps.some((a) => a.slug === slug);

  return (
    <article>
      <JsonLd data={projectData(p, lang)} />
      <SceneDirector shape={shapeFor(p)} offset={1} dim={0.08} />

      <header className="container-x pt-28 pb-14 sm:pt-36">
        <TransitionLink href={`/${lang}/work`} className="link-muted group text-sm">
          <span className="inline-block rotate-180 rtl:rotate-0">→</span> {ui.work.back[lang]}
        </TransitionLink>
        <p className="eyebrow mt-8">
          {ui.chapter[chapterKind(p)][lang]} · {p.period}
        </p>
        <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.92] font-bold tracking-[-0.045em] rtl:leading-[1.2] rtl:tracking-normal">
          {t(p.name[lang])}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg/80 sm:text-xl">{t(p.tagline[lang])}</p>
        {p.role && <p className="mt-3 text-sm text-muted">{p.role[lang]}</p>}
        {(p.links?.length || p.live || p.privateSource) && (
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {p.live && (
              <a href={localHref({ href: p.live }, lang)} target="_blank" rel="noopener" className="btn group" data-magnetic>
                <bdi dir="ltr">{host.split("/")[0]}</bdi> <Arrow external />
              </a>
            )}
            {p.links?.map((l) => (
              <a key={l.href} href={localHref(l, lang)} target="_blank" rel="noopener" className="btn-ghost group" data-magnetic>
                {l.label[lang]} <Arrow external />
              </a>
            ))}
            {p.privateSource && (
              <span className="inline-flex items-center gap-2 px-2 text-sm text-muted">
                <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="7" width="10" height="6.5" rx="1.5" />
                  <path d="M5 7V5a3 3 0 0 1 6 0v2" />
                </svg>
                {ui.work.privateSource[lang]}
              </span>
            )}
          </div>
        )}
        {p.notice && <p className="mt-7 max-w-2xl border-s-2 border-accent-2/60 ps-4 text-sm leading-relaxed text-fg/65">{t(p.notice[lang])}</p>}
      </header>

      {/* The real thing comes first: its film if there is one, else its main screens. */}
      {p.video && (
        <section className="container-x pb-16">
          <div style={{ aspectRatio: p.video.ratio }} className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
            <LoopVideo video={p.video} lang={lang} eager />
          </div>
        </section>
      )}
      {!p.video && p.images && p.images.length > 0 && (
        <section className="container-x pb-16">
          {p.images[0].frame === "phone" ? (
            <div className="flex items-start justify-center gap-[4%]">
              {p.images
                .filter((i) => i.frame === "phone")
                .slice(0, 3)
                .map((img, i) => (
                  <div key={img.src} className={`w-[30%] max-w-[250px] ${i === 1 ? "" : "mt-[6%]"}`}>
                    <FramedImage image={img} lang={lang} url={host} priority={i === 1} />
                  </div>
                ))}
            </div>
          ) : (
            <FramedImage image={p.images[0]} lang={lang} url={host} priority wide />
          )}
        </section>
      )}

      {p.metrics.length > 0 && (
        <section className="container-x">
          <dl className={`grid grid-cols-2 border-y border-white/10 ${p.metrics.length === 3 ? "md:grid-cols-3" : p.metrics.length === 2 ? "" : "md:grid-cols-4"}`}>
            {p.metrics.map((m) => (
              <div key={m.label.en} data-reveal className="flex flex-col-reverse gap-2 border-white/10 justify-end px-3 py-7 odd:border-e md:border-e md:px-6 md:last:border-e-0">
                <dt className="text-sm text-muted">{m.label[lang]}</dt>
                <dd data-count dir="ltr" className={`font-display font-bold tracking-tight rtl:text-right ${p.metrics.some((x) => x.value.length > 8) ? "text-2xl sm:text-4xl" : "text-3xl sm:text-5xl"}`}>
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
          {measured.length > 0 && (
            <details className="group/note mt-5 max-w-3xl text-sm text-fg/65" open>
              <summary className="cursor-pointer text-muted transition-colors hover:text-fg">{ui.work.measured[lang]}</summary>
              <ul className="mt-3 space-y-2 leading-relaxed">
                {measured.map((m) => (
                  <li key={m.label.en}>
                    <span dir="ltr" className="font-semibold text-fg/90">
                      {m.value}
                    </span>{" "}
                    {t(m.note![lang])}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>
      )}

      {cs && (
      <>
      <section className="container-x grid gap-6 py-20 md:grid-cols-[14rem_1fr] md:gap-16">
        <p data-reveal className="eyebrow md:sticky md:top-32 md:self-start">
          {ui.work.problem[lang]}
        </p>
        <p data-split className="max-w-3xl font-display text-[clamp(1.35rem,2.4vw,1.95rem)] leading-snug font-medium text-fg/90 rtl:leading-relaxed">
          {t(cs.problem[lang])}
        </p>
      </section>

      <section className="container-x grid gap-8 py-12 md:grid-cols-[14rem_1fr] md:gap-16">
        <p data-reveal className="eyebrow md:sticky md:top-32 md:self-start">
          {ui.work.architecture[lang]}
        </p>
        <ol className="relative max-w-3xl">
          <span aria-hidden data-draw className="absolute start-[1.15rem] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-transparent" />
          {cs.flow.map((step, i) => (
            <li key={step.label.en} data-reveal className="relative grid grid-cols-[2.3rem_1fr] gap-5 pb-10 last:pb-0">
              <span className="relative z-10 grid size-[2.3rem] place-items-center rounded-full border border-accent/40 bg-bg font-mono text-xs text-accent" dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-1">
                <h3 className="font-display text-xl font-semibold sm:text-2xl">{t(step.label[lang])}</h3>
                <p className="mt-1 text-fg/65">{t(step.detail[lang])}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x py-20">
        <p data-reveal className="eyebrow">
          {ui.work.decisions[lang]}
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {cs.decisions.map((d, i) => (
            <div key={d.title.en} data-reveal data-delay={i * 0.1} data-tilt className="tilt-card glass rounded-3xl p-7">
              <span className="font-mono text-xs text-accent" dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold">{t(d.title[lang])}</h3>
              <p className="mt-3 leading-relaxed text-fg/70">{t(d.body[lang])}</p>
            </div>
          ))}
        </div>
      </section>
      </>
      )}

      {!cs && highlights.length > 0 && (
        <section className="container-x grid gap-6 py-20 md:grid-cols-[14rem_1fr] md:gap-16">
          <p data-reveal className="eyebrow md:sticky md:top-32 md:self-start">
            {ui.work.highlights[lang]}
          </p>
          <ul className="max-w-3xl space-y-6">
            {highlights.map((h) => (
              <li key={h} data-reveal className="border-s-2 border-accent/50 ps-5 text-lg leading-relaxed text-fg/80">
                {t(h)}
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.images && p.images.length > 0 && (
        <section className="container-x py-12">
          <p data-reveal className="eyebrow">
            {ui.work.gallery[lang]}
          </p>
          <Gallery images={p.images} lang={lang} url={host} />
        </section>
      )}

      <section className="container-x py-20">
        <p data-reveal className="eyebrow">
          {ui.work.stack[lang]}
        </p>
        <div data-reveal>
          <Chips items={p.stack} className="mt-6" />
        </div>
      </section>

      {inSuite && (
        <section className="container-x py-10">
          <p data-reveal className="eyebrow">
            {ui.work.related[lang]}
          </p>
          <ul data-reveal className="mt-5 flex flex-wrap gap-2">
            {suiteApps
              .filter((a) => a.slug !== slug)
              .map((a) => (
                <li key={a.slug}>
                  <TransitionLink href={workHref(lang, a.slug)} className="filter">
                    <bdi dir="ltr">{a.name.en}</bdi>
                  </TransitionLink>
                </li>
              ))}
          </ul>
        </section>
      )}

      <section className="container-x pt-10 pb-24">
        <TransitionLink href={workHref(lang, next.slug)} className="group block border-t border-white/10 pt-10" data-cursor-label={lang === "ar" ? "التالي" : "Next"}>
          <span className="eyebrow">{ui.work.next[lang]}</span>
          <span className="mt-4 flex items-center justify-between gap-6">
            <span className="font-display text-[clamp(2rem,5vw,4.2rem)] leading-none font-bold tracking-[-0.04em] transition-colors duration-500 group-hover:text-accent rtl:leading-[1.3] rtl:tracking-normal">
              {t(next.name[lang])}
            </span>
            <span className="text-5xl">
              <Arrow />
            </span>
          </span>
        </TransitionLink>
      </section>
      <Motion />
    </article>
  );
}
