"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { IDEAS, KILLED, rupees, type Idea } from "@/content/ideas";
import { KINDS, MORE, type Kind } from "@/content/more-ideas";
import { engine } from "./engine";
import { sound } from "./sound";
import { useFilm, type Verdict } from "./store";

type Row = { id: string; no: number; title: string; what: string; cost: number; kind: Kind | "story"; idea?: Idea };
const ROWS: Row[] = [
  ...IDEAS.map((i): Row => ({ id: i.slug, no: i.no, title: i.title, what: i.line, cost: i.cost, kind: "story", idea: i })),
  ...MORE.map((m, i): Row => ({ id: m.id, no: IDEAS.length + i + 1, title: m.title, what: m.what, cost: m.cost, kind: m.kind })),
];
const TABS = ["All", ...Object.keys(KINDS), "Approved"] as const;
type Tab = (typeof TABS)[number];

/** Every idea in one cupboard, so the weak ones can be thrown out. */
export function Almirah({ onClose, onStory }: { onClose: () => void; onStory: (i: Idea) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState<Tab>("All");
  const [copied, setCopied] = useState(false);
  const stamps = useFilm((s) => s.stamps);
  const stamp = useFilm((s) => s.stamp);

  useEffect(() => {
    ref.current?.showModal();
    engine.away();
    engine.lock(true);
    return () => {
      engine.lock(false);
      engine.back();
    };
  }, []);

  const approved = ROWS.filter((r) => stamps[r.id] === "yes");
  const rows = useMemo(() => (tab === "All" ? ROWS : tab === "Approved" ? ROWS.filter((r) => stamps[r.id] === "yes") : ROWS.filter((r) => r.kind === tab)), [tab, stamps]);
  const mark = (id: string, v: Verdict) => {
    sound.unlock();
    sound.fx("stamp", 0.9);
    stamp(id, v);
  };

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label="All the ideas" className="m-auto h-[94svh] max-h-none w-[min(1420px,97vw)] max-w-none overflow-hidden rounded-[6px] bg-[#5b6f77] p-[10px] text-ink backdrop:bg-black/80">
      <div className="flex h-full flex-col bg-sheet">
        <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b-2 border-ink/20 px-[clamp(16px,2vw,32px)] py-4">
          <h2 className="text-[clamp(24px,2.5vw,42px)] leading-none font-extrabold tight">{ROWS.length} ideas. Keep the good ones.</h2>
          <div className="flex gap-2">
            {approved.length > 0 && (
              <button
                onClick={() => navigator.clipboard.writeText(approved.map((r) => `${r.no}. ${r.title} (about ${rupees(r.cost)})`).join("\n")).then(() => setCopied(true), () => {})}
                className="rounded bg-yes px-4 py-2 text-[16px] font-bold text-white hover:brightness-110"
              >
                {copied ? "Copied" : `Copy the ${approved.length} approved`}
              </button>
            )}
            <button onClick={onClose} className="rounded border-2 border-ink px-4 py-2 text-[16px] font-semibold hover:bg-ink hover:text-white">Close</button>
          </div>
          <div className="flex w-full flex-wrap gap-2" role="tablist">
            {TABS.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`rounded-full border-2 px-4 py-1.5 text-[16px] font-semibold ${tab === t ? "border-ink bg-ink text-white" : "border-ink/30 hover:border-ink"}`}>
                {t === "All" || t === "Approved" ? t : KINDS[t as Kind].name}
                {t === "Approved" && ` ${approved.length}`}
              </button>
            ))}
          </div>
        </header>
        <ul className="grid flex-1 content-start gap-3 overflow-y-auto overscroll-contain p-[clamp(12px,1.6vw,26px)] md:grid-cols-2 xl:grid-cols-3">
          {rows.map((r) => {
            const v = stamps[r.id];
            return (
              <li key={r.id} className={`flex flex-col rounded-[4px] border-l-[7px] bg-white p-4 shadow-[0_3px_8px_rgb(0_0_0/.12)] ${v === "no" ? "opacity-45" : ""}`} style={{ borderColor: r.kind === "story" ? "#43399b" : KINDS[r.kind].c }}>
                <h3 className="text-[clamp(18px,1.32vw,22px)] leading-[1.14] font-extrabold tight text-balance">
                  <span className="mr-1.5 text-ink/45 tabular-nums">{r.no}</span>
                  {r.title}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.42]">{r.what}</p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
                  <span className="mr-auto text-[16px] font-bold">{rupees(r.cost)}</span>
                  {r.idea && <button onClick={() => onStory(r.idea!)} className="rounded bg-stamp px-3 py-1.5 text-[15px] font-bold text-white hover:brightness-110">Listen</button>}
                  <button onClick={() => mark(r.id, "yes")} aria-pressed={v === "yes"} className={`rounded border-2 border-yes px-3 py-1 text-[15px] font-bold ${v === "yes" ? "bg-yes text-white" : "text-yes hover:bg-yes/12"}`}>{v === "yes" ? "Approved" : "Approve"}</button>
                  <button onClick={() => mark(r.id, "no")} aria-pressed={v === "no"} className={`rounded border-2 border-no px-3 py-1 text-[15px] font-bold ${v === "no" ? "bg-no text-white" : "text-no hover:bg-no/12"}`}>{v === "no" ? "Rejected" : "Reject"}</button>
                </div>
              </li>
            );
          })}
          {rows.length === 0 && <li className="p-6 text-[18px]">Nothing approved yet. Be kind.</li>}
          {tab === "All" && (
            <li className="rounded-[4px] border-2 border-dashed border-ink/35 p-4">
              <h3 className="text-[19px] font-extrabold tight">Rejected before they reached you</h3>
              {KILLED.map(([t, why]) => (
                <p key={t} className="mt-2 text-[15.5px] leading-[1.35]"><span className="font-semibold line-through decoration-no decoration-2">{t}</span> {why}</p>
              ))}
            </li>
          )}
        </ul>
      </div>
    </dialog>
  );
}
