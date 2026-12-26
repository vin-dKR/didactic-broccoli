"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Board } from "@/components/Board";
import { LADDERS, ROWS, STAGES } from "@/content/roadmap";
import type { Mark } from "../engine";
import { ease, span } from "../frames";
import { Scene } from "../Scene";

/** the token rests on every tenth square, long enough to read one line */
const A = 0.02;
const B = 0.93;
const HOP = (B - A) / 10;
const MARKS: Mark[] = ROWS.flatMap((_, i): Mark[] => [
  [A + i * HOP, "dice", 0.55],
  [A + i * HOP + HOP * 0.42, i === 9 ? "tada" : i % 3 === 1 ? "ladder" : "thud", i === 9 ? 1 : 0.6],
]);

/** 1 to 100, on the board every Indian house already knows. Ten stops, one line each. */
export function BoardScene() {
  const [n, setN] = useState(1);
  const at = useRef(1);
  const stage = Math.min(9, Math.floor((n - 1) / 10));
  const row = ROWS[stage];

  return (
    <Scene
      id="board"
      className="bg-[#17233f]"
      marks={MARKS}
      onProgress={(p) => {
        const x = Math.max(0, (p - A) / HOP);
        const s = Math.min(9, Math.floor(x));
        const to = Math.min(100, Math.max(1, Math.round(s * 10 + ease(span(x - s, 0, 0.42)) * 10)));
        if (to === at.current) return;
        at.current = to;
        setN(to);
      }}
    >
      <div className="absolute inset-x-[5vw] top-[4svh] bottom-[118px] grid items-center gap-[4.5vw] md:grid-cols-[auto_1fr]">
        <Board token={n} className="h-[min(calc(100svh-118px-4svh),50vw)] max-md:mx-auto max-md:h-[88vw]" />
        <div className="self-stretch md:flex md:flex-col md:justify-center">
          <p className="text-[clamp(17px,1.6vw,28px)] font-semibold text-white/75">Stop {stage + 1} of 10. {row.when}.</p>
          <h2 className="mt-[1.4svh] flex min-h-[1.95em] items-end text-[clamp(34px,5.4vw,102px)] leading-[0.94] font-extrabold tight text-balance" style={{ color: row.c }}>{row.name}</h2>
          <p className="mt-[2svh] min-h-[3.9em] max-w-[22em] text-[clamp(19px,2.1vw,38px)] leading-[1.24] font-medium text-balance">{STAGES[stage]}</p>
          <Link href="/roadmap" target="_blank" className="mt-[2svh] w-fit rounded bg-white px-6 py-3.5 text-[18px] font-semibold text-black hover:bg-sub">
            Open the full plan
          </Link>
          <p className="mt-3 text-[16px] text-white/70">{LADDERS.length} ladders, 7 snakes, 100 small jobs.</p>
        </div>
      </div>
    </Scene>
  );
}
