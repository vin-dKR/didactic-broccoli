"use client";

import { useMemo, useRef } from "react";
import { ROWS } from "@/content/roadmap";
import { spot } from "@/components/Board";
import { engine, type Mark } from "../engine";
import { ease, lerp, span } from "../frames";
import { Scene } from "../Scene";
import { sound } from "../sound";

const N = 100;
const FROM = 119_000;
const TO = 1_000_000;
const MARKS: Mark[] = [[0.02, "drum", 0.8], [0.05, "pop", 0.9], [0.27, "boom", 1.1], [0.275, "kaching", 0.9], [0.33, "whoosh", 0.7], [0.475, "thud", 1], [0.53, "ladder", 1], [0.625, "snake", 1], [0.745, "scratch", 1], [0.83, "pop", 1]];

/** YouTube's award, drawn plain */
const Button = ({ gold, className = "" }: { gold?: boolean; className?: string }) => (
  <svg viewBox="0 0 120 84" className={className} aria-hidden>
    <rect x="2" y="2" width="116" height="80" rx="21" fill={gold ? "#e8b423" : "#b9c3cc"} />
    <rect x="9" y="9" width="102" height="66" rx="16" fill={gold ? "#ffd75a" : "#e3e9ee"} />
    <path d="M48 24v36l32-18z" fill={gold ? "#c58d0a" : "#97a4af"} />
  </svg>
);

