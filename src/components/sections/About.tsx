import { bio } from "@/content/bio";
import { profile, skills } from "@/content/profile";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { shapeIndex } from "@/lib/scene-state";
import { bySlug, workHref } from "@/lib/site";
import { Bidi } from "@/components/ui/Bidi";
import { Arrow } from "@/components/ui/Frames";
import { TransitionLink } from "@/components/site/TransitionLink";

export function About({ lang }: { lang: Locale }) {
  return (
    <section id="about" data-shape={shapeIndex("monogram")} data-offset={0} data-dim={0.04} className="relative py-20 md:py-28">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p data-reveal className="eyebrow">
              {ui.about.eyebrow[lang]}
            </p>
            <h2 data-split className="mt-5 font-display text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.03em] rtl:leading-[1.3] rtl:tracking-normal">
              {ui.about.title[lang]}
            </h2>
            {profile.about.map((para) => (
              <p key={para.en} data-reveal className="mt-5 max-w-2xl text-lg leading-relaxed text-fg/75">
                <Bidi text={para[lang]} lang={lang} />
              </p>
            ))}
            <p data-reveal className="mt-7">
              <TransitionLink href={`/${lang}/about`} className="link-accent group text-sm">
                {bio.title[lang]} <Arrow />
              </TransitionLink>
            </p>
          </div>
          <dl className="grid content-end gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div data-reveal className="border-t border-white/10 pt-4">
              <dt className="eyebrow">{ui.about.education[lang]}</dt>
              <dd className="mt-3 font-medium">{profile.education.degree[lang]}</dd>
              <dd className="mt-1 text-sm text-muted">
                <Bidi text={`${profile.education.school[lang]} · ${profile.education.period[lang]}`} lang={lang} />
              </dd>
            </div>
            <div data-reveal className="border-t border-white/10 pt-4">
              <dt className="eyebrow">{ui.about.languages[lang]}</dt>
              {profile.languages.map((l) => (
                <dd key={l.en} className="mt-3 font-medium">
                  {l[lang]}
                </dd>
              ))}
            </div>
          </dl>
        </div>

        <h3 data-reveal className="mt-16 font-display text-2xl font-bold">
          {ui.about.skills[lang]}
        </h3>
        <ul className="mt-6 border-t border-white/10">
          {skills.map((g) => (
            <li key={g.title.en} data-reveal className="grid gap-x-8 gap-y-2 border-b border-white/10 py-5 md:grid-cols-[11rem_minmax(0,1fr)_minmax(0,20rem)]">
              <p className="font-semibold text-fg/90">{g.title[lang]}</p>
              <p dir="ltr" className="text-sm leading-relaxed text-fg/65 rtl:text-right">
                {g.items.join(" · ")}
              </p>
              <p className="text-sm leading-relaxed">
                <span className="text-muted">{ui.about.proof[lang]} </span>
                {g.proof.map((slug, i) => (
                  <span key={slug}>
                    {i > 0 && <span className="text-muted">{lang === "ar" ? "، " : ", "}</span>}
                    <TransitionLink href={workHref(lang, slug)} className="text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:text-fg">
                      <Bidi text={bySlug(slug).name[lang]} lang={lang} />
                    </TransitionLink>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
