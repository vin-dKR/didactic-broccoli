"use client";

import type { ReactNode } from "react";
import { INK, Man, Me } from "@/components/sketch";
import { Scene } from "../Scene";

/** a thumbnail sketch for the documentary he already made */
function FireCity() {
  return (
    <svg viewBox="0 0 320 180" className="block w-full" role="img" aria-label="Thumbnail sketch: a man stands on cracked, glowing ground at night. On fire since 1916.">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b0b16" /><stop offset="1" stopColor="#a8301b" /></linearGradient>
        <radialGradient id="glow" cx=".5" cy="1" r=".9"><stop offset="0" stopColor="#ffb13b" /><stop offset=".5" stopColor="#ff5a1f" /><stop offset="1" stopColor="#ff5a1f" stopOpacity="0" /></radialGradient>
      </defs>
      <path d="M0 0H320V180H0Z" fill="url(#sky)" /><path d="M0 60H320V180H0Z" fill="url(#glow)" />
      <path d="M176 104V84h16V74h14v12h12V66l12 -8 12 8v22h14V78h18v14h14V70h12v34z" fill="#1b0b16" />
      <path d="M200 60q-8 -12 2 -22q-2 -12 8 -20M250 54q8 -14 -2 -24q2 -10 -4 -18" stroke="#4a2630" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M0 122L64 108L128 116L196 104L320 112V180H0Z" fill="#ff8a24" />
      <g fill="#24121a"><path d="M0 128L52 114L70 130L44 152L0 148Z" /><path d="M62 113L120 120L132 140L84 142L78 128Z" /><path d="M130 120L190 109L214 126L190 146L142 138Z" /><path d="M200 110L320 116V138L262 146L224 128Z" /><path d="M0 156L46 158L60 180H0Z" /><path d="M52 154L80 148L138 146L150 180H70Z" /><path d="M150 146L192 152L220 134L256 152L240 180H160Z" /><path d="M266 152L320 144V180H250Z" /></g>
      <Man x={92} y={176} s={1.7} curly shirt="#f3ead9" pose="hips" face="open" />
      <Me x={14} y={42} to="M56 26C70 24 78 30 82 40M71 34L82 42L88 31" />
      <text x="308" y="34" textAnchor="end" fontSize="26" fontWeight="800" fontFamily="var(--f-anek)" fill="#ffe24a" stroke="#000" strokeWidth="5" strokeLinejoin="round" style={{ paintOrder: "stroke" }}>SINCE 1916</text>
      <path d="M0 0H320V180H0Z" fill="none" stroke={INK} />
    </svg>
  );
}

const Comment = ({ children, likes, hot }: { children: string; likes: string; hot?: boolean }) => (
  <div className={`flex items-start justify-between gap-6 rounded-md px-[1.6vw] py-[1.1vw] text-[clamp(17px,2.05vw,37px)] leading-tight ${hot ? "bg-[#1c7a4b] font-bold text-white" : "bg-white text-[#1f1a24]"}`}>
    <span>{children}</span>
    <span className="shrink-0 text-[.8em] opacity-75">{likes}</span>
  </div>
);

const Slide = ({ n, bg, title, body, children }: { n: number; bg: string; title: string; body: string; children: ReactNode }) => (
  <div data-slide={n} className="invisible absolute inset-0" style={{ background: bg }}>
    <div className="absolute inset-x-[5vw] top-[7svh] bottom-[152px] grid items-center gap-[4vw] md:grid-cols-[1fr_1.32fr]">
      <div>
        <h2 className="text-[clamp(34px,6.2vw,120px)] leading-[0.94] font-extrabold tight text-balance">{title}</h2>
        <p className="mt-[2.4svh] max-w-[30em] text-[clamp(17px,1.72vw,31px)] leading-[1.36]">{body}</p>
      </div>
      <div>{children}</div>
    </div>
  </div>
);

