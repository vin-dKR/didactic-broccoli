"use client";

import { useRef, type ReactNode } from "react";
import { SPEED, STREAMS } from "@/content/audit";
import type { ClipKey } from "@/content/clips";
import type { Mark } from "../engine";
import { strip } from "../frames";
import { Scene } from "../Scene";
import { sound } from "../sound";
import { PauseNote } from "../PauseNote";
import { useFilm } from "../store";
import { LinkCard, VideoCard } from "../VideoCard";

type TakeProps = {
  id: string;
  year: string;
  a: string;
  b: string;
  /** when the second line lands and the video cards slide in */
  late: number;
  img?: string;
  /** where the picture is anchored when it is cropped */
  pos?: string;
  bg?: ReactNode;
  buttons?: [ClipKey, string][];
  cards?: ReactNode;
  cardsClass?: string;
  /** what the cards say when the film is paused */
  note?: ReactNode;
  marks?: Mark[];
  onProgress?: (p: number, live: boolean) => void;
};

/** how wide the video cards are, so that a pile of them always fits inside the picture */
const TWO = "w-[clamp(150px,18.5vw,350px)]";
const THREE = "w-[clamp(120px,min(15.5vw,(var(--fh)_-_2.6vw_-_24px)_*_.59_-_55px),300px)]";

