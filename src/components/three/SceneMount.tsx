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
    let id = 0;
    const idle = () => {
      id = "requestIdleCallback" in window ? window.requestIdleCallback(() => setLoad(true), { timeout: 2500 }) : Number(setTimeout(() => setLoad(true), 600));
    };
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
    return () => {
      window.removeEventListener("load", idle);
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(id);
      clearTimeout(id);
    };
  }, []);

  if (!load) return null;
  return (
    <SceneBoundary>
      <Scene />
    </SceneBoundary>
  );
}
