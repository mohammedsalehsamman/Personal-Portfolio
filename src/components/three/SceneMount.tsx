"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

/** If WebGL is unavailable the site still works — the scene simply isn't drawn. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** The particles are a backdrop: they load after the page is readable, and not at all when the visitor saves data. */
export function SceneMount() {
  const [load, setLoad] = useState(false);
  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData) return;
    // Phones draw the particles very faintly, and their processors need the first seconds for the page itself.
    const wait = window.matchMedia("(pointer: coarse)").matches ? 4000 : 0;
    let timer: ReturnType<typeof setTimeout>;
    let id = 0;
    const settle = () => {
      timer = setTimeout(() => {
        if ("requestIdleCallback" in window) id = window.requestIdleCallback(() => setLoad(true), { timeout: 2500 });
        else setLoad(true);
      }, wait);
    };
    if (document.readyState === "complete") settle();
    else window.addEventListener("load", settle, { once: true });
    return () => {
      window.removeEventListener("load", settle);
      clearTimeout(timer);
      if (id) window.cancelIdleCallback(id);
    };
  }, []);

  if (!load) return null;
  return (
    <SceneBoundary>
      <Scene />
    </SceneBoundary>
  );
}
