"use client";

import { useEffect, useRef, useState } from "react";
import { CLIPS, CLIP_ORDER, thumbOf } from "@/content/clips";
import { engine } from "./engine";
import { CHAPTERS, SCENES, TOTAL_DUR, clock, indexOf } from "./scenes";
import { sound } from "./sound";
import { useFilm } from "./store";

/** The engine slides these in and out with the film, never on their own. */
export function Bars() {
  const base = "pointer-events-none fixed inset-x-0 z-20 bg-black will-change-transform max-md:hidden";
  const open = { transform: "scaleY(0)" };
  return (
    <>
      <div data-cinema aria-hidden className={`${base} top-0 h-(--ft) origin-top`} style={open} />
      <div data-cinema aria-hidden className={`${base} bottom-0 h-(--fb) origin-bottom`} style={open} />
    </>
  );
}

export function Subtitles() {
  const line = useFilm((s) => s.line);
  const lang = useFilm((s) => s.lang);
  // a box behind the words wherever there is no black bar to write on
  const boxed = useFilm((s) => {
    const b = SCENES[indexOf(s.scene)]?.bars;
    return b === 0 || (Array.isArray(b) && b[1] === 0);
  });
  const text = line && lang !== "off" ? line[lang] : "";
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[60px] z-30 flex justify-center px-6">
      <p
        aria-live="polite"
        className={`max-w-[33em] text-center text-balance text-[clamp(17px,1.7vw,29px)] leading-[1.28] font-medium text-sub transition-opacity duration-100 ${text ? "opacity-100" : "opacity-0"} ${
          boxed ? "leading-[1.62]" : "[text-shadow:0_2px_3px_#000,0_0_12px_#000]"
        }`}
      >
        {/* over a full picture the words get a box, one per line, like YouTube's own captions */}
        <span className={boxed ? "rounded-[3px] bg-black/85 box-decoration-clone px-[.6em] py-[.22em]" : ""}>{text}</span>
      </p>
    </div>
  );
}

