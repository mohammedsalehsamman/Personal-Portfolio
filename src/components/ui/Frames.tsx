import Image from "next/image";
import type { Locale, Metric, ProjectImage } from "@/content/types";
import { imageSrc } from "@/lib/site";

export function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e15] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
      <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3" dir="ltr">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ms-3 truncate rounded-full bg-white/5 px-3 py-0.5 font-mono text-[11px] text-muted">{url}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">{children}</div>
    </div>
  );
}

/** `small`: several phones side by side, or one laid over a browser. On a phone screen each is about 100px wide. */
export function PhoneFrame({ children, small }: { children: React.ReactNode; small?: boolean }) {
  return (
    <div className={`relative aspect-[9/19.5] w-full max-w-[270px] overflow-hidden border-[#1a1e28] bg-black shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9)] ${small ? "rounded-[1rem] border-[3px] sm:rounded-[1.7rem] sm:border-[6px]" : "rounded-[2.4rem] border-[7px]"}`}>
      {children}
    </div>
  );
}

/** `wide`: the picture spans the whole page column (the first one of a work page) instead of half of it. */
export function FramedImage({ image, lang, url, priority, wide }: { image: ProjectImage; lang: Locale; url: string; priority?: boolean; wide?: boolean }) {
  const src = imageSrc(image, lang);
  const sizes = wide ? "(min-width: 1280px) 1216px, 100vw" : "(min-width: 1024px) 50vw, 100vw";
  const img = (
    <Image
      src={src}
      alt={image.alt[lang]}
      fill
      preload={priority}
      sizes={image.frame === "phone" ? "270px" : sizes}
      className="object-cover object-top"
    />
  );
  if (image.frame === "phone") return <PhoneFrame>{img}</PhoneFrame>;
  if (image.frame === "browser") return <BrowserFrame url={url}>{img}</BrowserFrame>;
  // "plain": charts, renders and app windows, shown at their own aspect ratio (tall chat screens capped in height)
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
      <Image
        src={src}
        alt={image.alt[lang]}
        width={1600}
        height={1000}
        preload={priority}
        sizes={sizes}
        className={`mx-auto block h-auto max-w-full object-contain ${wide ? "max-h-[780px] w-full" : "max-h-[640px] w-auto"}`}
      />
    </div>
  );
}

/** The numbers of a project. How each one was measured is on its work page. */
export function Metrics({ metrics, lang, className = "" }: { metrics: Metric[]; lang: Locale; className?: string }) {
  if (!metrics.length) return null;
  return (
    <dl className={`grid grid-cols-2 gap-x-8 gap-y-5 ${className}`}>
      {metrics.map((m) => (
        <div key={m.label.en} data-reveal className="flex flex-col-reverse justify-end gap-1 border-t border-white/10 pt-3">
          <dt className="text-sm leading-snug text-muted">{m.label[lang]}</dt>
          <dd data-count dir="ltr" className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl rtl:text-right">
            {m.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Chips({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} dir="ltr">
      {items.map((s) => (
        <li key={s} className="chip">
          {s}
        </li>
      ))}
    </ul>
  );
}

export function Arrow({ external = false }: { external?: boolean }) {
  return (
    <span aria-hidden className={`inline-block transition-transform duration-500 ${external ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5" : "rtl:-scale-x-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"}`}>
      {external ? "↗" : "→"}
    </span>
  );
}
