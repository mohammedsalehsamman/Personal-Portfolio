import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { profile } from "@/content/profile";
import { services, servicesPage, type Service } from "@/content/services";
import { isLocale, type Locale } from "@/content/types";
import { shapeIndex } from "@/lib/scene-state";
import { bySlug, liveLabel, ogImage, workHref } from "@/lib/site";
import { servicesData } from "@/lib/structured-data";
import { Bidi } from "@/components/ui/Bidi";
import { BrowserFrame, PhoneFrame } from "@/components/ui/Frames";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { WhatsAppLink } from "@/components/ui/WhatsApp";
import { JsonLd } from "@/components/site/JsonLd";
import { Motion } from "@/components/site/Motion";
import { SceneDirector } from "@/components/site/SceneDirector";
import { TransitionLink } from "@/components/site/TransitionLink";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: servicesPage.title[lang],
    description: servicesPage.description[lang],
    alternates: { canonical: `/${lang}/services`, languages: { en: "/en/services", ar: "/ar/services", "x-default": "/en/services" } },
    openGraph: {
      type: "website",
      locale: lang === "ar" ? "ar_SY" : "en_US",
      url: `/${lang}/services`,
      siteName: profile.shortName[lang],
      images: [ogImage("services", lang, servicesPage.title)],
    },
  };
}

