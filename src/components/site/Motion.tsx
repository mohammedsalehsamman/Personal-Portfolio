"use client";

import { usePathname } from "next/navigation";
import { gsap, prefersReducedMotion, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

const parseCount = (raw: string) => {
  const m = raw.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
  if (!m) return null;
  const [, prefix, num, suffix] = m;
  const decimals = num.includes(".") ? num.split(".")[1].length : 0;
  return { prefix, suffix, value: Number(num.replace(/,/g, "")), decimals, commas: num.includes(",") };
};

/** What each number said before it was set to zero. Next.js keeps a visited page in the document, so when
 *  the visitor comes back the element still shows the zero and only this map knows the real number. */
const numbers = new WeakMap<HTMLElement, string>();

/**
 * Declarative scroll animations. Markup opts in with data attributes, so server
 * components stay server components and content is fully visible without JS:
 *  data-split         heading revealed line by line (as one block in Arabic)
 *  data-reveal        fade/slide in (optional data-delay)
 *  data-count         number counts up from zero
 *  data-magnetic      element leans toward the pointer
 *  data-tilt          card tilts in 3D under the pointer
 *
 * What is already on screen when the page opens is left alone: text that was readable never disappears again.
 */
export function Motion() {
  const pathname = usePathname();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const rtl = document.documentElement.dir === "rtl";
      const cleanups: (() => void)[] = [];
      // Next.js keeps earlier pages hidden in the document: only the visible one is animated.
      const visible = (selector: string) => gsap.utils.toArray<HTMLElement>(selector).filter((el) => el.getClientRects().length > 0);
      const below = (selector: string) => visible(selector).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);

      below("[data-split]").forEach((el) => {
        // Splitting puts every word in its own box, and right-to-left boxes swap the words of a Latin name.
        if (rtl) {
          gsap.from(el, { y: 36, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
          return;
        }
        SplitText.create(el, {
          type: "words,lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.09,
              scrollTrigger: { trigger: el, start: "top 86%", once: true },
            }),
        });
      });

      below("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      visible("[data-count]").forEach((el) => {
        const said = numbers.get(el);
        if (said !== undefined) el.textContent = said;
      });
      below("[data-count]").forEach((el) => {
        const text = el.textContent?.trim() ?? "";
        const parsed = parseCount(text);
        if (!parsed) return;
        numbers.set(el, text);
        const fmt = (v: number) => {
          const n = parsed.commas
            ? v.toLocaleString("en-US", { minimumFractionDigits: parsed.decimals, maximumFractionDigits: parsed.decimals })
            : v.toFixed(parsed.decimals);
          return parsed.prefix + n + parsed.suffix;
        };
        const state = { v: 0 };
        el.textContent = fmt(0);
        gsap.to(state, {
          v: parsed.value,
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = fmt(state.v);
          },
          onComplete: () => {
            el.textContent = text;
          },
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      visible("[data-draw]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 75%", end: "bottom 55%", scrub: 0.6 } },
        );
      });

      if (window.matchMedia("(pointer: fine)").matches) {
        visible("[data-magnetic]").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
          };
          const leave = () => {
            xTo(0);
            yTo(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });

        visible("[data-tilt]").forEach((el) => {
          gsap.set(el, { transformPerspective: 900 });
          const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3" });
          const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            rx(-py * 8);
            ry(px * 10);
            el.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
            el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
          };
          const leave = () => {
            rx(0);
            ry(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });
      }

      ScrollTrigger.refresh();
      return () => cleanups.forEach((c) => c());
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
