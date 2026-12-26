"use client";

import { useRef } from "react";
import { STREAMS, VIEWS, Y26 } from "@/content/audit";
import { ease, fit, lerp, span } from "../frames";
import type { Mark } from "../engine";
import { Scene } from "../Scene";
import { sound } from "../sound";

const FIRST = VIEWS.length - Y26.length;
const STREAM_VIEWS = [...STREAMS].reverse();
const AXIS: [number, string][] = [[1, "1 view"], [10, "10"], [100, "100"], [1e3, "1,000"], [1e4, "10,000"], [1e5, "1 lakh"], [1e6, "10 lakh"]];
/** which 2026 uploads get a name, and whether it sits above or below the dot */
const TAGS: Record<number, "above" | "below"> = { 2: "above", 3: "below", 4: "above", 8: "above", 9: "below", 10: "above" };

const Figure = ({ k, big, small }: { k: string; big: string; small: string }) => (
  <div data-fig={k} className="absolute top-0 left-0 w-max opacity-0">
    <p className="text-[clamp(44px,7.4vw,140px)] leading-[0.88] font-extrabold tight text-white">{big}</p>
    <p className="mt-[.6vw] max-w-[32em] text-[clamp(16px,1.6vw,28px)] max-md:max-w-[17em] leading-tight text-bone/80">{small}</p>
  </div>
);

const MARKS: Mark[] = [[0.165, "drum", 0.8], [0.48, "vine", 0.9], [0.575, "riser", 0.8], [0.66, "boom", 1.2], [0.92, "kaching", 1]];

