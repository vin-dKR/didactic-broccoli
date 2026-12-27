"use client";

import { useState } from "react";
import { create } from "zustand";
import { CONTACT } from "@/content/contact";

const usePicks = create<{ picks: Record<number, string> }>(() => ({ picks: {} }));
const toggle = (no: number, title: string) =>
  usePicks.setState(({ picks }) => {
    const next = { ...picks };
    if (no in next) delete next[no];
    else next[no] = title;
    return { picks: next };
  });

const Box = ({ on }: { on: boolean }) => (
  <span className={`grid size-7 shrink-0 place-items-center rounded-md border-[2.5px] border-[#17110f] ${on ? "bg-[#b8432a]" : "bg-white"}`}>
    {on && <svg viewBox="0 0 24 24" className="w-5" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 13l6 6L20 6" /></svg>}
  </span>
);

/** the button under a big idea */
export function Tick({ no, title }: { no: number; title: string }) {
  const on = usePicks((s) => no in s.picks);
  return (
    <button onClick={() => toggle(no, title)} aria-pressed={on} className="mt-4 flex w-full cursor-pointer items-center gap-3 rounded-lg border-[2.5px] border-[#17110f] bg-white px-4 py-2.5 text-left text-[18px] font-bold hover:bg-[#fff8ec] sm:w-auto">
      <Box on={on} /> {on ? "Picked" : "I like this one"}
    </button>
  );
}

/** one line of the long list. On a phone the details open with a tap. */
export function Row({ no, title, what, cost }: { no: number; title: string; what: string; cost: number }) {
  const on = usePicks((s) => no in s.picks);
  const [open, setOpen] = useState(false);
  return (
    <li className="flex gap-3 border-t border-[#17110f]/25 py-3.5">
      <button onClick={() => toggle(no, title)} aria-pressed={on} aria-label={`Pick ${no}: ${title}`} className="-m-2 h-fit cursor-pointer p-2"><Box on={on} /></button>
      <div className="min-w-0 flex-1">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full cursor-pointer items-start gap-3 text-left text-[18.5px] leading-[1.3] font-bold lg:pointer-events-none">
          <span className="flex-1"><span className="tabular-nums">{no}.</span> {title}</span>
          <svg viewBox="0 0 24 24" className={`mt-0.5 w-5 shrink-0 transition-transform lg:hidden ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 9l7 7l7 -7" /></svg>
        </button>
        <p className={`mt-1 text-[17px] leading-[1.45] ${open ? "" : "hidden lg:block"}`}>{what} <span className="whitespace-nowrap text-[#6b4d36]">About ₹{cost.toLocaleString("en-IN")}.</span></p>
      </div>
    </li>
  );
}

/** appears once something is picked, and sends the choice in one tap */
export function Send() {
  const picks = usePicks((s) => s.picks);
  const list = Object.entries(picks);
  if (!list.length) return null;
  const text = `Vinod, I like ${list.length === 1 ? "this one" : "these"}:\n${list.map(([no, title]) => `${no}. ${title}`).join("\n")}`;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t-[3px] border-[#e9ab3a] bg-[#17110f] text-[#f4e8d4]">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))] sm:px-8">
        <p className="text-[18px] font-bold" aria-live="polite">{list.length} picked</p>
        <a href={`https://wa.me/${CONTACT.phone}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className="rounded-lg bg-[#e9ab3a] px-5 py-3 text-[18px] leading-none font-bold text-[#17110f] hover:bg-[#f6c15a]">Send on WhatsApp</a>
      </div>
    </div>
  );
}
