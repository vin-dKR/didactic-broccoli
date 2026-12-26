"use client";

import { useState } from "react";
import { INK } from "@/components/sketch";
import { Scene } from "../Scene";
import { sound } from "../sound";

/** Every Hindi film gives you ten minutes and a samosa. */
export function Interval() {
  const [bites, setBites] = useState([0, 0, 0]);
  const eat = (i: number) => {
    sound.unlock();
    sound.fx((["crunch", "slurp", "popcorn"] as const)[i], 1);
    setBites((b) => b.map((n, j) => (j === i ? (n + 1) % 4 : n)));
  };
  const full = bites.every((b) => b === 3);
  const snack = "relative h-full cursor-pointer transition-transform duration-200 hover:-translate-y-2 active:translate-y-0";
  return (
    <Scene
      id="interval"
      marks={[[0.01, "bell", 0.9], [0.09, "boom", 0.6], [0.5, "crunch", 0.5], [0.7, "slurp", 0.6]]}
      className="bg-[#c0242a] bg-[repeating-conic-gradient(from_0deg_at_50%_70%,#d5372f_0_7.5deg,#c0242a_7.5deg_15deg)]"
      build={(tl, q) => tl.fromTo(q("[data-word]"), { yPercent: 30, scale: 0.86 }, { yPercent: 0, scale: 1, duration: 0.14, ease: "back.out(1.8)" }, 0)}
    >
      <div className="absolute inset-x-0 top-0 bottom-[30px] flex flex-col items-center">
        <div data-word className="mt-[6svh] text-center">
          <p className="font-dev text-[min(15.5vw,27svh)] leading-[1.18] font-extrabold tight text-[#ffd23f] [text-shadow:.018em_.022em_0_#6d0d14,.036em_.044em_0_#6d0d14,.054em_.066em_0_#6d0d14]">मध्यांतर</p>
          <p className="text-[min(4.2vw,7svh)] leading-none font-bold text-white">{full ? "Full? Good. Sit down." : "Interval"}</p>
        </div>
        <div className="mt-auto flex h-[41svh] items-end justify-center gap-[5vw] pb-[13svh]">
          <button onClick={() => eat(0)} className={snack} aria-label="Eat the samosa">
            <svg viewBox="0 0 150 140" className="h-full" stroke={INK} strokeWidth="4" strokeLinejoin="round" aria-hidden>
              <mask id="bite1"><rect width="150" height="140" fill="#fff" /><g fill="#000" stroke="none">{bites[0] > 0 && <circle cx="76" cy="14" r="25" />}{bites[0] > 1 && <circle cx="112" cy="56" r="27" />}{bites[0] > 2 && <circle cx="60" cy="58" r="34" />}</g></mask>
              <g mask="url(#bite1)"><path d="M74 10Q82 8 88 20L138 112Q142 124 128 126Q74 138 20 124Q8 120 14 108Z" fill="#e39b3a" /><path d="M20 118Q74 98 134 118M36 96q18 -6 26 -30M112 96q-14 -8 -20 -32" fill="none" stroke="#a9611a" strokeWidth="5" strokeLinecap="round" /></g>
            </svg>
          </button>
          <button onClick={() => eat(1)} className={snack} aria-label="Drink the chai">
            <svg viewBox="0 0 110 150" className="h-full" stroke={INK} strokeWidth="4" strokeLinejoin="round" aria-hidden>
              <clipPath id="glass"><path d="M16 34H94L84 142H26Z" /></clipPath>
              <path d="M16 34H94L84 142H26Z" fill="#fbe9d6" />
              <rect x="10" y={52 + bites[1] * 28} width="90" height="110" fill="#b8692e" clipPath="url(#glass)" stroke="none" />
              <path d="M16 34H94L84 142H26ZM34 40l6 96M55 40v98M76 40l-6 96" fill="none" />
              {bites[1] < 3 && <path d="M40 22q-8 -8 0 -16M62 24q-8 -9 0 -20" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />}
            </svg>
          </button>
          <button onClick={() => eat(2)} className={snack} aria-label="Eat the popcorn">
            <svg viewBox="0 0 140 150" className="h-full" stroke={INK} strokeWidth="4" strokeLinejoin="round" aria-hidden>
              <g fill="#fff4cf">{[[34, 44], [62, 32], [92, 34], [112, 48], [48, 24], [78, 16], [106, 24]].slice(0, 7 - bites[2] * 2).map(([x, y], i) => <path key={i} d={`M${x - 14} ${y}a11 11 0 0 1 12 -14a11 11 0 0 1 16 4a10 10 0 0 1 -2 18a12 12 0 0 1 -20 2a9 9 0 0 1 -6 -10z`} />)}</g>
              <path d="M12 54H128L112 144H28Z" fill="#fff" /><path d="M35 54H58L62 144H44ZM82 54H105L96 144H78Z" fill="#e23b31" />
            </svg>
          </button>
        </div>
      </div>
    </Scene>
  );
}