/** What the board is, before the board appears: from the silver button to the gold one, in a hundred steps. */
export function Why() {
  const count = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);
  const tiles = useRef<(HTMLSpanElement | null)[]>([]);
  // each tile climbs from the silver button to the gold one, then drops into its square on the board
  const path = useMemo(
    () =>
      Array.from({ length: N }, (_, i) => {
        const t = i / (N - 1);
        const [bx, by] = spot(i + 1);
        return { x1: lerp(-31, 31, t), y1: lerp(11, -11, t) + Math.sin(t * Math.PI * 2) * 3, x2: (bx / 1000 - 0.5) * 60, y2: (by / 1000 - 0.5) * 60 };
      }),
    [],
  );

  return (
    <Scene
      id="why"
      className="bg-[#17233f]"
      marks={MARKS}
      build={(tl, q) => {
        tl.fromTo(q("[data-silver]"), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.03, ease: "back.out(2)" }, 0.04)
          .fromTo(q("[data-gold]"), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.03, ease: "back.out(2)" }, 0.26)
          .to(q("[data-ends]"), { autoAlpha: 0, duration: 0.03 }, 0.42)
          .fromTo(q("[data-hundred]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02 }, 0.34)
          .to(q("[data-hundred]"), { autoAlpha: 0, duration: 0.02 }, 0.505)
          .to(q("[data-tiles]"), { autoAlpha: 0, duration: 0.02 }, 0.505)
          .set(q("[data-rules]"), { autoAlpha: 1 }, 0.515)
          .fromTo(q("[data-up]"), { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 0.03, ease: "power3.out" }, 0.52)
          .fromTo(q("[data-down]"), { autoAlpha: 0, y: -80 }, { autoAlpha: 1, y: 0, duration: 0.03, ease: "power3.out" }, 0.615)
          .set(q("[data-rules]"), { autoAlpha: 0 }, 0.735)
          .set(q("[data-skip]"), { autoAlpha: 1 }, 0.735)
          .fromTo(q("[data-skip-b]"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.025, ease: "back.out(2)" }, 0.83);
      }}
      onProgress={(p, live) => {
        const k = ease(span(p, 0.12, 0.27));
        const v = Math.round(lerp(FROM, TO, k) / 1000) * 1000;
        if (count.current && v !== shown.current) {
          shown.current = v;
          count.current.textContent = v.toLocaleString("en-IN");
          if (live && k > 0 && k < 1) sound.tick(0.5, 0.8 + k * 0.9);
        }
        const born = span(p, 0.33, 0.42);
        const fold = span(p, 0.42, 0.49);
        if (p > 0.32 && p < 0.53)
          tiles.current.forEach((el, i) => {
            if (!el) return;
            const f = ease(span(fold, (i / N) * 0.4, (i / N) * 0.4 + 0.6));
            const t = path[i];
            el.style.opacity = born * N > i ? "1" : "0";
            el.style.transform = `translate(${lerp(t.x1, t.x2 * 0.0, f).toFixed(2)}vw, ${lerp(t.y1, 0, f).toFixed(2)}vw) translate(${(t.x2 * f).toFixed(2)}svh, ${(t.y2 * f - 4 * f).toFixed(2)}svh) scale(${lerp(0.42, 1, f).toFixed(3)})`;
          });
      }}
    >
      <div data-ends className="absolute inset-0">
        <div className="absolute inset-x-0 top-[9svh] text-center">
          <span ref={count} className="text-[min(15vw,30svh)] leading-[0.86] font-extrabold tight tabular-nums">1,19,000</span>
          <p className="mt-[1svh] text-[clamp(18px,2vw,36px)] font-semibold text-white/80">subscribers</p>
        </div>
        <div data-silver className="absolute bottom-[19svh] left-[6vw] w-[min(21vw,34svh)] text-center">
          <Button className="w-full" />
          <p className="mt-2 text-[clamp(17px,1.9vw,33px)] leading-tight font-bold">You are here<span className="block font-medium text-white/75">1.19 lakh, silver button</span></p>
        </div>
        <div data-gold className="absolute right-[6vw] bottom-[19svh] w-[min(21vw,34svh)] text-center">
          <Button gold className="w-full" />
          <p className="mt-2 text-[clamp(17px,1.9vw,33px)] leading-tight font-bold text-sub">We go here<span className="block font-medium text-white/75">10 lakh, gold button</span></p>
        </div>
      </div>

      <div data-tiles className="absolute top-1/2 left-1/2" aria-hidden>
        {path.map((_, i) => (
          <span
            key={i}
            ref={(el) => {
              tiles.current[i] = el;
            }}
            className="absolute -mt-[3svh] -ml-[3svh] grid size-[6svh] place-items-center text-[2.1svh] font-bold text-[#1a1216] tabular-nums"
            style={{ background: ROWS[Math.floor(i / 10)].c, filter: (i + Math.floor(i / 10)) % 2 ? "brightness(1.13)" : undefined, opacity: 0 }}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <p data-hundred className="invisible absolute inset-x-0 top-[7svh] text-center text-[clamp(30px,5.4vw,100px)] leading-none font-extrabold tight">100 steps in between</p>

      <div data-rules className="invisible absolute inset-0 grid grid-cols-2 items-center gap-[4vw] px-[8vw] pb-[13svh] text-center">
        <div data-up>
          <svg viewBox="0 0 120 170" className="mx-auto h-[44svh] max-md:h-[27svh]" strokeLinecap="round" aria-hidden>
            <g stroke="#0d1428" strokeWidth="13"><path d="M30 164L52 8M78 164L100 8" /></g>
            <g stroke="#fff3cf" strokeWidth="8"><path d="M30 164L52 8M78 164L100 8M33 138h48M38 106h48M43 74h47M47 42h48" /></g>
          </svg>
          <p className="mt-[2svh] text-[clamp(26px,4vw,76px)] leading-[0.98] font-extrabold tight text-[#ffe9b0]">Ladder</p>
          <p className="text-[clamp(17px,1.9vw,34px)] leading-tight font-medium">One right step. Straight up.</p>
        </div>
        <div data-down>
          <svg viewBox="0 0 120 170" className="mx-auto h-[44svh] max-md:h-[27svh]" fill="none" strokeLinecap="round" aria-hidden>
            {[["#0d1428", 28], ["#a8361f", 20]].map(([c, w]) => <path key={c} d="M84 26C104 58 26 60 40 92S96 118 66 160" stroke={String(c)} strokeWidth={w} />)}
            <path d="M84 26C104 58 26 60 40 92S96 118 66 160" stroke="#ffe9b0" strokeWidth="7" strokeDasharray="1 22" />
            <ellipse cx="80" cy="21" rx="19" ry="16" fill="#a8361f" stroke="#0d1428" strokeWidth="4" />
            <circle cx="73" cy="16" r="4.500" fill="#fff" /><circle cx="88" cy="16" r="4.500" fill="#fff" /><circle cx="73" cy="17" r="2" fill="#0d1428" /><circle cx="88" cy="17" r="2" fill="#0d1428" />
          </svg>
          <p className="mt-[2svh] text-[clamp(26px,4vw,76px)] leading-[0.98] font-extrabold tight text-[#ff9d8c]">Snake</p>
          <p className="text-[clamp(17px,1.9vw,34px)] leading-tight font-medium">One mistake. Straight down.</p>
        </div>
      </div>

      <div data-skip className="invisible absolute inset-0 grid place-items-center bg-[#ffe06b] pb-[13svh] text-[#1f1a24]">
        <div className="px-[6vw] text-center">
          <p className="text-[clamp(38px,8vw,150px)] leading-[0.9] font-extrabold tight">Didn&apos;t understand?</p>
          <p data-skip-b className="mt-[2.5svh] text-[clamp(20px,3vw,56px)] leading-[1.05] font-bold">Skip it. You get this part after you hire me.</p>
          <button onClick={() => { engine.goTo("crew"); engine.play(); }} className="mt-[4svh] rounded bg-[#1f1a24] px-8 py-4 text-[clamp(18px,1.6vw,28px)] font-bold text-white hover:bg-door">
            Skip this part
          </button>
        </div>
      </div>
    </Scene>
  );
}
