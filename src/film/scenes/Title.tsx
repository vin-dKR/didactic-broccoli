"use client";

import { useEffect, useRef } from "react";
import { engine, type Mark } from "../engine";
import { drawFrame, ease, fit, loadFrame, loadFrames, seq, span } from "../frames";
import { Scene } from "../Scene";

const WALK = seq("walk", 31);
const WORDS = "The guy on the left".split(" ");

/** He walks in from the far left. The title stands up on the horizon behind him. */
export function Title() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    loadFrames(WALK).forEach((i) => i.addEventListener("load", () => engine.refresh(), { once: true }));
  }, []);

  return (
    <Scene
      id="title"
      marks={[
        [0.01, "birds", 0.9],
        // one thud for every letter that stands up
        ...Array.from({ length: 15 }, (_, i): Mark => [0.15 + i * 0.0205, "thud", 0.42, 0.85 + (i % 5) * 0.05]),
        [0.5, "boom", 0.8],
      ]}
      build={(tl, q) => {
        tl.fromTo(q("[data-letter]"), { yPercent: 104 }, { yPercent: 0, duration: 0.12, ease: "power3.out", stagger: { amount: 0.3 } }, 0.14)
          .fromTo(q("[data-by]"), { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.04)
          .fromTo(q("[data-black]"), { opacity: 1 }, { opacity: 0, duration: 0.07 }, 0)
          .to(q("[data-black]"), { opacity: 1, duration: 0.04 }, 0.96);
      }}
      onProgress={(p) => {
        const c = canvas.current && fit(canvas.current);
        if (!c) return;
        // cy keeps his feet on the bottom edge whatever the window shape
        const f = span(p, 0.01, 0.8) * (WALK.length - 1);
        const n = Math.min(WALK.length - 2, Math.floor(f));
        const s = Math.max(c.w / 1280, c.h / 536);
        const shot = { cy: 1 - c.h / 2 / (536 * s) };
        drawFrame(c.ctx, loadFrame(WALK[n]), c.w, c.h, shot);
        drawFrame(c.ctx, loadFrame(WALK[n + 1]), c.w, c.h, { ...shot, alpha: ease(span(f - n, 0.3, 1)) });
      }}
    >
      <div className="frame">
        <canvas ref={canvas} className="absolute inset-0 size-full" role="img" aria-label="Pink evening sky. One man walks in from the far left edge of the frame." />
        <p data-by className="absolute top-[3vw] left-[3vw] text-[clamp(16px,1.7vw,30px)] font-medium text-white">Murmu Talkies presents</p>
        <h1 className="font-tall absolute left-[20.5vw] flex gap-[.19em] text-[13.7vw] leading-none text-[#0a0508] uppercase"
          style={{ bottom: 0 }}>
          {WORDS.map((w, i) => (
            <span key={i} className="flex overflow-hidden">
              {[...w].map((l, j) => (
                <span key={j} data-letter className="relative inline-block pb-[1vw] after:absolute after:bottom-0 after:left-[calc(50%-.15vw)] after:h-[calc(1vw+.06em)] after:w-[.3vw] after:bg-[#0a0508]">
                  {l}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <div data-black className="absolute inset-0 bg-black" />
      </div>
    </Scene>
  );
}
