"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Board } from "@/components/Board";
import { LADDERS, ROWS, SNAKES, SOURCES, STEPS } from "@/content/roadmap";
import { useFilm } from "@/film/store";

/** The whole plan, as a game. Roll, read, tick. */
export function Plan() {
  const done = useFilm((s) => s.done);
  const toggleStep = useFilm((s) => s.toggleStep);
  const [n, setN] = useState(1);
  const [note, setNote] = useState("");
  const [rolling, setRolling] = useState(false);
  const [face, setFace] = useState(6);
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    useFilm.persist.rehydrate();
  }, []);

  const [title, detail, ref] = STEPS[n - 1];
  const row = ROWS[Math.floor((n - 1) / 10)];
  const ladder = LADDERS.find((l) => l[0] === n);
  const snake = SNAKES.find((s) => s[0] === n);
  const sources = ref.split(" ").filter((k) => k in SOURCES);
  const isDone = done.includes(n);

  const pick = (k: number) => {
    setN(k);
    setNote("");
  };
  const roll = () => {
    if (rolling) return;
    setRolling(true);
    let i = 0;
    const spin = window.setInterval(() => {
      const d = 1 + Math.floor(Math.random() * 6);
      setFace(d);
      if (++i < 9) return;
      window.clearInterval(spin);
      setRolling(false);
      const to = Math.min(100, n + d);
      setN(to);
      const up = LADDERS.find((l) => l[0] === to);
      const down = SNAKES.find((s) => s[0] === to);
      if (up) {
        setNote(`${up[2]}. Up to ${up[1]}.`);
        window.setTimeout(() => setN(up[1]), 1300);
      } else if (down && !done.includes(to)) {
        setNote(`${down[2]}. Down to ${down[1]}.`);
        window.setTimeout(() => setN(down[1]), 1300);
      } else setNote(down ? "You've done this one. The snake can't touch you." : "");
    }, 70);
  };

  return (
    <main className="min-h-svh bg-[#17233f] px-4 py-8 text-white sm:px-8 lg:px-[4vw]">
      <header className="mx-auto flex max-w-[1360px] flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <h1 className="text-[clamp(36px,5.2vw,84px)] leading-[0.94] font-extrabold tight">100 steps to the gold button</h1>
          <p className="mt-3 max-w-[38em] text-[18px] leading-[1.45] text-white/85">
            From 1.19 lakh to 10 lakh subscribers, played like saanp-seedhi. Each square is one small job for Rajeev Kachhap&apos;s channel. Roll the dice or pick a square, and tick it when it&apos;s done. A ladder is a job that pulls others up with it. A snake is what happens if you skip one.
          </p>
          <p className="mt-3 inline-block rounded bg-[#ffe06b] px-3 py-1.5 text-[17px] leading-[1.35] font-bold text-[#1f1a24]">Didn&apos;t understand? Leave it. You get this part after you hire me.</p>
        </div>
        <Link href="/#board" className="rounded border border-white/40 px-5 py-3 text-[17px] font-semibold hover:bg-white/10">Back to the film</Link>
      </header>

      <div className="mx-auto mt-8 grid max-w-[1360px] items-start gap-8 lg:grid-cols-[minmax(0,1.12fr)_1fr]">
        <Board token={n} selected={n} done={done} onPick={(k) => { pick(k); if (window.innerWidth < 1024) card.current?.scrollIntoView({ block: "nearest" }); }} className="w-full lg:sticky lg:top-8" />
        <div className="grid gap-6">
          <div ref={card} className="scroll-m-4 rounded-md p-6 text-[#1a1216] sm:p-8" style={{ background: row.c }}>
            <p className="text-[17px] font-semibold">{row.name}, {row.when.toLowerCase()}</p>
            <div className="mt-2 flex items-start justify-between gap-6">
              <p className="text-[clamp(72px,9vw,132px)] leading-[0.82] font-extrabold tight tabular-nums">{n}</p>
              <button onClick={roll} disabled={rolling} className="flex items-center gap-3 rounded-md bg-[#1a1216] py-2.5 pr-5 pl-3 text-[18px] font-bold text-white hover:bg-black disabled:opacity-80">
                <Die n={face} /> {rolling ? "Rolling" : "Roll"}
              </button>
            </div>
            <h2 className="mt-5 text-[clamp(26px,2.7vw,40px)] leading-[1.05] font-extrabold text-balance">{title}</h2>
            <p className="mt-3 text-[18.5px] leading-[1.48]">{detail}</p>
            <p aria-live="polite" className="mt-3 min-h-[1.5em] text-[17px] font-bold">
              {note || (ladder ? `Ladder: ${ladder[2]}.` : snake ? `Snake: ${snake[2]}.` : "")}
            </p>
            {sources.map((k) => (
              <p key={k} className="text-[16px]">
                Source: <a href={SOURCES[k][1]} target="_blank" rel="noreferrer" className="underline underline-offset-4">{SOURCES[k][0]}</a>
              </p>
            ))}
            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={() => toggleStep(n)} aria-pressed={isDone} className="rounded-md bg-[#1a1216] px-6 py-3 text-[18px] font-bold text-white hover:bg-black">{isDone ? "Done. Undo?" : "Tick it off"}</button>
              <button onClick={() => pick(Math.min(100, n + 1))} disabled={n === 100} className="rounded-md border-[2.5px] border-[#1a1216] px-6 py-3 text-[18px] font-bold hover:bg-black/10 disabled:opacity-40">Next square</button>
            </div>
          </div>

          <p className="text-[18px] font-semibold tabular-nums">{done.length} of 100 done</p>
          <div className="grid gap-2">
            {ROWS.map((r, i) => {
              const ticks = done.filter((d) => Math.floor((d - 1) / 10) === i).length;
              return (
                <details key={r.name} className="group rounded-md bg-white/8" open={Math.floor((n - 1) / 10) === i}>
                  <summary className="flex cursor-pointer items-center gap-4 px-4 py-3 text-[18px] font-semibold marker:content-none">
                    <span className="size-4 shrink-0 rounded-[3px]" style={{ background: r.c }} />
                    <span className="flex-1">{i * 10 + 1} to {i * 10 + 10}. {r.name}</span>
                    <span className="text-[16px] font-normal text-white/65 tabular-nums">{ticks}/10</span>
                  </summary>
                  <ul className="px-2 pb-3">
                    {STEPS.slice(i * 10, i * 10 + 10).map((s, j) => {
                      const k = i * 10 + j + 1;
                      return (
                        <li key={k} className="flex items-stretch">
                          <button onClick={() => toggleStep(k)} aria-pressed={done.includes(k)} aria-label={`Tick ${k}`} className="grid w-11 shrink-0 place-items-center">
                            <span className={`grid size-6 place-items-center rounded border-2 ${done.includes(k) ? "border-transparent text-[#1a1216]" : "border-white/45"}`} style={done.includes(k) ? { background: r.c } : undefined}>
                              {done.includes(k) && <svg viewBox="0 0 24 24" className="w-4" fill="none" stroke="currentColor" strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 13l6 6L20 6" /></svg>}
                            </span>
                          </button>
                          <button onClick={() => pick(k)} className={`flex min-h-11 flex-1 items-center gap-3 rounded px-2 py-1.5 text-left text-[17px] leading-tight hover:bg-white/10 ${k === n ? "bg-white/15 font-semibold" : ""}`}>
                            <span className="w-8 shrink-0 text-white/60 tabular-nums">{k}</span>{s[0]}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}

const PIPS: Record<number, [number, number][]> = {
  1: [[2, 2]], 2: [[1, 1], [3, 3]], 3: [[1, 1], [2, 2], [3, 3]], 4: [[1, 1], [3, 1], [1, 3], [3, 3]],
  5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], 6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]],
};
const Die = ({ n }: { n: number }) => (
  <svg viewBox="0 0 40 40" className="size-10" aria-label={`Dice shows ${n}`} role="img">
    <rect width="40" height="40" rx="8" fill="#fff" />
    {PIPS[n].map(([x, y], i) => <circle key={i} cx={x * 10} cy={y * 10} r="3.700" fill="#c4281c" />)}
  </svg>
);
