"use client";

import { useRef, useState } from "react";
import { ease, lerp, span } from "../frames";
import { Scene } from "../Scene";
import { PauseNote } from "../PauseNote";
import { VideoCard } from "../VideoCard";

/** The 2018 team photo in the dark. The cursor is the torch, and without one it finds him by itself. */
export function FindMe() {
  const box = useRef<HTMLDivElement>(null);
  const dark = useRef<HTMLDivElement>(null);
  const mouse = useRef(0);
  const [found, setFound] = useState(false);
  const seen = useRef(false);

  const light = (x: number, y: number) => {
    dark.current?.style.setProperty("--x", `${x.toFixed(2)}%`);
    dark.current?.style.setProperty("--y", `${y.toFixed(2)}%`);
  };
  const reveal = (on: boolean) => {
    if (seen.current === on) return;
    seen.current = on;
    setFound(on);
  };

  return (
    <Scene
      id="find"
      marks={[[0.01, "torch", 0.9], [0.205, "torch", 0.8], [0.225, "pop", 1], [0.385, "shutter", 0.8], [0.8, "whoosh", 0.6], [0.815, "shutter", 1], [0.9, "tada", 0.8]]}
      build={(tl, q) => {
        tl.to(q("[data-photo]"), { scale: 1.2, duration: 0.58, transformOrigin: "9% 62%" }, 0.21)
          .fromTo(q("[data-stamp]"), { opacity: 0 }, { opacity: 1, duration: 0.02 }, 0.385)
          .fromTo(q("[data-sir]"), { autoAlpha: 0, x: 60 }, { autoAlpha: 1, x: 0, duration: 0.025, ease: "power2.out" }, 0.42)
          .set(q("[data-sir]"), { autoAlpha: 0 }, 0.8)
          // the oldest format on YouTube
          .set(q("[data-glow]"), { autoAlpha: 1 }, 0.805)
          .fromTo(q("[data-before]"), { xPercent: -100 }, { xPercent: 0, duration: 0.03, ease: "power3.out" }, 0.805)
          .fromTo(q("[data-after]"), { xPercent: 100 }, { xPercent: 0, duration: 0.03, ease: "power3.out" }, 0.86)
          .fromTo(q("[data-after] img"), { scale: 1.18 }, { scale: 1.02, duration: 0.14, ease: "power1.out" }, 0.86);
      }}
      onProgress={(p) => {
        // the torch sweeps from right to left; a hand on the mouse takes it over for a moment
        const k = ease(span(p, 0, 0.19));
        if (performance.now() - mouse.current > 1500) light(lerp(86, 9.5, k), lerp(40, 58, k) + Math.sin(p * 60) * 3 * (1 - k));
        reveal(p > 0.2);
      }}
    >
      <div className="frame">
        <div
          ref={box}
          data-photo
          className="absolute inset-x-0 aspect-video will-change-transform"
          style={{ top: "calc((56.25vw - var(--fh)) * -0.36)" }}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse" || !box.current) return;
            const r = box.current.getBoundingClientRect();
            mouse.current = performance.now();
            light(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/film/stills/team.webp" alt="Our Team, 2018. Eight people in front of a smart board. Vinod, 14, is on the far left in a Cotton Candy T-shirt." className="size-full object-cover" />
          <div
            ref={dark}
            aria-hidden
            className={`absolute inset-0 transition-opacity duration-500 [--x:86%] [--y:40%] ${found ? "opacity-0" : "opacity-100"}`}
            style={{ background: "radial-gradient(circle at var(--x) var(--y), transparent 0, rgb(4 2 6 / .35) 5.5vw, rgb(4 2 6 / .985) 10.5vw)" }}
          />
          <div aria-hidden className={`absolute inset-0 bg-[linear-gradient(90deg,transparent_14%,rgb(8_4_12/.74)_19.5%)] transition-opacity duration-700 ${found ? "opacity-100" : "opacity-0"}`} />
          {/* the label from Rajeev's own thumbnails */}
          <div aria-hidden className={`absolute inset-0 transition-[opacity,scale] duration-300 ${found ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}>
            <span className="thumb-word absolute top-[25.5%] left-[17.6%] text-[5.2vw]">me</span>
            <svg viewBox="0 0 160 90" className="absolute inset-0 size-full" fill="none">
              <g stroke="#000" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M27.2 28.6C23.4 26.4 19.4 28.6 17.6 34.4" />
                <path d="M15.4 31.6L17.2 35.6L20.6 32.8" />
              </g>
              <g stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M27.2 28.6C23.4 26.4 19.4 28.6 17.6 34.4" />
                <path d="M15.4 31.6L17.2 35.6L20.6 32.8" />
              </g>
            </svg>
          </div>
        </div>
        <p data-stamp className="font-type absolute top-[2.2vw] right-[3vw] text-[clamp(16px,1.9vw,34px)] font-bold text-[#ff9a3d] [text-shadow:0_0_14px_rgb(255_120_30/.6)]">24 9 &apos;18</p>
        <div data-sir className="absolute right-[2.6vw] bottom-[2.4vw] w-[clamp(150px,17vw,320px)] max-md:hidden">
          <PauseNote way="down" a="Our first edit." b="Please don't laugh." more="38 seconds from 2018." clip="team" />
          <VideoCard clip="team" label="The channel we built, 2018" />
        </div>

        <div data-glow className="invisible absolute inset-0 grid grid-cols-2 overflow-hidden bg-black">
          <div data-before className="relative overflow-hidden bg-[url(/film/stills/team.webp)] bg-[length:470%_auto] bg-[position:0%_66%]">
            <span className="thumb-word absolute top-[2vw] left-[2.4vw] text-[4.6vw]">BEFORE</span>
            <span className="thumb-word absolute bottom-[1.6vw] left-[2.4vw] text-[clamp(18px,2.3vw,44px)]">2018</span>
          </div>
          <div data-after className="relative overflow-hidden border-l-[5px] border-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/film/stills/vinod.webp" alt="Vinod in 2026: curly hair, clear glasses, a beard and a dark jacket." className="size-full object-cover object-[50%_24%]" />
            <span className="thumb-word absolute top-[2vw] right-[2.4vw] text-[4.6vw]">AFTER</span>
            <span className="thumb-word absolute right-[2.4vw] bottom-[1.6vw] text-[clamp(18px,2.3vw,44px)]">2026</span>
          </div>
        </div>
      </div>
    </Scene>
  );
}
