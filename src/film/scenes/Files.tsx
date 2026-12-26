"use client";

import { memo, useEffect, useRef, useState } from "react";
import { THUMBS } from "@/components/storyboards";
import { IDEAS, rupees, type Idea } from "@/content/ideas";
import { MORE } from "@/content/more-ideas";
import { Almirah } from "../Almirah";
import type { Mark } from "../engine";
import { ease, lerp, span } from "../frames";
import { Scene } from "../Scene";
import { sound } from "../sound";
import { useFilm, type Verdict } from "../store";
import { Story } from "../Story";
import { NamePlate } from "./Love";

const FROM = 0.06;
const TO = 0.86;
const EACH = (TO - FROM) / IDEAS.length;
const MARKS: Mark[] = [[0.004, "thud", 0.8], ...IDEAS.map((_, i): Mark => [FROM + i * EACH - (i ? 0.012 : 0.05), "paper", 0.9]), ...IDEAS.map((_, i): Mark => [FROM + i * EACH + 0.006, "thud", 0.7]), [TO + 0.012, "creak", 0.8], [TO + 0.03, "thud", 0.8]];

/** Role reversal: this time Rajeev is the officer, and the files are waiting. */
export function Files() {
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const last = useRef<HTMLDivElement>(null);
  const tools = useRef<HTMLDivElement>(null);
  const at = useRef(0);
  const [now, setNow] = useState(0);
  const [open, setOpen] = useState<Idea | null>(null);
  const [almirah, setAlmirah] = useState(false);
  const verdict = useFilm((s) => s.stamps[IDEAS[now].slug]);
  const stamp = useFilm((s) => s.stamp);
  const mark = (v: Verdict) => {
    sound.unlock();
    sound.fx("stamp", 1.1);
    stamp(IDEAS[now].slug, v);
  };

  return (
    <Scene
      id="files"
      className="bg-[linear-gradient(var(--color-wall)_0_46%,#4c7667_46%_46.6%,var(--color-wall-low)_46.6%)]"
      marks={MARKS}
      onProgress={(p) => {
        const x = (p - FROM) / EACH;
        cards.current.forEach((el, i) => {
          if (!el) return;
          const inn = i === 0 ? ease(span(p, 0.005, 0.045)) : ease(span(x, i - 0.13, i + 0.1));
          const out = i === IDEAS.length - 1 ? ease(span(p, TO - 0.01, TO + 0.03)) : ease(span(x, i + 0.9, i + 1.12));
          const seen = inn > 0 && out < 1;
          el.style.visibility = seen ? "inherit" : "hidden";
          if (seen) el.style.transform = `translate3d(${(lerp(110, 0, inn) - out * 112).toFixed(2)}vw, ${(out * 6).toFixed(2)}vh, 0) rotate(${(lerp(9, -0.8, inn) - out * 7).toFixed(2)}deg)`;
        });
        const end = span(p, TO + 0.005, TO + 0.03);
        if (last.current) {
          last.current.style.opacity = String(end);
          last.current.style.visibility = end > 0 ? "inherit" : "hidden";
        }
        if (tools.current) {
          tools.current.style.translate = `0 ${end * 60}vh`;
          tools.current.style.visibility = end < 1 ? "inherit" : "hidden";
        }
        const n = Math.min(IDEAS.length - 1, Math.max(0, Math.floor(x + 0.02)));
        if (n !== at.current) {
          at.current = n;
          setNow(n);
        }
      }}
    >
      {/* desk */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[27svh] bg-[linear-gradient(#7b4a26,#5a3318)] shadow-[inset_0_5px_0_rgb(255_210_150/.28)]" />
      <NamePlate className="absolute bottom-[62px] left-[3vw] w-[clamp(250px,27vw,440px)] max-md:hidden" />

      <div className="absolute inset-x-0 top-[3svh] bottom-[132px]">
        {IDEAS.map((idea, i) => (
          <div
            key={idea.slug}
            ref={(el) => {
              cards.current[i] = el;
            }}
            className="absolute inset-0 flex items-center justify-center pr-[clamp(0px,14vw,240px)] will-change-transform max-md:items-start max-md:pr-0"
            style={{ visibility: "hidden" }}
            inert={i !== now}
          >
            <File idea={idea} onOpen={setOpen} />
          </div>
        ))}
      </div>

      {/* two rubber stamps, waiting */}
      <div ref={tools} className="absolute right-[3vw] bottom-[17svh] flex gap-[1.6vw] max-md:right-4 max-md:bottom-[138px] md:flex-col">
        <Rubber v="yes" on={verdict === "yes"} onClick={() => mark("yes")} />
        <Rubber v="no" on={verdict === "no"} onClick={() => mark("no")} />
      </div>

      <LastFile innerRef={last} onOpen={setOpen} onAlmirah={() => setAlmirah(true)} />
      {almirah && <Almirah onClose={() => setAlmirah(false)} onStory={setOpen} />}
      {open && <Story key={open.slug} idea={open} onClose={() => setOpen(null)} />}
    </Scene>
  );
}

const File = memo(function File({ idea, onOpen }: { idea: Idea; onOpen: (i: Idea) => void }) {
  const verdict = useFilm((s) => s.stamps[idea.slug]);
  return (
    <article className="relative w-[min(76vw,1280px,146svh)] rounded-[3px] bg-buff p-[1.1%] text-ink shadow-[0_30px_50px_rgb(0_0_0/.42)] max-md:w-[92vw]">
      {/* the string every sarkari file is tied with */}
      <span aria-hidden className="absolute inset-y-0 left-[1.9%] w-[7px] bg-[repeating-linear-gradient(0deg,#b3261e_0_12px,#f3e9dd_12px_16px)]" />
      <div className="sheet-lines ml-[3.6%] grid grid-cols-[1.24fr_1fr] gap-[3.4%] bg-sheet p-[2.6%] max-md:grid-cols-1">
        <div>
          <p className="font-type text-[clamp(14px,1.05vw,18px)]">File {idea.no} of {IDEAS.length}</p>
          <button onClick={() => onOpen(idea)} aria-label={`Play the storyboard: ${idea.short}`} className="group/card relative mt-2 block w-full overflow-hidden border-[3px] border-white shadow-[0_6px_14px_rgb(0_0_0/.25)]">
            <svg viewBox="0 0 320 180" className="block w-full" aria-hidden>{THUMBS[idea.slug]}</svg>
            <svg viewBox="0 0 68 48" className="absolute top-1/2 left-1/2 w-[clamp(48px,5.4vw,92px)] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_4px_10px_rgb(0_0_0/.45)] transition-transform group-hover/card:scale-110" aria-hidden><rect width="68" height="48" rx="13" fill="#e4261b" /><path d="M27 14v20l18-10z" fill="#fff" /></svg>
            <span className="absolute right-2 bottom-2 rounded-[4px] bg-black/85 px-1.5 text-[clamp(13px,1vw,17px)] leading-[1.5] font-semibold text-white">Story, 40 sec</span>
          </button>
          <h2 className="mt-[3.2%] text-[clamp(20px,2.05vw,36px)] leading-[1.06] font-extrabold tight">{idea.title}</h2>
        </div>
        <div className="flex flex-col">
          <p className="text-[clamp(19px,2.15vw,38px)] leading-[1.14] font-bold">{idea.line}</p>
          <p className="mt-[5%] text-[clamp(16px,1.4vw,25px)] leading-[1.38] text-ink/85 max-md:hidden">{idea.why}</p>
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-[5%]">
            <button onClick={() => onOpen(idea)} className="flex items-center gap-2.5 rounded bg-ink px-5 py-3 text-[17px] font-semibold text-white hover:bg-stamp">
              <svg width="13" height="15" viewBox="0 0 12 14" aria-hidden><path d="M0 0v14l12-7z" fill="currentColor" /></svg>
              Listen to the story
            </button>
            <p className="text-[17px] leading-tight font-semibold">About {rupees(idea.cost)}</p>
          </div>
        </div>
      </div>
      {verdict && <Stamped key={verdict} v={verdict} />}
    </article>
  );
});

function Stamped({ v }: { v: Verdict }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.animate([{ transform: "rotate(-4deg) scale(2.3)", opacity: 0 }, { transform: "rotate(-13deg) scale(.95)", opacity: 1, offset: 0.7 }, { transform: "rotate(-12deg) scale(1)", opacity: 1 }], { duration: 210, easing: "cubic-bezier(.3,0,.2,1)" });
  }, []);
  return (
    <div
      ref={ref}
      role="status"
      className={`stamp-ink pointer-events-none absolute top-[52%] left-[60%] -rotate-12 rounded-md border-[6px] px-4 pt-1.5 pb-0.5 text-[clamp(34px,4.6vw,78px)] leading-none font-extrabold tight uppercase ${v === "yes" ? "border-yes text-yes" : "border-no text-no"}`}
    >
      {v === "yes" ? "Approved" : "Rejected"}
    </div>
  );
}

function Rubber({ v, on, onClick }: { v: Verdict; on: boolean; onClick: () => void }) {
  const yes = v === "yes";
  return (
    <button onClick={onClick} aria-pressed={on} className="group flex flex-col items-center">
      <svg viewBox="0 0 120 112" className={`w-[clamp(74px,8.4vw,140px)] drop-shadow-[0_12px_10px_rgb(0_0_0/.35)] transition-transform duration-100 group-hover:-translate-y-2 group-active:translate-y-1 ${on ? "translate-y-1" : ""}`} aria-hidden>
        <path d="M60 4c17 0 25 11 25 24 0 11-8 17-10 27-1 8 1 13 3 19H42c2-6 4-11 3-19-2-10-10-16-10-27C35 15 43 4 60 4z" fill="#8a4b22" />
        <path d="M46 15c3-5 9-7 14-7" stroke="#d99c66" strokeWidth="5" strokeLinecap="round" fill="none" />
        <rect x="10" y="72" width="100" height="22" rx="4" fill="#5f3115" />
        <rect x="14" y="94" width="92" height="12" rx="2" fill={yes ? "#1c7a4b" : "#c4281c"} />
      </svg>
      <span className={`mt-1 rounded px-3 py-1 text-[clamp(16px,1.35vw,22px)] font-bold text-white ${yes ? "bg-yes" : "bg-no"}`}>{yes ? "Approve" : "Reject"}</span>
    </button>
  );
}

/** what he decided so far, and the steel cupboard with the rest */
function LastFile({ innerRef, onOpen, onAlmirah }: { innerRef: React.Ref<HTMLDivElement>; onOpen: (i: Idea) => void; onAlmirah: () => void }) {
  const stamps = useFilm((s) => s.stamps);
  const yes = IDEAS.filter((i) => stamps[i.slug] === "yes").length;
  return (
    <div ref={innerRef} className="absolute inset-x-0 top-[4svh] bottom-[120px] flex items-center justify-center gap-[4vw] px-[5vw] max-md:flex-col" style={{ opacity: 0, visibility: "hidden" }}>
      <div className="w-full max-w-[600px] rounded-[3px] bg-sheet p-[clamp(18px,2.4vw,42px)] text-ink shadow-[0_30px_50px_rgb(0_0_0/.42)]">
        <h2 className="text-[clamp(28px,3.4vw,58px)] leading-[0.98] font-extrabold tight">{yes ? `${yes} approved.` : "Which one first?"}</h2>
        <ul className="mt-[2svh]">
          {IDEAS.map((i) => (
            <li key={i.slug}>
              <button onClick={() => onOpen(i)} className="flex w-full items-center justify-between gap-4 border-b border-ink/20 py-[1.1svh] text-left text-[clamp(16px,1.35vw,23px)] font-semibold hover:bg-ink/8">
                {i.short}
                <span className={`text-[.82em] font-bold ${stamps[i.slug] === "yes" ? "text-yes" : stamps[i.slug] === "no" ? "text-no" : "text-ink/45"}`}>{stamps[i.slug] === "yes" ? "Approved" : stamps[i.slug] === "no" ? "Rejected" : "Pending"}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <button onClick={onAlmirah} className="group relative h-[min(66svh,42vw)] w-[min(44svh,28vw)] rounded-[6px] bg-[linear-gradient(90deg,#5d7178,#7b9199_12%,#6b8189_49%,#4d6067_50%,#7b9199_52%,#67808a_90%,#526870)] text-white shadow-[0_30px_50px_rgb(0_0_0/.45)] transition-transform hover:-translate-y-1.5 max-md:h-[88px] max-md:w-full">
        <span aria-hidden className="absolute inset-x-[7%] top-[5%] bottom-[5%] rounded-[4px] border-2 border-black/25 max-md:hidden" />
        <span aria-hidden className="absolute top-[47%] left-[52.5%] h-[13%] w-[3.4%] rounded-full bg-[#d8dfe2] shadow-[0_3px_4px_rgb(0_0_0/.4)] max-md:hidden" />
        <span className="absolute inset-x-0 top-[13%] px-[8%] text-center max-md:top-1/2 max-md:-translate-y-1/2">
          <span className="block text-[clamp(26px,5.4vw,96px)] leading-[0.9] font-extrabold tight max-md:inline max-md:text-[30px]">{MORE.length} more</span>
          <span className="block text-[clamp(16px,1.5vw,26px)] leading-tight font-semibold max-md:ml-2 max-md:inline">ideas in the almirah</span>
        </span>
        <span className="absolute inset-x-[12%] bottom-[11%] rounded bg-white py-2.5 text-[clamp(16px,1.3vw,22px)] font-bold text-ink group-hover:bg-sub max-md:hidden">Open the almirah</span>
      </button>
    </div>
  );
}
