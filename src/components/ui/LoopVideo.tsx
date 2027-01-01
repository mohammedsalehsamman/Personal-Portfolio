"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { ui } from "@/content/ui";
import type { Locale, ProjectVideo } from "@/content/types";

/**
 * A short silent film. Its poster loads when it comes near the screen (`eager`: with the page), the film itself
 * loads and plays only while it is on screen, stops when the page is hidden,
 * and with reduced motion it waits for the visitor to press play.
 */
export function LoopVideo({ video, lang, className = "", fit = "cover", button = true, eager = false }: { video: ProjectVideo; lang: Locale; className?: string; fit?: "cover" | "contain"; button?: boolean; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [near, setNear] = useState(eager);
  if (eager) preload(video.poster, { as: "image", fetchPriority: "high" });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stopped.current) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    const ahead = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        ahead.disconnect();
      },
      { rootMargin: "900px 0px" },
    );
    ahead.observe(el);
    return () => {
      io.disconnect();
      ahead.disconnect();
      el.pause();
    };
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    stopped.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <>
      <video
        ref={ref}
        src={video.src}
        poster={near ? video.poster : undefined}
        aria-label={video.alt[lang]}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 size-full ${fit === "cover" ? "object-cover" : "object-contain"} ${className}`}
      />
      {button && (
        <button type="button" onClick={toggle} className="media-toggle" aria-label={`${(playing ? ui.hero.pause : ui.hero.play)[lang]}: ${video.alt[lang]}`}>
          <PlayPause playing={playing} />
        </button>
      )}
    </>
  );
}

export function PlayPause({ playing }: { playing: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden fill="currentColor">
      {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 3v10l8-5z" />}
    </svg>
  );
}
