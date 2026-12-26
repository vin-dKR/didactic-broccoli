"use client";

import { useEffect, useRef, useState } from "react";
import { CLIPS, CLIP_ORDER, thumbOf, watchUrl, type Clip } from "@/content/clips";
import { engine } from "./engine";
import { useFilm } from "./store";

type YTPlayer = {
  getCurrentTime(): number;
  seekTo(s: number, allow: boolean): void;
  playVideo(): void;
  pauseVideo(): void;
  destroy(): void;
};
type YTApi = { Player: new (el: HTMLElement, opts: object) => YTPlayer };
declare global {
  interface Window {
    YT?: YTApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let api: Promise<YTApi> | null = null;
function loadApi() {
  api ??= new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT);
    window.onYouTubeIframeAPIReady = () => resolve(window.YT!);
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    // no network right now: forget this try, so the next click starts a new one
    s.onerror = () => {
      api = null;
      s.remove();
    };
    document.head.append(s);
  });
  return api;
}

export function ClipPlayer() {
  const key = useFilm((s) => s.clip);
  const entered = useFilm((s) => s.entered);
  // fetch YouTube's player while the opening runs, so the first clip starts sooner
  useEffect(() => {
    if (!entered) return;
    const t = window.setTimeout(loadApi, 4000);
    return () => window.clearTimeout(t);
  }, [entered]);
  // the film waits while a clip is open, and carries on when it closes
  const open = !!key;
  useEffect(() => {
    if (!open) return;
    engine.away();
    engine.lock(true);
    return () => {
      engine.lock(false);
      engine.back();
    };
  }, [open]);
  return key ? <Projector key={key} clip={CLIPS[key]} next={CLIP_ORDER[(CLIP_ORDER.indexOf(key) + 1) % CLIP_ORDER.length]} /> : null;
}

function Projector({ clip, next }: { clip: Clip; next: (typeof CLIP_ORDER)[number] }) {
  const set = useFilm((s) => s.set);
  const mount = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const seg = useRef(0);
  const fill = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<"loading" | "playing" | "over" | "stuck" | "offline">("loading");
  const total = clip.segs.reduce((a, [s, e]) => a + e - s, 0);

  useEffect(() => {
    dialog.current?.showModal();
    let dead = false;
    let poll = 0;
    let slow = 0;
    // if nothing is moving by then, say so and hand over YouTube's own play button
    const giveIt = (ms: number) => {
      window.clearTimeout(slow);
      slow = window.setTimeout(() => setState((s) => (s === "over" ? s : player.current ? "stuck" : "offline")), ms);
    };
    giveIt(8000);
    loadApi().then((YT) => {
      if (dead || !mount.current) return;
      const el = document.createElement("div");
      mount.current.append(el);
      player.current = new YT.Player(el, {
        width: "100%",
        height: "100%",
        videoId: clip.id,
        playerVars: { autoplay: 1, start: Math.floor(clip.segs[0][0]), controls: 0, rel: 0, playsinline: 1, iv_load_policy: 3, disablekb: 1 },
        events: {
          // `start` has already put it on the right second; seeking again would restart the buffering
          onReady: (e: { target: YTPlayer }) => e.target.playVideo(),
          onStateChange: (e: { data: number }) => {
            if (e.data === 1) {
              window.clearTimeout(slow);
              setState("playing");
            }
            if (e.data === 3) giveIt(15000); // buffering, so it is probably on its way
          },
          onError: () => setState("stuck"),
        },
      });
      poll = window.setInterval(() => {
        const p = player.current;
        if (!p?.getCurrentTime) return;
        const t = p.getCurrentTime();
        const [s, e] = clip.segs[seg.current];
        const before = clip.segs.slice(0, seg.current).reduce((a, [x, y]) => a + y - x, 0);
        if (fill.current) fill.current.style.transform = `scaleX(${Math.min(1, Math.max(0, (before + t - s) / total))})`;
        if (t < e) return;
        if (seg.current < clip.segs.length - 1) {
          seg.current += 1;
          p.seekTo(clip.segs[seg.current][0], true);
        } else {
          window.clearTimeout(slow);
          p.pauseVideo();
          setState("over");
        }
      }, 120);
    });
    return () => {
      dead = true;
      window.clearInterval(poll);
      window.clearTimeout(slow);
      player.current?.destroy?.();
      player.current = null;
    };
  }, [clip, total]);

  const close = () => set({ clip: null });
  const replay = () => {
    seg.current = 0;
    player.current?.seekTo(clip.segs[0][0], true);
    player.current?.playVideo();
    setState("playing");
  };

  return (
    <dialog
      ref={dialog}
      onClose={close}
      onClick={(e) => e.target === dialog.current && close()}
      className="m-auto max-h-none w-[min(1180px,94vw)] max-w-none bg-transparent text-bone backdrop:bg-black/92"
      aria-label={clip.title}
    >
      <div className={`relative mx-auto overflow-hidden bg-black ${clip.tall ? "aspect-[9/16] h-[min(74svh,820px)]" : "aspect-video max-h-[74svh] w-full"}`}>
        <div ref={mount} className={`absolute inset-0 [&>iframe]:size-full ${state === "stuck" ? "" : "pointer-events-none"}`} />
        {state === "loading" && (
          <div className="absolute inset-0 grid place-items-center bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumbOf(clip)} alt="" className="absolute inset-0 size-full object-cover opacity-45" />
            <p className="relative rounded bg-black/70 px-4 py-2 text-[17px]">Threading the projector…</p>
          </div>
        )}
        {state === "over" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-black/95 px-6 text-center">
            <p className="text-[clamp(22px,2.6vw,36px)] leading-tight font-semibold">That was the best bit.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={watchUrl(clip)} target="_blank" rel="noreferrer" className="rounded bg-door px-5 py-3 text-[17px] font-semibold hover:bg-[#c94433]">
                Watch the full video
              </a>
              <button onClick={() => set({ clip: next })} className="rounded border border-white/30 px-5 py-3 text-[17px] hover:bg-white/10">
                Next: {CLIPS[next].title}
              </button>
              <button onClick={replay} className="rounded border border-white/30 px-5 py-3 text-[17px] hover:bg-white/10">
                Again
              </button>
            </div>
          </div>
        )}
        {state === "stuck" && <p className="absolute inset-x-0 bottom-0 bg-black/85 px-5 py-3 text-center text-[16px]">Projector jam. Press play above, or open it on YouTube below.</p>}
        {state === "offline" && <p className="absolute inset-0 grid place-items-center px-6 text-center text-[17px]">Projector jam. YouTube isn&apos;t loading here, so open the full video below.</p>}
        <span ref={fill} className="absolute inset-x-0 bottom-0 h-1 origin-left bg-door" style={{ transform: "scaleX(0)" }} />
      </div>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
        <div>
          <p className="text-[21px] leading-tight font-semibold">{clip.title}</p>
          <p className="mt-1 text-[16px] text-bone/70">{clip.note}</p>
        </div>
        <div className="flex gap-2">
          <a href={watchUrl(clip)} target="_blank" rel="noreferrer" className="rounded border border-white/25 px-4 py-2.5 text-[16px] hover:bg-white/10">
            Full video on YouTube
          </a>
          <button onClick={close} className="rounded border border-white/25 px-4 py-2.5 text-[16px] hover:bg-white/10">
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
