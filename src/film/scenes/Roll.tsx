"use client";

import { Scene } from "../Scene";
import { useFilm } from "../store";
import { VideoCard } from "../VideoCard";

const ROLL: [string, string][] = [
  ["Written, shot, cut, coded and overthought by", "Vinod Kumar Murmu"],
  ["For an audience of", "Rajeev Kachhap"],
  ["Geography", "A V Singh Rajpoot sir"],
  ["Street photo", "Pramod, @pram_od_69"],
  ["Cut in", "Premiere Pro"],
  ["Learning", "DaVinci Resolve"],
  ["When nobody is looking", "CapCut"],
  ["Catering", "Two bananas and one apple"],
  ["Deployments so far", "88"],
];

export function Roll() {
  const set = useFilm((s) => s.set);
  const lang = useFilm((s) => s.lang);
  const paused = useFilm((s) => !s.playing);
  return (
    <Scene
      id="roll"
      className="bg-black"
      marks={[[0.01, "applause", 0.8], [0.68, "scratch", 0.9], [0.695, "pop", 0.9], [0.765, "vine", 1]]}
      build={(tl, q) => {
        tl.fromTo(q("[data-roll]"), { yPercent: 0, y: "44vh" }, { yPercent: -100, y: 0, duration: 0.66 }, 0)
          .set(q("[data-mid]"), { autoAlpha: 1 }, 0.68)
          .fromTo(q("[data-then]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.004 }, 0.765)
          .fromTo(q("[data-mid] img"), { scale: 1 }, { scale: 1.08, duration: 0.32 }, 0.68);
      }}
    >
      <div className="frame max-md:[--fh:calc(100svh-190px)] max-md:[--ft:36px]">
        <div data-roll className="absolute inset-x-0 top-0 px-[4vw] text-center">
          <p className="font-tall text-[9vw] leading-none uppercase max-md:text-[19vw]">The Guy on the Left</p>
          <div className="mt-[3vw] text-[clamp(16px,1.7vw,31px)] leading-[1.75]">
            {ROLL.map(([a, b]) => (
              <div key={a} className="grid grid-cols-2 gap-[2.2vw]">
                <span className="text-right text-white/65">{a}</span>
                <span className="text-left font-semibold">{b}</span>
              </div>
            ))}
          </div>
          <p className="font-dev mt-[4vw] text-[clamp(20px,2.5vw,46px)] leading-[1.4] font-semibold">सार-सार को गहि रहे, थोथा देई उड़ाय</p>
          <p className="mt-[.8vw] text-[clamp(15px,1.45vw,26px)] text-white/75">Keep the grain, blow away the husk. Kabir, on video editing.</p>
          <p className="mx-auto mt-[4vw] max-w-[40em] text-[clamp(15px,1.3vw,23px)] leading-[1.45] text-white/65">
            Views and likes were read from YouTube and Instagram on 26 December 2026. No potholes were turned into tourist attractions during the making of this film.
          </p>
        </div>
        <div data-mid className="invisible absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/film/stills/baap.webp" alt="A PG room in Lucknow. One roommate is giving another a very loud lecture." className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(6_3_6/.86),rgb(6_3_6/.3)_55%,transparent)]" />
          {/* on pause the wall behind the card goes dark, so the eye lands on the card */}
          <div className={`absolute inset-0 bg-[radial-gradient(70%_120%_at_100%_70%,rgb(6_3_6/.9),rgb(6_3_6/.55)_55%,transparent)] transition-opacity duration-300 ${paused ? "" : "opacity-0"}`} />
          <div className="absolute bottom-[2.6vw] left-[2.6vw] max-w-[62%] max-md:right-4 max-md:max-w-none">
            {/* first what he said, then who is about to answer */}
            <p className="text-[clamp(18px,2vw,38px)] leading-[1.2] font-medium text-sub">
              {lang === "en" ? "“Papa, I've quit engineering. I'm joining Rajeev bhai.”" : "“Papa, engineering chhod di. Rajeev bhai ke saath kaam karunga.”"}
            </p>
            <p data-then className="mt-[.9vw] text-[clamp(30px,5vw,96px)] leading-[0.94] font-bold tight">Meanwhile, every Indian father:</p>
            <button onClick={() => set({ clip: "baap" })} className="mt-[1.6vw] flex min-h-[44px] items-center gap-2.5 rounded bg-white px-5 text-[17px] font-semibold text-black hover:bg-sub">
              <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden><path d="M0 0v14l12-7z" fill="currentColor" /></svg>
              Hear what Papa said back
            </button>
            <p className="mt-2 text-[15px] md:hidden">41 seconds. Sharma ji ka beta is in it.</p>
          </div>
          <div className="absolute right-[2.6vw] bottom-[2.4vw] w-[clamp(150px,19vw,360px)] max-md:hidden">
            {/* they stopped here to look, so give them a reason to press play */}
            <div aria-hidden={!paused} className={`pointer-events-none absolute right-0 bottom-full mb-[1.1vw] w-[clamp(220px,25vw,470px)] text-right transition-[opacity,transform] duration-300 ${paused ? "" : "translate-y-3 opacity-0"}`}>
              <p className="font-hand text-[clamp(28px,3.5vw,66px)] leading-[0.95] font-bold text-sub">You paused.<br />Papa didn&apos;t.</p>
              <p className="mt-[.6vw] text-[clamp(15px,1.3vw,23px)] leading-[1.25] font-medium text-white">41 seconds. Sharma ji ka beta is in it.</p>
              <svg viewBox="0 0 44 40" className="restless mt-[.5vw] mr-[clamp(58px,8vw,150px)] ml-auto w-[clamp(24px,2.6vw,46px)] animate-[point_1.1s_ease-in-out_infinite]" fill="none" stroke="var(--color-sub)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M22 4v31M8 22l14 14 14-14" />
              </svg>
            </div>
            <VideoCard clip="baap" className="w-full" />
          </div>
        </div>
      </div>
    </Scene>
  );
}
