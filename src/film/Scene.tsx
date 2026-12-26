"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, type ReactNode } from "react";
import { engine, type Mark } from "./engine";

gsap.registerPlugin(useGSAP);
// some takes have no buttons or cards, and that is fine
gsap.config({ nullTargetWarn: false });

export type Build = (tl: gsap.core.Timeline, q: gsap.utils.SelectorFunc, root: HTMLElement) => void;

/** A scene on the fixed screen. Timeline positions run from 0 to 1. */
export function Scene({
  id,
  build,
  onProgress,
  marks,
  className = "",
  children,
}: {
  id: string;
  build?: Build;
  onProgress?: (p: number, live: boolean, bar: number) => void;
  /** sounds, each at its moment */
  marks?: Mark[];
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
      build?.(tl, gsap.utils.selector(el), el);
      return engine.register(id, { el, tl, onProgress, marks });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} data-scene={id} className={`absolute inset-0 overflow-hidden ${className}`} style={{ visibility: "hidden" }}>
      {children}
    </section>
  );
}
