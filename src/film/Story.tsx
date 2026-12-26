"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Panel } from "@/components/sketch";
import { FRAMES } from "@/components/storyboards";
import { beatId, rupees, type Idea } from "@/content/ideas";
import { engine } from "./engine";
import { sound } from "./sound";
import { useFilm } from "./store";

/** A storyboard that tells itself: one big picture at a time, with a voice. */
export function Story({ idea, onClose }: { idea: Idea; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  const [on, setOn] = useState(false);
  const [over, setOver] = useState(false);
  const timer = useRef(0);
  const run = useRef(0);
  /** seconds into the line when it was paused, so it carries on from the same word */
  const left = useRef(0);
  const again = useRef<(i: number) => void>(() => {});
  const lang = useFilm((s) => s.lang);
  const verdict = useFilm((s) => s.stamps[idea.slug]);
  const stamp = useFilm((s) => s.stamp);
  const say = (i: number) => (lang === "en" ? idea.beats[i].en : idea.beats[i].hi);

  const stop = useCallback(() => {
    run.current += 1;
    window.clearTimeout(timer.current);
    left.current = sound.voiceAt(beatId(idea.slug, step)) ?? 0;
    sound.silence();
    setOn(false);
  }, [idea, step]);

  const tell = useCallback(
    (i: number, from = 0) => {
      const me = ++run.current;
      window.clearTimeout(timer.current);
      setStep(i);
      setOn(true);
      setOver(false);
      left.current = 0;
      sound.silence();
      sound.unlock();
      if (!from) sound.fx(idea.fx[i], 0.7);
      const id = beatId(idea.slug, i);
      const next = () => {
        if (run.current !== me) return;
        timer.current = window.setTimeout(() => {
          if (run.current !== me) return;
          if (i < 3) again.current(i + 1);
          else {
            setOn(false);
            setOver(true);
          }
        }, 420);
      };
      // give the opening sound a moment, then talk. Without a voice file, leave time to read.
      const begin = (tries: number) => {
        if (run.current !== me) return;
        if (!sound.ready(id) && tries < 20) timer.current = window.setTimeout(() => begin(tries + 1), 100);
        else if (sound.has(id)) sound.speak(id, () => from, next);
        else timer.current = window.setTimeout(next, 1200 + idea.beats[i].hi.length * 48);
      };
      timer.current = window.setTimeout(() => begin(0), from ? 0 : 380);
    },
    [idea],
  );

  useEffect(() => {
    again.current = tell;
  }, [tell]);

  useEffect(() => {
    const box = ref.current;
    box?.showModal();
    engine.away();
    engine.lock(true);
    sound.preload(idea.beats.map((_, i) => beatId(idea.slug, i)));
    // it was opened with a click, so it may start talking straight away
    const t = window.setTimeout(() => tell(0), 260);
    return () => {
      window.clearTimeout(t);
      run.current += 1;
      window.clearTimeout(timer.current);
      sound.silence();
      engine.lock(false);
      engine.back();
    };
  }, [idea, tell]);

  const leave = () => {
    sound.silence();
    onClose();
  };
  const mark = (v: "yes" | "no") => {
    sound.unlock();
    sound.fx("stamp", 1);
    stamp(idea.slug, v);
  };

  return (
    <dialog
      ref={ref}
      // quiet on the key press itself, not a few frames later when the box is gone
      onCancel={() => sound.silence()}
      onClose={leave}
      onClick={(e) => e.target === ref.current && leave()}
      onKeyDown={(e) => {
        if (e.key === " " && !(e.target as Element).closest("button:focus-visible")) {
          e.preventDefault();
          if (on) stop();
          else tell(over ? 0 : step, over ? 0 : left.current);
        } else if (e.key === "ArrowRight" && step < 3) tell(step + 1);
        else if (e.key === "ArrowLeft" && step > 0) tell(step - 1);
      }}
      aria-label={idea.title}
      className="m-auto h-[min(860px,95svh)] max-h-none w-[min(1420px,97vw)] max-w-none overflow-hidden rounded-[6px] bg-[#0d0b0d] text-white backdrop:bg-black/85 max-lg:h-auto max-lg:max-h-[95svh] max-lg:overflow-y-auto"
    >
      <div className="grid h-full lg:grid-cols-[minmax(0,1fr)_clamp(320px,29vw,440px)]">
        <div className="flex min-h-0 flex-col p-[clamp(12px,1.6vw,26px)]">
          <div key={step} className="shot relative min-h-0 flex-1 overflow-hidden rounded-[4px] bg-[#fffdf8] max-lg:aspect-[16/10] max-lg:flex-none">
            <div className={`drift size-full ${on ? "" : "[animation-play-state:paused]"}`}>
              <Panel label={idea.beats[step].en} className="size-full">{FRAMES[idea.slug][step]}</Panel>
            </div>
            <span className="absolute top-3 left-3 grid size-11 place-items-center rounded-full bg-[#1f1a24] text-[22px] font-extrabold">{step + 1}</span>
          </div>
          <p aria-live="polite" className="mt-3 grid min-h-[3.1em] place-items-center text-center text-balance text-[clamp(18px,1.75vw,29px)] leading-[1.3] font-medium text-sub">{say(step)}</p>
          <div className="mt-2 flex items-center gap-3">
            <button
              onClick={() => (on ? stop() : tell(over ? 0 : step, over ? 0 : left.current))}
              className="flex h-12 shrink-0 items-center gap-2.5 rounded bg-door px-5 text-[18px] font-bold hover:bg-[#c94433]"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden>{on ? <path d="M3 2h4v14H3zM11 2h4v14h-4z" /> : <path d="M3 1.500v15l13-7.500z" />}</svg>
              {on ? "Pause" : over ? "Again" : "Listen"}
            </button>
            {idea.beats.map((_, i) => (
              <button key={i} onClick={() => tell(i)} aria-label={`Shot ${i + 1}`} className="group flex h-12 flex-1 items-center">
                <span className={`h-[6px] w-full rounded-full group-hover:h-[10px] ${i < step || over ? "bg-[#e4482f]" : i === step ? "bg-[#ff9a86]" : "bg-white/25"}`} />
              </button>
            ))}
          </div>
        </div>

        <aside className="sheet-lines flex min-h-0 flex-col gap-4 overflow-y-auto bg-sheet p-[clamp(16px,1.6vw,26px)] text-ink">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-[clamp(22px,2vw,33px)] leading-[1.04] font-extrabold tight text-balance">{idea.title}</h2>
            <button onClick={leave} className="shrink-0 rounded border-2 border-ink px-3 py-1.5 text-[16px] font-semibold hover:bg-ink hover:text-white">Close</button>
          </div>
          <ol className="grid gap-1.5">
            {idea.beats.map((_, i) => (
              <li key={i}>
                <button onClick={() => tell(i)} aria-current={i === step} className={`flex w-full gap-3 rounded-[4px] px-2.5 py-2 text-left text-[clamp(15px,1.12vw,18px)] leading-[1.32] ${i === step ? "bg-[#ffe06b] font-semibold" : "hover:bg-ink/8"}`}>
                  <span className="font-extrabold tabular-nums">{i + 1}</span>
                  {say(i)}
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-auto grid gap-2 text-[clamp(15px,1.08vw,17px)] leading-[1.35]">
            <p><b>Why you.</b> {idea.why}</p>
            <p><b>The one rule.</b> {idea.rule}</p>
            <p><b>Cost.</b> About {rupees(idea.cost)}, my estimate.</p>
          </div>
          <div className="sticky bottom-[calc(-1*clamp(16px,1.6vw,26px))] -mx-2 flex gap-3 bg-sheet px-2 py-2.5">
            <button onClick={() => mark("yes")} aria-pressed={verdict === "yes"} className={`flex-1 rounded border-[3px] border-yes px-4 py-2.5 text-[18px] font-bold ${verdict === "yes" ? "bg-yes text-white" : "text-yes hover:bg-yes/12"}`}>{verdict === "yes" ? "Approved" : "Approve"}</button>
            <button onClick={() => mark("no")} aria-pressed={verdict === "no"} className={`flex-1 rounded border-[3px] border-no px-4 py-2.5 text-[18px] font-bold ${verdict === "no" ? "bg-no text-white" : "text-no hover:bg-no/12"}`}>{verdict === "no" ? "Rejected" : "Reject"}</button>
          </div>
        </aside>
      </div>
    </dialog>
  );
}
