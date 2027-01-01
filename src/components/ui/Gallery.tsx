"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ui } from "@/content/ui";
import type { Locale, ProjectImage } from "@/content/types";
import { imageSrc } from "@/lib/site";
import { FramedImage } from "@/components/ui/Frames";

/** The "Screens" grid of a work page. Each shot opens full size in a native <dialog>
 *  (focus trap and Esc for free); arrow keys move through the shots in reading order. */
export function Gallery({ images, lang, url }: { images: ProjectImage[]; lang: Locale; url: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const rtl = lang === "ar";

  const open = (i: number, el: HTMLButtonElement) => {
    opener.current = el;
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => {
      setIndex(null);
      opener.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
    };
    el.addEventListener("close", onClose);
    el.addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("close", onClose);
      el.removeEventListener("keydown", onKey);
    };
  }, [rtl, step]);

  const current = index === null ? null : images[index];

  return (
    <>
      <div className="mt-10 flex flex-wrap items-end justify-center gap-8 md:justify-start">
        {images.map((img, i) => (
          <div key={img.src} data-reveal data-delay={i * 0.12} className={img.frame === "phone" ? "w-[min(270px,80vw)]" : "w-full md:w-[calc(50%-1rem)]"}>
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="block w-full cursor-zoom-in rounded-2xl text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              aria-label={`${ui.work.open[lang]}: ${img.alt[lang]}`}
              data-cursor-label={rtl ? "تكبير" : "Zoom"}
            >
              <FramedImage image={img} lang={lang} url={url} />
            </button>
            <p className="mt-3 text-sm text-muted">{img.alt[lang]}</p>
          </div>
        ))}
      </div>

      <dialog
        ref={dialog}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={current?.alt[lang]}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-fg backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        {current && (
          <figure className="flex max-h-[100dvh] w-[100vw] flex-col items-center justify-center gap-4 p-4 sm:p-10" onClick={(e) => e.target === e.currentTarget && close()}>
            {/* eslint-disable-next-line @next/next/no-img-element -- full-size view of an already optimised webp */}
            <img src={imageSrc(current, lang)} alt={current.alt[lang]} className="max-h-[80dvh] w-auto max-w-full rounded-xl object-contain shadow-2xl" />
            <figcaption className="flex w-full max-w-3xl items-center justify-between gap-4 text-sm">
              <span className="text-fg/80">{current.alt[lang]}</span>
              <span className="flex shrink-0 items-center gap-2">
                {images.length > 1 && (
                  <>
                    <button type="button" onClick={() => step(-1)} className="btn-ghost px-3 py-1.5" aria-label={ui.work.prev[lang]}>
                      {rtl ? "→" : "←"}
                    </button>
                    <span className="font-mono text-xs text-muted" dir="ltr">
                      {(index ?? 0) + 1}/{images.length}
                    </span>
                    <button type="button" onClick={() => step(1)} className="btn-ghost px-3 py-1.5" aria-label={ui.work.nextShot[lang]}>
                      {rtl ? "←" : "→"}
                    </button>
                  </>
                )}
                <button type="button" onClick={close} className="btn-ghost px-3 py-1.5" autoFocus>
                  {ui.work.close[lang]}
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
