"use client";

import type { ReactNode } from "react";
import { CLIPS, thumbOf, type ClipKey } from "@/content/clips";
import { useFilm } from "./store";

const shell = "group/card relative block overflow-hidden rounded-[7px] bg-[#0d0b0d] text-left text-white shadow-[0_12px_28px_rgb(0_0_0/.55)] ring-2 ring-white/80 transition-transform duration-200 hover:scale-[1.04] focus-visible:scale-[1.04]";

const PlayMark = () => (
  <span className="absolute inset-0 grid place-items-center">
    <svg viewBox="0 0 68 48" className="w-[clamp(38px,3.7vw,68px)] drop-shadow-[0_3px_8px_rgb(0_0_0/.5)] transition-transform duration-200 group-hover/card:scale-110" aria-hidden>
      <rect width="68" height="48" rx="13" fill="#e4261b" />
      <path d="M27 14v20l18-10z" fill="#fff" />
    </svg>
  </span>
);
const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

/** Looks like a video, because it is one. Opens the clip player at the right second. */
export function VideoCard({ clip: k, label, className = "" }: { clip: ClipKey; label?: string; className?: string }) {
  const set = useFilm((s) => s.set);
  const clip: (typeof CLIPS)[ClipKey] & { tall?: boolean } = CLIPS[k];
  const secs = clip.segs.reduce((a, [s, e]) => a + e - s, 0);
  return (
    <button data-card onClick={() => set({ clip: k })} className={`${shell} ${className}`} aria-label={`Play: ${label ?? clip.title}`}>
      <span className={`relative block ${clip.tall ? "aspect-[9/16]" : "aspect-video"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumbOf(clip)} alt="" className="absolute inset-0 size-full object-cover" />
        <PlayMark />
        <span className="absolute right-1.5 bottom-1.5 rounded-[4px] bg-black/85 px-1.5 text-[clamp(12px,.95vw,16px)] leading-[1.5] font-semibold tabular-nums">{time(secs)}</span>
      </span>
      <span className="block px-2.5 py-1.5 text-[clamp(14px,1.08vw,19px)] leading-[1.2] font-semibold">{label ?? clip.title}</span>
    </button>
  );
}

/** the same card for things that live somewhere else */
export function LinkCard({ href, label, children, className = "" }: { href: string; label: string; children: ReactNode; className?: string }) {
  return (
    <a data-card href={href} target="_blank" rel="noreferrer" className={`${shell} ${className}`}>
      <span className="relative block aspect-video overflow-hidden">{children}</span>
      <span className="flex items-center justify-between gap-2 px-2.5 py-1.5 text-[clamp(14px,1.08vw,19px)] leading-[1.2] font-semibold">
        {label}
        <svg viewBox="0 0 16 16" className="w-[.8em] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M5 2h9v9M14 2L3 13" /></svg>
      </span>
    </a>
  );
}