function Take({ id, year, a, b, late, img, pos, bg, buttons, cards, cardsClass = TWO, note, marks = [], onProgress }: TakeProps) {
  const set = useFilm((s) => s.set);
  const pic = useRef<HTMLImageElement>(null);
  return (
    <Scene
      id={id}
      marks={[[0.005, "whoosh", 0.45], [late, "drum", 0.75], [late + 0.03, "swish", 0.5], ...marks]}
      onProgress={(p, live) => {
        if (pic.current) pic.current.style.transform = `scale(${(1.01 + p * 0.07).toFixed(4)})`;
        onProgress?.(p, live);
      }}
      build={(tl, q) => {
        tl.fromTo(q("[data-a]"), { opacity: 0, x: -36 }, { opacity: 1, x: 0, duration: 0.04, ease: "power2.out" }, 0.01)
          .fromTo(q("[data-b]"), { opacity: 0, x: -36 }, { opacity: 1, x: 0, duration: 0.035, ease: "power2.out" }, late)
          .fromTo(q("[data-buttons]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.04 }, late + 0.03)
          .fromTo(q("[data-cards] > [data-card]"), { autoAlpha: 0, x: 110 }, { autoAlpha: 1, x: 0, duration: 0.05, stagger: 0.03, ease: "power3.out" }, late + 0.03)
          .fromTo(q("[data-note]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02 }, late + 0.06);
      }}
    >
      <div className="frame max-md:[--fh:58svh] max-md:[--ft:11svh]">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img ref={pic} src={`/film/stills/${img}.webp`} alt="" className="absolute inset-0 size-full object-cover will-change-transform" style={{ objectPosition: pos }} />
        ) : (
          bg
        )}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(6_3_6/.84),rgb(6_3_6/.36)_44%,transparent_66%)]" />
        {/* above the pause note's shadow, and out of the way of its clicks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-1 flex w-[62%] flex-col justify-between p-[2.6vw] max-md:w-full max-md:p-4 [&_button]:pointer-events-auto">
          <p className="text-[clamp(15px,1.45vw,25px)] font-semibold text-white/90">{year}</p>
          <div>
            <p data-a className="text-[clamp(30px,5.5vw,104px)] leading-[0.94] font-bold tight text-white">{a}</p>
            <p data-b className="text-[clamp(30px,5.5vw,104px)] leading-[0.94] font-bold tight text-sub">{b}</p>
            {buttons && (
              <div data-buttons className="mt-[1.7vw] flex flex-wrap gap-2.5">
                {buttons.map(([k, label]) => (
                  <button key={k} onClick={() => set({ clip: k })} className="flex min-h-[44px] items-center gap-2.5 rounded bg-white px-4 text-[16px] font-semibold text-black hover:bg-sub">
                    <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden><path d="M0 0v14l12-7z" fill="currentColor" /></svg>
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        {(cards || note) && <div data-cards className={`absolute top-1/2 right-[2.6vw] flex -translate-y-1/2 flex-col gap-[1.3vw] max-md:hidden ${cardsClass}`}>{note}{cards}</div>}
      </div>
    </Scene>
  );
}

export function Takes() {
  return (
    <>
      <Take
        id="take_code" year="2023" a="I learned to code." b="I filmed it." late={0.5} img="redroom" pos="50% 38%"
        buttons={[["consistency", "Play the best bit"]]} cards={<VideoCard clip="consistency" />}
        note={<PauseNote way="down" a="I took a short break." b="Five months." more="Watch the second it happens." clip="consistency" />}
        marks={[[0.12, "key", 0.6], [0.15, "key", 0.6, 1.1], [0.18, "key", 0.6, 0.95], [0.54, "drop", 0.9]]}
      />
      <Take
        id="take_app" year="2024" a="I built an app." b="I filmed it. For 20 minutes." late={0.22} img="powercut" pos="50% 30%"
        buttons={[["quit", "Play the power cut"], ["cinema", "Play the cinematic shots"], ["octopus", "Play the opening"]]} cardsClass={THREE}
        cards={<><VideoCard clip="quit" label="The power cut" /><VideoCard clip="cinema" label="Cinematic shots" /><VideoCard clip="octopus" label="The opening" /></>}
        note={<PauseNote way="right" className="top-[17%]" a="The power went." b="The camera stayed on." more="Did I quit? Press play." clip="quit" />}
        marks={[[0.355, "buzz", 1], [0.375, "drop", 1], [0.6, "heartbeat", 0.9], [0.9, "ding", 0.9], [0.93, "applause", 0.6]]}
      />
      <Take
        id="take_job" year="2024" a="I got into HCLTech." b="I filmed that too." late={0.3} img="filmmaker" pos="50% 26%"
        buttons={[["filmmaker", "Play the best bit"], ["ride", "Play the bike intro"], ["sky", "Play the last shot"]]} cardsClass={THREE}
        cards={<><VideoCard clip="filmmaker" label="Or a filmmaker?" /><VideoCard clip="ride" label="The bike intro" /><VideoCard clip="sky" label="The last shot" /></>}
        note={<PauseNote way="right" className="top-1/2" a="Sound up." b="Then press this." more="“Let's go, baby.” And the beat drops." clip="ride" />}
        marks={[[0.05, "tada", 0.55], [0.86, "vine", 1.1]]}
      />
      <Take
        id="take_phone" year="2024" a="I had a phone." b="So, this." late={0.2} bg={<Prints />}
        buttons={[["sunset", "Play the village"]]}
        cardsClass="pointer-events-none top-auto! right-[15vw]! bottom-[5%] h-[17vw] w-[25vw] translate-y-0!"
        note={<PauseNote way="right" shade={false} className="top-[66%]" a="Two are photos." b="One is cheating." more="Press the one that moves." clip="sunset" />}
        marks={[[0.08, "shutter", 0.9], [0.2, "shutter", 0.9, 1.1], [0.34, "shutter", 0.9, 0.95]]}
      />
      <Live />
      <SpeedTake />
      <End />
    </>
  );
}

/** Three frames from one budget phone. The sunset one moves if you press it. */
function Prints() {
  const set = useFilm((s) => s.set);
  const print = "absolute bg-white p-[.7vw] pb-[2.9vw] shadow-[0_1.4vw_2.4vw_rgb(0_0_0/.55)] max-md:p-1.5 max-md:pb-6";
  const cap = "absolute inset-x-[.8vw] bottom-[.62vw] text-[clamp(11px,1.05vw,18px)] leading-none font-semibold text-black max-md:bottom-1.5 max-md:left-2";
  /* eslint-disable @next/next/no-img-element */
  return (
    <div className="absolute inset-0 bg-[#3a1512] bg-[radial-gradient(80%_90%_at_70%_30%,#6b2a22,#2a0e0c)]">
      <figure className={`${print} top-[8%] right-[29vw] w-[19vw] -rotate-[5deg] max-md:top-[12%] max-md:right-[50vw] max-md:w-[46vw]`}>
        <img src="/film/stills/street.webp" alt="A man in a red shirt walks under a huge green tree." className="aspect-[4/5] w-full object-cover" />
        <figcaption className={cap}>Shot by Pramod, graded by me</figcaption>
      </figure>
      <figure className={`${print} top-[4%] right-[7vw] w-[19vw] rotate-[4deg] max-md:top-[15%] max-md:right-[4vw] max-md:w-[42vw]`}>
        <img src="/film/stills/puppy.webp" alt="Black and white portrait of a puppy." className="aspect-[4/5] w-full object-cover" />
        <figcaption className={cap}>Galaxy F12</figcaption>
      </figure>
      <button onClick={() => set({ clip: "sunset" })} aria-label="Play: How is it going, the village film" className={`${print} group/card right-[15vw] bottom-[5%] w-[25vw] rotate-[1.5deg] transition-transform hover:scale-[1.04] max-md:hidden`}>
        <img src="/film/stills/sunset.webp" alt="Sun setting behind palm trees." className="aspect-[16/9] w-full object-cover" />
        <svg viewBox="0 0 68 48" className="absolute top-[42%] left-1/2 w-[4.4vw] -translate-x-1/2 -translate-y-1/2 transition-transform group-hover/card:scale-110" aria-hidden><rect width="68" height="48" rx="13" fill="#e4261b" /><path d="M27 14v20l18-10z" fill="#fff" /></svg>
        <span className={cap}>This one moves. 1:19</span>
      </button>
    </div>
  );
  /* eslint-enable @next/next/no-img-element */
}

/** Every live stream and how many people watched it */
function Live() {
  const cells = useRef<(HTMLSpanElement | null)[]>([]);
  const lit = useRef(0);
  return (
    <Take
      id="take_live" year="2024 to 2026" a="I worked from home." b="I live-streamed it. 101 times." late={0.3}
      marks={[[0.8, "crickets", 1.2]]}
      note={<PauseNote way="down" a="Five people watched." b="Be the sixth." more="All 101 are on YouTube." href="https://www.youtube.com/@vinodkumarmurmu/streams" />}
      onProgress={(p, live) => {
        const n = Math.round(Math.min(1, Math.max(0, (p - 0.04) / 0.5)) * STREAMS.length);
        if (n === lit.current) return;
        const [a, b] = n > lit.current ? [lit.current, n] : [n, lit.current];
        for (let i = a; i < b; i++) {
          const c = cells.current[i];
          if (c) c.style.opacity = i < n ? "1" : "0.1";
        }
        if (live && n > lit.current) sound.tick(0.35, 0.8 + (n % 7) * 0.05);
        lit.current = n;
      }}
      cards={<LinkCard href="https://www.youtube.com/@vinodkumarmurmu/streams" label="All 101 live streams"><span className="absolute inset-0 grid place-items-center bg-[#1b0a10]"><span className="flex items-center gap-2 rounded-md bg-[#e4261b] px-3 py-1 text-[clamp(18px,1.9vw,34px)] font-extrabold"><i className="size-[.55em] rounded-full bg-white" />LIVE</span></span></LinkCard>}
      bg={
        <div className="absolute inset-0 grid grid-cols-17 grid-rows-6 gap-[3px] bg-black p-[3px]" aria-label="101 live streams, most with fewer than ten views">
          {STREAMS.map((v, i) => (
            <span
              key={i}
              ref={(el) => {
                cells.current[i] = el;
              }}
              className="flex items-end justify-between bg-[#1b1720] p-[.45vw] text-[clamp(11px,1.15vw,21px)] leading-none font-semibold text-white/85 tabular-nums"
              style={{ opacity: 0.1 }}
            >
              <i className="mb-auto size-[.5vw] min-h-1.5 min-w-1.5 rounded-full bg-[#ff3b30]" />
              {v}
            </span>
          ))}
        </div>
      }
    />
  );
}

/** Four hits and eight flops, drawn to the same scale */
function SpeedTake() {
  const max = Math.max(...SPEED);
  const bars = useRef<(HTMLDivElement | null)[]>([]);
  const nums = useRef<(HTMLSpanElement | null)[]>([]);
  return (
    <Take
      id="take_speed" year="2025" a="I watched IShowSpeed." b="I clipped him." late={0.16}
      buttons={[["speedFlip", "Play the 25K one"], ["speedShock", "Play the 22K one"]]}
      note={<PauseNote way="up" a="250 subscribers." b="25,783 views." more="17 seconds. See how." clip="speedFlip" arrow="self-start ml-[18%]" />}
      cardsClass="w-[clamp(160px,19vw,360px)] flex-row! top-[8%]! translate-y-0!"
      cards={<><VideoCard clip="speedFlip" label="25K views" className="flex-1" /><VideoCard clip="speedShock" label="22K views" className="flex-1" /></>}
      marks={[[0.42, "kaching", 0.7], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i): Mark => [0.5 + i * 0.012, "blip", 0.6, 0.8 - i * 0.05]), [0.665, "vine", 1.25], [0.7, "trombone", 0.8]]}
      onProgress={(p, live) => {
        SPEED.forEach((v, i) => {
          const start = i < 4 ? 0.12 + i * 0.05 : 0.5 + (i - 4) * 0.012;
          const k = 1 - (1 - Math.min(1, Math.max(0, (p - start) / 0.1))) ** 3;
          const b = bars.current[i];
          if (b) b.style.transform = `scaleY(${k.toFixed(4)})`;
          const n = nums.current[i];
          if (!n) return;
          const now = Math.round(v * k);
          const text = v > 999 ? `${(now / 1000).toFixed(1)}K` : String(now);
          if (n.textContent !== text) {
            n.textContent = text;
            if (live && i < 4) sound.tick(0.4, 0.8 + k * 0.6);
          }
          n.style.opacity = k > 0 ? "1" : "0";
        });
      }}
      bg={
        <div className="absolute inset-0 bg-[#0f4f3f] bg-[radial-gradient(70%_100%_at_75%_100%,#1b7a5e,#0a382d)]">
          <div className="absolute right-[2.6vw] bottom-0 flex h-full w-[54vw] items-end gap-[.9vw]" aria-label="Views on twelve Shorts: 22,877, 2,815, 25,783, 2,464, then eight with four views or fewer.">
            {SPEED.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center justify-end self-stretch">
                <span ref={(el) => { nums.current[i] = el; }} className="mb-1.5 text-[clamp(12px,1.35vw,24px)] font-bold text-white tabular-nums" />
                <div ref={(el) => { bars.current[i] = el; }} className={`w-full origin-bottom will-change-transform ${i < 4 ? "bg-[#f5e04a]" : "bg-[#ff6a5e]"}`} style={{ height: `${Math.max(0.9, (v / max) * 82)}%` }} />
              </div>
            ))}
          </div>
        </div>
      }
    />
  );
}

/** A breath. The bars open and the picture fills the room. */
function End() {
  const pic = useRef<HTMLImageElement>(null);
  const box = useRef<HTMLDivElement>(null);
  return (
    <Scene
      id="take_end"
      marks={[[0.02, "birds", 0.9], [0.12, "whoosh", 0.5]]}
      onProgress={(p, _live, bar) => {
        if (pic.current) pic.current.style.transform = `scale(${(1.1 - p * 0.08).toFixed(4)})`;
        const { y, h } = strip(window.innerWidth, window.innerHeight, bar);
        if (box.current) box.current.style.cssText = `top:${y.toFixed(1)}px;height:${h.toFixed(1)}px`;
      }}
      build={(tl, q) => tl.to(q("[data-black]"), { opacity: 1, duration: 0.06 }, 0.94)}
    >
      <div ref={box} className="absolute inset-x-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={pic} src="/film/stills/tree.webp" alt="Vinod sits cross-legged on dry grass between two trees, in a cap and sunglasses, very calm." className="absolute inset-0 size-full object-cover object-[50%_60%] will-change-transform" />
        <div data-black className="absolute inset-0 bg-black opacity-0" />
      </div>
    </Scene>
  );
}