const Bar = ({ label, value, k, c }: { label: string; value: string; k: number; c: string }) => (
  <div>
    <p className="mb-1.5 flex justify-between gap-4 text-[clamp(17px,1.75vw,31px)] leading-tight font-semibold"><span>{label}</span><span className="tabular-nums">{value}</span></p>
    <div data-bar className="h-[clamp(22px,4.4vw,78px)] origin-left" style={{ width: `${Math.max(k * 100, 1.2)}%`, background: c }} />
  </div>
);

export function Notes() {
  return (
    <Scene
      id="notes"
      marks={[
        [0.005, "drum", 1], [0.13, "drum", 1.1], [0.16, "swish", 0.6], [0.19, "swish", 0.6], [0.22, "swish", 0.6], [0.25, "ding", 0.8],
        [0.4, "drum", 1.1], [0.44, "swish", 0.6], [0.5, "vine", 0.9], [0.54, "ding", 0.8], [0.68, "drum", 1.1], [0.72, "kaching", 0.7], [0.76, "drop", 0.8], [0.8, "drop", 0.8], [0.9, "vine", 0.9],
      ]}
      className="bg-black"
      build={(tl, q) => {
        const cut = (n: number, a: number, b?: number) => {
          tl.set(q(`[data-slide="${n}"]`), { autoAlpha: 1 }, a);
          tl.fromTo(q(`[data-slide="${n}"] [data-in], [data-slide="${n}"] [data-bar]`), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.03, stagger: 0.028, ease: "power2.out" }, a + 0.05);
          if (b) tl.set(q(`[data-slide="${n}"]`), { autoAlpha: 0 }, b);
        };
        cut(1, 0, 0.385);
        cut(2, 0.385, 0.665);
        cut(3, 0.665);
      }}
    >
      <Slide n={1} bg="#4a2f73" title="They still say Mack's name." body="You credited him yourself, and that's honest. But one of these people came for something only you do.">
        <div className="grid gap-[1vw]">
          <div data-in><Comment likes="584 likes">Bro becoming mack 💀. Ifykyk</Comment></div>
          <div data-in><Comment likes="36 likes">Inspired by mack but creativity bahut khatarnak hai</Comment></div>
          <div data-in><Comment likes="33 likes">Bro is copying airack</Comment></div>
          <div data-in><Comment hot likes="5 likes">Bhai tum sabse accha non repeated content bana rahe ho…</Comment></div>
        </div>
      </Slide>

      <Slide n={2} bg="#7c1f14" title="The documentary deserved better." body="Your Jharia film got more likes per view than any prank this year. The film is great. The door needs work.">
        <div className="grid grid-cols-2 items-start gap-[1.4vw] text-[clamp(16px,1.6vw,28px)] leading-[1.18] font-semibold">
          <div data-in>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://i.ytimg.com/vi/glFQcQn22Ow/maxresdefault.jpg" alt="Current thumbnail" fetchPriority="low" className="aspect-video w-full object-cover" />
            <p className="mt-2 opacity-80">I Found India&apos;s Deadliest Location !</p>
            <p className="text-[.85em] font-normal opacity-70">Now: 61K views</p>
          </div>
          <div data-in>
            <FireCity />
            <p className="mt-2">This City Has Been On Fire For 110 Years</p>
            <p className="text-[.85em] font-normal opacity-70">My sketch. YouTube can A/B test it tonight.</p>
          </div>
        </div>
      </Slide>

      <Slide n={3} bg="#0f4a63" title="You're leaving clips on the table." body="One Short from a 10 lakh video. There are fifty more clips sitting in your last five.">
        <div className="grid gap-[2.6svh]">
          <Bar label="Your bus video" value="10,01,667" k={1} c="#ff5a43" />
          <Bar label="Its Short, on 1.19 lakh subscribers" value="25,137" k={25137 / 1001667} c="#ffd23f" />
          <Bar label="My Speed clip, on 250 subscribers" value="25,783" k={25783 / 1001667} c="#8fe3b5" />
        </div>
      </Slide>
    </Scene>
  );
}
