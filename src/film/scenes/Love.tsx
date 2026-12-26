"use client";

import { RIVER_ID, Y26 } from "@/content/audit";
import { Scene } from "../Scene";

const river = Y26.find((v) => v[3] === RIVER_ID)!;
const rest = Y26.filter((v) => v !== river).sort((a, b) => b[2] - a[2]);
const restSum = rest.reduce((a, v) => a + v[2], 0);
const SHADES = ["#e4572e", "#d94a45", "#c9415c", "#b43d70", "#9c3d80", "#83408b", "#6b4490", "#56478f", "#454a8a", "#3a4c82", "#334d78", "#2f4d6d"];
const lakh = (n: number) => n.toLocaleString("en-IN");

export function Love() {
  return (
    <Scene
      id="love"
      marks={[[0.02, "river", 1], [0.2, "swish", 0.6], [0.215, "blip", 0.5], [0.26, "blip", 0.5, 1.1], [0.31, "blip", 0.5, 1.2], [0.36, "blip", 0.5, 1.3], [0.61, "drum", 0.8], [0.68, "pop", 1], [0.7, "kaching", 0.6], [0.83, "stamp", 1.2], [0.96, "tada", 0.7]]}
      className="bg-[#0d1a1c]"
      build={(tl, q) => {
        tl.fromTo(q("[data-one]"), { scaleX: 0 }, { scaleX: 1, duration: 0.13, ease: "power2.out" }, 0.03)
          .fromTo(q("[data-one-t]"), { opacity: 0 }, { opacity: 1, duration: 0.03 }, 0.12)
          .fromTo(q("[data-seg]"), { scaleX: 0 }, { scaleX: 1, duration: 0.03, stagger: 0.012 }, 0.21)
          .fromTo(q("[data-twelve-t]"), { opacity: 0 }, { opacity: 1, duration: 0.03 }, 0.36)
          .set(q("[data-bars]"), { autoAlpha: 0 }, 0.61)
          .set(q("[data-comment]"), { autoAlpha: 1 }, 0.61)
          .fromTo(q("[data-likes]"), { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.04, ease: "back.out(2)" }, 0.68)
          .set(q("[data-comment]"), { autoAlpha: 0 }, 0.81)
          .set(q("[data-plate]"), { autoAlpha: 1 }, 0.81)
          .fromTo(q("[data-plate] > div"), { y: -40, rotate: -3 }, { y: 0, rotate: 0, duration: 0.05, ease: "bounce.out" }, 0.81);
      }}
    >
      <div data-bars className="absolute inset-x-[5vw] top-[9svh] bottom-[150px] flex flex-col justify-center gap-[6svh]">
        <div>
          <p data-one-t className="mb-3 text-[clamp(20px,2.7vw,48px)] leading-tight font-bold">
            I Turned a Dead River Back to Life <span className="text-[#7fd6d3]">{lakh(river[2])} likes</span>
          </p>
          <div data-one className="relative h-[19svh] origin-left overflow-hidden bg-[#1f8a8c]" style={{ width: `${(river[2] / restSum) * 100}%` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${RIVER_ID}/maxresdefault.jpg`} alt="" fetchPriority="low" className="h-full" />
          </div>
        </div>
        <div>
          <p data-twelve-t className="mb-3 text-[clamp(20px,2.7vw,48px)] leading-tight font-bold">
            The other twelve videos of 2026 <span className="text-[#ff9a86]">{lakh(restSum)} likes</span>
          </p>
          <div className="flex h-[19svh]">
            {rest.map((v, i) => (
              <div key={v[3]} data-seg className="flex origin-left flex-col justify-end overflow-hidden p-[.6vw]" style={{ width: `${(v[2] / restSum) * 100}%`, background: SHADES[i] }}>
                {i < 6 && <span className="text-[clamp(12px,1.05vw,19px)] leading-[1.1] font-semibold">{v[0]}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div data-comment className="invisible absolute inset-0 grid place-items-center overflow-hidden bg-[#0d1a1c]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`https://i.ytimg.com/vi/${RIVER_ID}/default.jpg`} alt="" className="absolute inset-0 size-full object-cover opacity-30" />
        <div className="relative -mt-[5svh] px-[5vw] text-center">
          <p className="text-[clamp(40px,9.4vw,180px)] leading-[0.92] font-extrabold tight">Government Youtuber</p>
          <p data-likes className="mt-[3svh] inline-flex items-center gap-3 text-[clamp(20px,2.4vw,42px)] font-semibold">
            <svg viewBox="0 0 24 24" className="size-[1.2em]" fill="#fff" aria-hidden><path d="M2 10h4v11H2zM8 21h9.5c1 0 1.800-.6 2.200-1.500l2.200-6.800c.5-1.500-.6-3-2.200-3H14l.9-4.300c.3-1.300-.6-2.400-1.800-2.400L8 10z" /></svg>
            7K
          </p>
        </div>
      </div>

      <div data-plate className="invisible absolute inset-0 grid place-items-center bg-[linear-gradient(var(--color-wall)_0_58%,var(--color-wall-low)_58%)]">
        <NamePlate className="-mt-[8svh] w-[min(68vw,1100px)]" />
      </div>
    </Scene>
  );
}

export function NamePlate({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-[4px] bg-[linear-gradient(100deg,#5b2f16,#7d4522_30%,#6a3819_60%,#83492a)] px-[4%] py-[2.6%] text-center text-[#f6d68a] shadow-[inset_0_2px_0_rgb(255_220_170/.35),inset_0_-6px_0_rgb(0_0_0/.3),0_24px_34px_rgb(0_0_0/.35)] [container-type:inline-size] ${className}`}>
      <p className="flex items-baseline justify-center gap-[3cqw] text-[8.4cqw] leading-[1.15] font-bold whitespace-nowrap"><span className="font-dev">राजीव कच्छप</span> Rajeev Kachhap</p>
      <p className="flex items-baseline justify-center gap-[3cqw] text-[5cqw] leading-[1.3] font-medium whitespace-nowrap"><span className="font-dev">सरकारी यूट्यूबर</span> Government Youtuber</p>
    </div>
  );
}