function ClipMenu({ onClose }: { onClose: () => void }) {
  const set = useFilm((s) => s.set);
  return (
    <div className="absolute right-3 bottom-[56px] w-[min(460px,calc(100vw-24px))] rounded-md border border-white/15 bg-[#141011] p-2 shadow-2xl">
      <p className="px-3 pt-2 pb-1 text-[15px] text-bone/70">Only the best bits. Each one opens at the right second.</p>
      <ul className="max-h-[56vh] overflow-y-auto overscroll-contain">
        {CLIP_ORDER.map((k) => (
          <li key={k}>
            <button
              className="flex w-full items-center gap-4 rounded px-3 py-1.5 text-left hover:bg-white/10"
              onClick={() => {
                set({ clip: k });
                onClose();
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumbOf(CLIPS[k])} alt="" width={96} height={54} loading="lazy" className="h-[54px] w-[96px] shrink-0 rounded-[3px] object-cover" />
              <span className="min-w-0">
                <span className="block text-[17px] leading-tight font-medium">{CLIPS[k].title}</span>
                <span className="block text-[14px] text-bone/65">
                  {CLIPS[k].kind}, {CLIPS[k].year}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const btn = "flex h-11 min-w-11 items-center justify-center gap-2 rounded px-2.5 text-[15px] text-bone/90 hover:bg-white/15 hover:text-white";
const CAPTIONS = { hi: "Hinglish", en: "English", off: "Off" } as const;
const NEXT = { hi: "en", en: "off", off: "hi" } as const;

function toggleFull() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.().catch(() => {});
}
function toggleMute() {
  const muted = !useFilm.getState().muted;
  useFilm.getState().set({ muted });
  sound.mute(muted);
}
/** a mouse click must not leave the button focused, or the next space bar would press it again */
const letGo = (e: React.MouseEvent<HTMLButtonElement>) => e.detail > 0 && e.currentTarget.blur();

/** the little sign in the middle that says yes, I heard the space bar */
function Flash({ playing }: { playing: boolean }) {
  const first = useRef(true);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (document.querySelector("dialog[open]")) return;
    box.current?.animate([{ opacity: 0.95, transform: "scale(.8)" }, { opacity: 0, transform: "scale(1.35)" }], { duration: 520, easing: "ease-out" });
  }, [playing]);
  return (
    <div className="pointer-events-none fixed inset-0 z-30 grid place-items-center" aria-hidden>
      <div ref={box} className="grid size-24 place-items-center rounded-full bg-black/65 opacity-0">
        <svg width="40" height="40" viewBox="0 0 18 18" fill="#fff">{playing ? <path d="M4 1.500v15l12-7.500z" /> : <path d="M3 2h4v14H3zM11 2h4v14h-4z" />}</svg>
      </div>
    </div>
  );
}

export function Player() {
  const entered = useFilm((s) => s.entered);
  const playing = useFilm((s) => s.playing);
  const lang = useFilm((s) => s.lang);
  const muted = useFilm((s) => s.muted);
  const set = useFilm((s) => s.set);
  const [menu, setMenu] = useState(false);
  const [full, setFull] = useState(false);
  const [idle, setIdle] = useState(false);
  const time = useRef<HTMLSpanElement>(null);
  const fills = useRef<(HTMLSpanElement | null)[]>([]);

  // four times a second is plenty for a clock and a thin red line
  useEffect(() => {
    let shown = -1;
    return engine.onTime((sec) => {
      const k = Math.round(sec * 4);
      if (k === shown) return;
      shown = k;
      if (time.current) time.current.textContent = `${clock(sec)} / ${clock(TOTAL_DUR)}`;
      CHAPTERS.forEach((c, i) => {
        const el = fills.current[i];
        if (el) el.style.transform = `scaleX(${Math.min(1, Math.max(0, (sec - c.from) / c.dur)).toFixed(3)})`;
      });
    });
  }, []);

  // while it plays, the controls and the cursor leave the cinema
  useEffect(() => {
    let t = 0;
    const wake = () => {
      setIdle(false);
      window.clearTimeout(t);
      if (playing && !menu) t = window.setTimeout(() => setIdle(true), 2400);
    };
    wake();
    window.addEventListener("pointermove", wake);
    window.addEventListener("keydown", wake);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("keydown", wake);
    };
  }, [playing, menu]);
  useEffect(() => {
    document.documentElement.style.cursor = idle ? "none" : "";
  }, [idle]);

  useEffect(() => {
    const onFull = () => setFull(!!document.fullscreenElement);
    const onKey = (e: KeyboardEvent) => {
      const s = useFilm.getState();
      if (!s.entered || e.metaKey || e.ctrlKey || e.altKey || document.querySelector("dialog[open]")) return;
      const el = document.activeElement;
      if (el instanceof HTMLElement && el.closest("input,textarea,select")) return;
      const chapter = (dir: 1 | -1) => {
        const i = CHAPTERS.findLastIndex((c) => c.from <= engine.seconds + 0.05);
        const j = dir > 0 ? i + 1 : engine.seconds - CHAPTERS[i].from > 2 ? i : i - 1;
        if (CHAPTERS[j]) engine.goTo(CHAPTERS[j].id);
      };
      const key = e.key.toLowerCase();
      if (key === " " || key === "k") {
        // someone moving by keyboard is pressing the button they are on
        if (key === " " && el instanceof HTMLElement && el !== document.body && el.matches("button:focus-visible,a:focus-visible")) return;
        e.preventDefault();
        if (!e.repeat) engine.toggle();
      } else if (key === "arrowright") {
        if (e.shiftKey) chapter(1);
        else engine.seek(engine.seconds + 5);
      } else if (key === "arrowleft") {
        if (e.shiftKey) chapter(-1);
        else engine.seek(engine.seconds - 5);
      } else if (key === "f") toggleFull();
      else if (key === "m") toggleMute();
      else if (key === "c") s.set({ lang: NEXT[s.lang] });
      else if (/^(arrowup|arrowdown|pageup|pagedown|home|end)$/.test(key)) engine.scrub();
    };
    document.addEventListener("fullscreenchange", onFull);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("fullscreenchange", onFull);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const hidden = !entered || idle;
  return (
    <>
      <Flash playing={playing} />
      <div
        className={`fixed inset-x-0 bottom-0 z-40 flex h-[58px] items-end gap-1 bg-linear-to-t from-black via-black/75 to-transparent px-2 pb-1 transition-opacity duration-300 ${hidden ? "pointer-events-none opacity-0" : "opacity-100"}`}
        inert={!entered}
      >
        <button
          className={playing ? btn : "flex h-11 items-center gap-2 rounded bg-door px-4 text-[16px] font-bold text-white hover:bg-[#c94433]"}
          onClick={(e) => {
            letGo(e);
            engine.toggle();
          }}
          aria-label={playing ? "Pause" : "Play the film"}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden>
            {playing ? <path d="M3 2h4v14H3zM11 2h4v14h-4z" /> : <path d="M3 1.500v15l13-7.500z" />}
          </svg>
          {!playing && "Play"}
        </button>
        <button className={btn} onClick={(e) => { letGo(e); toggleMute(); }} aria-label={muted ? "Turn the sound on" : "Turn the sound off"} aria-pressed={muted}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />
            {muted ? <path d="M17 9.500l5 5M22 9.500l-5 5" /> : <path d="M16.500 9a4 4 0 0 1 0 6M19.500 6.500a8 8 0 0 1 0 11" />}
          </svg>
        </button>
        <span ref={time} className="hidden h-11 w-[96px] shrink-0 items-center justify-center text-[14px] text-bone/80 tabular-nums sm:flex" />
        <div className="flex h-11 flex-1 items-center gap-[3px]">
          {CHAPTERS.map((c, i) => (
            <button
              key={c.id}
              className="group relative flex h-11 items-center"
              style={{ flex: c.dur }}
              onClick={(e) => {
                letGo(e);
                // a click lands where you clicked; a key press goes to the start of the chapter
                const r = e.currentTarget.getBoundingClientRect();
                engine.seek(c.from + (e.detail > 0 ? ((e.clientX - r.left) / r.width) * c.dur : 0.01));
              }}
              aria-label={`Go to ${c.label}`}
            >
              <span className="relative block h-[4px] w-full overflow-hidden rounded-full bg-white/30 transition-[height] group-hover:h-[8px]">
                <span
                  ref={(el) => {
                    fills.current[i] = el;
                  }}
                  className="absolute inset-0 origin-left bg-[#e4482f]"
                  style={{ transform: "scaleX(0)" }}
                />
              </span>
              <span className="pointer-events-none absolute bottom-[38px] left-1/2 -translate-x-1/2 rounded bg-black px-2 py-1 text-[14px] whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">{c.label}</span>
            </button>
          ))}
        </div>
        <button className={btn} onClick={(e) => { letGo(e); setMenu((m) => !m); }} aria-expanded={menu}>
          Clips
        </button>
        <button className={btn} onClick={(e) => { letGo(e); set({ lang: NEXT[lang] }); }} aria-label={`Captions: ${CAPTIONS[lang]}. Switch.`}>
          <span className={`rounded-[3px] border border-current px-1 text-[12px] leading-[17px] ${lang === "off" ? "opacity-50" : ""}`}>CC</span>
          <span className="hidden w-[60px] text-left md:inline">{CAPTIONS[lang]}</span>
        </button>
        <button className={`${btn} hidden sm:flex`} onClick={(e) => { letGo(e); toggleFull(); }} aria-label={full ? "Leave full screen" : "Full screen"}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            {full ? <path d="M7 2v5H2M11 2v5h5M7 16v-5H2M11 16v-5h5" /> : <path d="M2 7V2h5M16 7V2h-5M2 11v5h5M16 11v5h-5" />}
          </svg>
        </button>
        {menu && <ClipMenu onClose={() => setMenu(false)} />}
      </div>
    </>
  );
}
