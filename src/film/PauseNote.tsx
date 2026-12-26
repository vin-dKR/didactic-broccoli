"use client";

import type { ClipKey } from "@/content/clips";
import { useFilm } from "./store";

/** which way the arrow points: at a card under the note, over it, or to the right of it */
type Way = "down" | "up" | "right";
const ARROW: Record<Way, string> = {
  down: "M22 5v32M8 24l14 14 14-14",
  up: "M22 39V7M8 20L22 6l14 14",
  right: "M5 22h32M24 8l14 14-14 14",
};
const PLACE: Record<Way, string> = {
  down: "inset-x-0 bottom-full mb-[1vw] flex-col items-end",
  up: "inset-x-0 top-full mt-[1vw] flex-col-reverse items-end",
  right: "right-full mr-[1.1vw] w-max -translate-y-1/2 items-center gap-[.35em]",
};

/** Whoever pauses is already curious. This gives them one reason to press play, and shows them where.
    It goes inside the box that holds the cards, before the cards, and is only there while the film rests. */
export function PauseNote({ way, a, b, more, clip, href, shade = true, className = "", arrow = "" }: { way: Way; a: string; b: string; more: string; clip?: ClipKey; href?: string; shade?: boolean; className?: string; arrow?: string }) {
  const paused = useFilm((s) => !s.playing);
  const set = useFilm((s) => s.set);
  const open = () => (clip ? set({ clip }) : window.open(href, "_blank", "noreferrer"));
  return (
    <div data-note className={`pointer-events-none absolute flex max-md:hidden ${PLACE[way]} ${className}`} style={{ fontSize: "clamp(23px, min(3.3vw, var(--fh) * .074), 62px)" }}>
      {/* the picture goes dark behind the words, never in front of the cards */}
      {shade && <div aria-hidden className={`absolute top-1/2 left-1/2 h-[100svh] w-[62vw] -translate-1/2 bg-[radial-gradient(closest-side,rgb(6_3_6/.92),rgb(6_3_6/.66)_52%,transparent)] transition-opacity duration-300 ${paused ? "" : "opacity-0"}`} />}
      {/* the card is the real button; this is only a bigger target for the mouse */}
      <button type="button" tabIndex={-1} aria-hidden={!paused} onClick={open} className={`relative cursor-pointer text-right whitespace-nowrap transition-[opacity,translate] duration-300 ${paused ? "pointer-events-auto" : "translate-y-2 opacity-0"}`}>
        <span className="font-hand block leading-[0.95] font-bold text-sub">{a}<br />{b}</span>
        <span className="mt-[.22em] block text-[max(14px,.38em)] leading-[1.25] font-medium text-white">{more}</span>
      </button>
      <svg viewBox="0 0 44 44" aria-hidden className={`restless relative w-[.8em] shrink-0 transition-opacity duration-300 ${way === "right" ? "animate-[point-x_1.1s_ease-in-out_infinite]" : "my-[.12em] animate-[point_1.1s_ease-in-out_infinite]"} ${arrow || (way === "right" ? "" : "self-center")} ${paused ? "" : "opacity-0"}`} fill="none" stroke="var(--color-sub)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d={ARROW[way]} />
      </svg>
    </div>
  );
}