/** Every upload as a dot. Higher means more views. */
export function Dots() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const font = useRef("");
  const said = useRef("");
  const born = useRef(0);
  const count = useRef(0);

  const draw = (p: number, live: boolean) => {
    const c = canvas.current && fit(canvas.current, 2);
    if (!c) return;
    const { ctx, w, h } = c;
    ctx.clearRect(0, 0, w, h);
    const L = Math.max(76, w * 0.075);
    const R = w - Math.max(24, w * 0.04);
    const top = h * 0.12;
    const bottom = h - 132;
    const Y = (v: number) => lerp(bottom, top, Math.log10(Math.max(v, 0.7)) / 6.45 + 0.02);
    const zoom = ease(span(p, 0.585, 0.68));
    const X = (i: number) => {
      const flat = i / (VIEWS.length - 1);
      const lens = i < FIRST ? (i / FIRST) * 0.36 : 0.42 + ((i - FIRST) / (Y26.length - 1)) * 0.56;
      return lerp(L, R, lerp(flat, lens, zoom));
    };

    font.current ||= getComputedStyle(canvas.current!).fontFamily;
    ctx.font = `500 ${Math.max(13, w * 0.0105)}px ${font.current}`;
    ctx.textBaseline = "middle";
    AXIS.forEach(([v, label]) => {
      ctx.fillStyle = "rgba(255,255,255,.1)";
      ctx.fillRect(L, Y(v), R - L, 1);
      ctx.fillStyle = "rgba(255,255,255,.55)";
      ctx.textAlign = "right";
      ctx.fillText(label, L - 12, Y(v));
    });

    const r = Math.max(3.2, w * 0.0031);
    const old = span(p, 0.15, 0.18) * (1 - span(p, 0.575, 0.6));
    const now = span(p, 0.6, 0.66);
    VIEWS.forEach((v, i) => {
      const born = ease(span(p, (i / VIEWS.length) * 0.1, (i / VIEWS.length) * 0.1 + 0.04));
      if (!born) return;
      const is26 = i >= FIRST;
      const isOld = i < 100;
      ctx.globalAlpha = lerp(lerp(0.78, isOld ? 1 : 0.13, old), is26 ? 1 : 0.16, now);
      ctx.fillStyle = is26 && now > 0 ? "#ff5a43" : isOld && old > 0.5 ? "#ffe27a" : "#f4ede5";
      ctx.beginPath();
      ctx.arc(X(i), lerp(bottom + 20, Y(v), born), r * (is26 ? lerp(1, 2.7, now) : isOld ? lerp(1, 1.35, old) : 1), 0, 7);
      ctx.fill();
    });

    // his hundred, my hundred and one
    const mine = span(p, 0.36, 0.46) * (1 - span(p, 0.575, 0.6));
    if (mine > 0) {
      ctx.fillStyle = "#ff7d8f";
      STREAM_VIEWS.forEach((v, i) => {
        const on = span(mine, (i / STREAMS.length) * 0.8, (i / STREAMS.length) * 0.8 + 0.2);
        ctx.globalAlpha = on * 0.95;
        const x = lerp(X(0), X(100), i / (STREAMS.length - 1));
        const s = r * 1.15;
        ctx.fillRect(x - s, lerp(bottom + 14, Y(v), on) - s, s * 2, s * 2);
      });
    }

    if (now > 0) {
      ctx.globalAlpha = now;
      ctx.fillStyle = "#fff";
      ctx.font = `600 ${Math.max(14, w * 0.0125)}px ${font.current}`;
      Y26.forEach(([name, v], j) => {
        // on a phone there is only room for the two biggest
        if (!TAGS[j] || (w < 700 && j !== 2 && j !== 8)) return;
        ctx.textAlign = j === 2 ? "right" : j === 4 || j === 10 ? "left" : "center";
        const nudge = j === 2 ? r * 5 : j === 4 || j === 10 ? -r * 3 : 0;
        ctx.fillText(name, X(FIRST + j) + nudge, Y(v) + (TAGS[j] === "above" ? -1 : 1) * (r * 2.7 + 15));
      });
    }
    ctx.globalAlpha = 1;

    // a small pop for every handful of dots
    const n = Math.floor(span(p, 0, 0.12) * 40);
    if (live && n > born.current) sound.fx("blip", 0.3, 0.75 + (n % 9) * 0.07);
    born.current = n;
    const m = Math.floor(span(p, 0.36, 0.45) * 26);
    if (live && m > count.current) sound.fx("blip", 0.3, 0.45 + (m % 6) * 0.04);
    count.current = m;
  };

  return (
    <Scene
      id="dots"
      className="bg-[radial-gradient(90%_80%_at_70%_100%,#3b1420,#0d060a_70%)]"
      marks={MARKS}
      onProgress={(p, live) => {
        draw(p, live);
        const t = p > 0.8 && p < 0.925 ? String(Math.round(span(p, 0.8, 0.92) * 90)) : "";
        if (live && t && t !== said.current) sound.tick(0.6, 0.8 + span(p, 0.8, 0.92) * 0.9);
        said.current = t;
      }}
      build={(tl, q) => {
        const fig = (k: string, a: number, b: number) => {
          tl.to(q(`[data-fig=${k}]`), { opacity: 1, duration: 0.02 }, a).to(q(`[data-fig=${k}]`), { opacity: 0, duration: 0.015 }, b);
        };
        fig("all", 0.02, 0.15);
        fig("old", 0.17, 0.33);
        fig("mine", 0.345, 0.585);
        fig("now", 0.795, 1.1);
        fig("year", 0.61, 0.785);
        const n = { v: 0 };
        const out = q("[data-count]")[0];
        tl.fromTo(n, { v: 0 }, { v: 48.7, duration: 0.12, ease: "power2.out", onUpdate: () => void (out.textContent = `${n.v.toFixed(1)}%`) }, 0.8);
      }}
    >
      <canvas ref={canvas} className="absolute inset-x-0 top-0 h-[calc(100%-48px)] w-full" role="img" aria-label="221 dots, one per long video. The first hundred sit mostly under 1,000 views. The thirteen from 2026 sit far above the rest, four of them past 10 lakh." />
      <div className="absolute top-[4.4vw] left-[max(100px,10vw)]">
        <Figure k="all" big="221" small="long videos since October 2021" />
        <Figure k="old" big="56 of 100" small="of your first hundred stayed under 1,000 views" />
        <Figure k="mine" big="100 + 101" small="your first hundred videos, my hundred and one live streams" />
      </div>
      {/* the thirteen dots sit up top, so the number gets the whole floor */}
      <div data-fig="now" className="absolute top-[45%] left-[44.5vw] opacity-0 max-md:left-[7vw]">
        <p data-count className="text-[min(17vw,34svh)] leading-[0.86] font-extrabold tight text-white tabular-nums max-md:text-[27vw]">48.7%</p>
        <p className="mt-[.8vw] text-[clamp(17px,1.85vw,34px)] leading-tight text-bone/85">of all your views, in one year</p>
      </div>
      <div data-fig="year" className="absolute top-[45%] left-[44.5vw] opacity-0 max-md:left-[7vw]">
        <p className="text-[min(17vw,34svh)] leading-[0.86] font-extrabold tight text-[#ff5a43] tabular-nums max-md:text-[27vw]">2026</p>
        <p className="mt-[.8vw] text-[clamp(17px,1.85vw,34px)] leading-tight text-bone/85">13 videos, 84 lakh views</p>
      </div>
    </Scene>
  );
}