const h2 = "font-display text-[clamp(1.7rem,2.7vw,2.5rem)] leading-[1.1] font-bold tracking-[-0.025em] text-balance rtl:leading-[1.4] rtl:tracking-normal";

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = (text: string) => <Bidi text={text} lang={lang} />;
  const s = servicesPage;
  const primary = "btn bg-accent hover:bg-fg";

  return (
    <div className="container-x pt-32 pb-24 sm:pt-36">
      <JsonLd data={servicesData(lang)} />
      <SceneDirector shape={shapeIndex("monogram")} offset={0} dim={0.04} />

      <header className="grid grid-cols-1 gap-12 pb-16 md:pb-24 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-8">
          <p className="eyebrow">{s.eyebrow[lang]}</p>
          <h1 className="mt-4 max-w-[17ch] font-display text-[clamp(2.3rem,5vw,4.4rem)] text-balance leading-[1.02] font-bold tracking-[-0.035em] rtl:leading-[1.3] rtl:tracking-normal">{s.title[lang]}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg/80 sm:text-xl">{s.lead[lang]}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <WhatsAppLink text={s.message[lang]} className={primary}>
              {s.whatsapp[lang]}
            </WhatsAppLink>
            <a href={`mailto:${profile.email}`} className="link-muted">
              {s.email[lang]}
            </a>
          </div>
        </div>
        <nav aria-label={s.list[lang]} className="self-end lg:col-span-4">
          <ul className="border-t border-white/10">
            {services.map(({ id, short }) => (
              <li key={id} className="border-b border-white/10">
                <TransitionLink href={`/${lang}/services#${id}`} className="group flex items-center justify-between gap-4 py-3.5 text-fg/80 transition-colors hover:text-accent">
                  {short[lang]} <span aria-hidden>↓</span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {services.map((service) => (
        <section key={service.id} id={service.id} className="grid scroll-mt-20 grid-cols-1 items-center gap-x-14 gap-y-10 border-t border-white/10 py-14 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 data-split className={h2}>
              {service.title[lang]}
            </h2>
            <p data-reveal className="mt-5 max-w-xl text-lg leading-relaxed text-fg/75">
              {service.body[lang]}
            </p>
            <div data-reveal className="mt-7">
              <p className="text-sm text-muted">{s.seen[lang]}</p>
              <ul className="mt-2 space-y-2">
                {service.proof.map(({ slug, what }) => (
                  <li key={slug} className="leading-relaxed text-fg/70">
                    <TransitionLink href={workHref(lang, slug)} className="font-semibold text-fg underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent">
                      {t(bySlug(slug).name[lang])}
                    </TransitionLink>
                    {lang === "ar" ? "، " : ", "}
                    {t(what[lang])}
                  </li>
                ))}
              </ul>
            </div>
            <p data-reveal className="mt-7">
              <WhatsAppLink text={service.message[lang]} className="link-accent min-h-11 font-semibold">
                {s.ask[lang]}
              </WhatsAppLink>
            </p>
          </div>
          <div data-reveal className="min-w-0 lg:col-span-7">
            <Media service={service} lang={lang} />
          </div>
        </section>
      ))}

      <section className="border-t border-white/10 py-14 md:py-20">
        <h2 data-split className={h2}>
          {s.steps.title[lang]}
        </h2>
        <ol className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {s.steps.items.map(({ t: title, d }, i) => (
            <li key={title.en} data-reveal data-delay={i * 0.07} className="border-t-2 border-accent/60 pt-4">
              <p className="font-display text-sm font-bold text-accent" aria-hidden>
                {i + 1}
              </p>
              <h3 className="mt-2 text-lg font-bold">{title[lang]}</h3>
              <p className="mt-2 leading-relaxed text-fg/70">{d[lang]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid grid-cols-1 gap-x-14 gap-y-8 border-t border-white/10 py-14 md:py-20 lg:grid-cols-12">
        <h2 data-split className={`${h2} lg:col-span-4`}>
          {s.questions.title[lang]}
        </h2>
        <dl className="space-y-9 lg:col-span-8">
          {s.questions.items.map(({ q, a }) => (
            <div key={q.en} data-reveal>
              <dt className="text-xl font-bold">{q[lang]}</dt>
              <dd className="mt-2 max-w-2xl text-lg leading-relaxed text-fg/75">{a[lang]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-white/10 pt-16 md:pt-24">
        <h2 data-split className="max-w-[18ch] font-display text-[clamp(2.1rem,4.6vw,4rem)] leading-[1.02] font-bold tracking-[-0.035em] rtl:leading-[1.3] rtl:tracking-normal">
          {s.close.title[lang]}
        </h2>
        <div data-reveal className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
          <WhatsAppLink text={s.message[lang]} className={primary}>
            {s.whatsapp[lang]}
          </WhatsAppLink>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="link-muted">
            <bdi dir="ltr">{profile.phone}</bdi>
          </a>
          <a href={`mailto:${profile.email}`} className="link-muted">
            <bdi dir="ltr">{profile.email}</bdi>
          </a>
        </div>
      </section>
      <Motion />
    </div>
  );
}

/** Real screens of the first project named beside it. Their descriptions come from projects.ts. */
function Media({ service, lang }: { service: Service; lang: Locale }) {
  const project = bySlug(service.proof[0].slug);
  const shots = service.media.images.map((file) => {
    const image = project.images?.find((i) => i.src.endsWith(`/${file}`));
    if (!image) throw new Error(`${project.slug} has no picture ${file}`);
    return image;
  });

  switch (service.media.kind) {
    case "site":
      return (
        // the phone stands on the left in both languages: the heading in the picture is on the right
        <div className="relative pb-14 pl-10 sm:pl-16">
          <BrowserFrame url={liveLabel(project)}>
            <Image src={shots[0].src} alt={shots[0].alt[lang]} fill sizes="(min-width: 1024px) 640px, 92vw" className="object-cover object-top" />
          </BrowserFrame>
          <div className="absolute bottom-0 left-0 w-[27%] max-w-44">
            <PhoneFrame small>
              <Image src={shots[1].src} alt={shots[1].alt[lang]} fill sizes="176px" className="object-cover object-top" />
            </PhoneFrame>
          </div>
        </div>
      );
    case "phones":
      return (
        <div className="grid grid-cols-3 gap-2.5 sm:gap-5">
          {shots.map((shot, i) => (
            <div key={shot.src} className={i === 1 ? "" : "pt-6 sm:pt-12"}>
              <PhoneFrame small>
                <Image src={shot.src} alt={shot.alt[lang]} fill sizes="(min-width: 1024px) 220px, 31vw" className="object-cover object-top" />
              </PhoneFrame>
            </div>
          ))}
        </div>
      );
    case "film":
      return (
        project.video && (
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black" style={{ aspectRatio: project.video.ratio }}>
            <LoopVideo video={project.video} lang={lang} />
          </div>
        )
      );
    case "chat":
      return (
        <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
          {shots.map((shot, i) => (
            <div key={shot.src} className={i ? "pt-6 sm:pt-12" : ""}>
              {/* the last message only: 420x560 out of the 795x1055 window, from 255 down */}
              <div className="relative aspect-3/4 overflow-hidden rounded-2xl border border-white/10">
                <Image src={shot.src} alt={shot.alt[lang]} width={795} height={1055} sizes="(min-width: 1024px) 640px, 88vw" className="absolute top-[-45.5%] left-0 h-auto w-[189.3%] max-w-none" />
              </div>
            </div>
          ))}
        </div>
      );
  }
}
