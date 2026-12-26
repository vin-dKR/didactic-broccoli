"use client";

import { useRef } from "react";
import { Crow } from "@/components/Crow";
import { BIG_REELS, KAUAA, SMALL_REELS } from "@/content/audit";
import { ease, lerp, span } from "../frames";
import { Scene } from "../Scene";
import { sound } from "../sound";
import { PauseNote } from "../PauseNote";
import { LinkCard } from "../VideoCard";

const TOP = BIG_REELS[3].views;
/** the world is this many frames tall, and the tower reaches this high in it */
const WORLD = 5.5;
const TOWER = 4.8;
const lakh = (n: number) => (n >= 1e7 ? `${+(n / 1e7).toFixed(2)} crore` : `${+(n / 1e5).toFixed(2)} lakh`);

/** [left %, top % of the world, size]: scattered once, by hand of a small formula */
const STARS = Array.from({ length: 90 }, (_, i) => [(i * 61.8034) % 100, ((i * 37.17) % 29) + ((i * 7) % 5) * 0.2, 1 + ((i * 13) % 3) * 0.6] as const);

const MOON = "radial-gradient(circle at 28% 34%, #e2d7b8 0 7%, transparent 7.5%), radial-gradient(circle at 80% 58%, #e2d7b8 0 8%, transparent 8.5%), radial-gradient(circle at 36% 76%, #e2d7b8 0 5%, transparent 5.5%), #f7eed6";

/** A crow, a small reel, and what happened next. */
export function Kauaa() {
  const world = useRef<HTMLDivElement>(null);
  const tower = useRef<HTMLDivElement>(null);
  const bird = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const shown = useRef(-1);
  const small = useRef<(HTMLDivElement | null)[]>([]);
  const popped = useRef(0);

  return (
    <Scene
      id="take_meme"
      marks={[
        [0.005, "whoosh", 0.45], [0.05, "caw", 0.9], [0.3, "caw", 0.6], [0.325, "riser", 0.9], [0.34, "whoosh", 0.8], [0.535, "boom", 1.2], [0.54, "kaching", 1],
        [0.59, "drum", 0.7, 0.8], [0.61, "drum", 0.7, 0.9], [0.63, "drum", 0.9, 1], [0.65, "drum", 1.1, 1.1], [0.8, "scratch", 1], [0.85, "snore", 0.9], [0.955, "trombone", 0.9],
      ]}
      build={(tl, q) => {
        tl.fromTo(q("[data-a]"), { opacity: 0, x: -36 }, { opacity: 1, x: 0, duration: 0.02, ease: "power2.out" }, 0.005)
          .fromTo(q("[data-b1]"), { opacity: 0, x: -36 }, { opacity: 1, x: 0, duration: 0.02, ease: "power2.out" }, 0.1)
          .to(q("[data-words]"), { autoAlpha: 0, duration: 0.02 }, 0.315)
          .fromTo(q("[data-sign]"), { opacity: 0 }, { opacity: 1, duration: 0.02 }, 0.34)
          .fromTo(q("[data-count]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02 }, 0.335)
          .fromTo(q("[data-likes]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.015, ease: "power2.out" }, 0.54)
          .fromTo(q("[data-four]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.012 }, 0.578)
          .fromTo(q("[data-col]"), { scaleY: 0 }, { scaleY: 1, duration: 0.03, stagger: 0.02, ease: "back.out(1.4)" }, 0.585)
          .fromTo(q("[data-tag]"), { opacity: 0 }, { opacity: 1, duration: 0.015, stagger: 0.02 }, 0.605)
          .fromTo(q("[data-cards] > [data-card]"), { autoAlpha: 0, x: 90 }, { autoAlpha: 1, x: 0, duration: 0.025, stagger: 0.015, ease: "power3.out" }, 0.67)
          .fromTo(q("[data-note]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 0.69)
          .set(q("[data-sleep]"), { autoAlpha: 1 }, 0.803)
          .to(q("[data-sleep] [data-crow-head]"), { rotate: 26, duration: 0.05, ease: "power1.inOut" }, 0.82)
          .fromTo(q("[data-z]"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.02, stagger: 0.022 }, 0.855);
      }}
      onProgress={(p, live) => {
        const k = ease(span(p, 0.34, 0.535));
        const h = lerp(0.1, TOWER, k);
        const cam = Math.max(0, h - 0.5);
        if (world.current) world.current.style.transform = `translate3d(0, ${((cam / WORLD) * 100).toFixed(3)}%, 0)`;
        if (tower.current) tower.current.style.transform = `scaleY(${(h / TOWER).toFixed(5)})`;
        // the crow lands first, then the ground starts moving
        const land = ease(span(p, 0.015, 0.05));
        if (bird.current) bird.current.style.transform = `translate(${lerp(38, 0, land).toFixed(2)}vw, calc(${(h - cam).toFixed(4)} * -100cqh - ${lerp(30, 0, land).toFixed(2)}cqh)) rotate(${lerp(-14, 0, land).toFixed(1)}deg)`;

        const n = Math.round(span(p, 0.17, 0.27) * SMALL_REELS.length);
        if (n !== popped.current) {
          small.current.forEach((el, i) => el && (el.style.transform = `scaleY(${i < n ? 1 : 0})`));
          if (live && n > popped.current) sound.fx("blip", 0.45, 0.8 + n * 0.025);
          popped.current = n;
        }
        const v = Math.round((TOP * k) / 10000) * 10000;
        if (v !== shown.current && count.current) {
          shown.current = v;
          count.current.textContent = v.toLocaleString("en-IN");
          if (live && k > 0 && k < 1) sound.tick(0.55, 0.7 + k * 1.1);
        }
      }}
    >
      <div className="frame bg-[#04060f] [container-type:size]">
        <div ref={world} className="absolute inset-x-0 bottom-0 will-change-transform" style={{ height: `${WORLD * 100}%`, background: "linear-gradient(0deg,#6d9a48 0 1.6%,#e9f5cf 2.2%,#c8e7f5 9%,#7cc3ec 24%,#3a80c4 44%,#1d3f80 62%,#0c1536 76%,#04060f 88%)" }}>
          {/* stars, only where the air ends */}
          {STARS.map(([x, y, r], i) => (
            <i key={i} className="absolute rounded-full bg-white" style={{ left: `${x}%`, top: `${y}%`, width: r, height: r, opacity: 0.35 + r * 0.22 }} />
          ))}
          <Sky at={0.95}><path d="M18 40q-16-2-14-15t16-10q6-14 22-11t17 14q18-4 20 9t-13 13z" fill="#fff" opacity=".92" /></Sky>
          <Sky at={1.35} left={30} w={15}><path d="M18 40q-16-2-14-15t16-10q6-14 22-11t17 14q18-4 20 9t-13 13z" fill="#fff" opacity=".8" /></Sky>
          <Sky at={2.15} left={72} w={16}><path d="M4 24l62-9q12-1 14 5t-8 8L22 36l-10 2 6-9zM34 22L16 4h9l24 14zM36 30l-8 14h7l16-16z" fill="#f4f6fa" /><path d="M12 20L6 9h6l8 9z" fill="#e4482f" /></Sky>
          <Sky at={3.2} left={70} w={13}><path d="M34 16h18v16H34zM6 13h22v22H6zM58 13h22v22H58zM28 24h6M52 24h6M43 16V6" fill="#8fa4c8" stroke="#dfe8f8" strokeWidth="2" /></Sky>
          {/* he lands exactly in front of this */}
          <div className="absolute aspect-square w-[25vw] rounded-full shadow-[0_0_7vw_rgb(247_238_214/.45)]" style={{ left: "55%", bottom: `${((TOWER - 0.12) / WORLD) * 100}%`, background: MOON }} />

          {SMALL_REELS.map((v, i) => (
            <div
              key={i}
              ref={(el) => {
                small.current[i] = el;
              }}
              className="absolute bottom-0 w-[2.1%] origin-bottom bg-[#1d2a10] transition-transform duration-200 ease-out"
              style={{ left: `${i < 10 ? 36 + i * 2.7 : 72.5 + (i - 10) * 2.7}%`, height: `${((0.02 + (v / 9000) * 0.085) / WORLD) * 100}%`, transform: "scaleY(0)" }}
            />
          ))}
          <div ref={tower} className="absolute bottom-0 left-[64%] w-[6.6%] origin-bottom bg-[linear-gradient(0deg,#10160b_0_60%,#2b3654)] will-change-transform" style={{ height: `${(TOWER / WORLD) * 100}%`, transform: "scaleY(.02)" }} />
          {[20, 40, 60, 80, 100, 120, 140].map((l) => (
            <span key={l} data-sign className="absolute right-[37.5%] border-b-2 border-white/70 pr-2 pl-4 text-[clamp(14px,1.5vw,26px)] leading-[1.3] font-bold text-white [text-shadow:0_1px_4px_rgb(0_0_0/.5)]" style={{ bottom: `${(((l * 1e5) / TOP) * TOWER * 100) / WORLD}%` }}>
              {lakh(l * 1e5)}
            </span>
          ))}
        </div>

        <div ref={bird} className="absolute bottom-0 left-[60.4%] w-[13.5vw] origin-bottom will-change-transform">
          <Crow className="w-full fill-[#0c0c10] text-[#0c0c10]" />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(6_8_6/.82),rgb(6_8_6/.3)_40%,transparent_58%)]" />
        <div data-words className="absolute inset-y-0 left-0 flex w-[56%] flex-col justify-between p-[2.6vw]">
          <p className="text-[clamp(15px,1.45vw,25px)] font-semibold text-white/90">2023</p>
          <div>
            <p data-a className="text-[clamp(30px,5.5vw,104px)] leading-[0.94] font-bold tight text-white">I made a meme page.</p>
            <p data-b1 className="text-[clamp(30px,5.5vw,104px)] leading-[0.94] font-bold tight text-sub">Aalsi Kauaa.</p>
            <p className="mt-[1vw] text-[clamp(16px,1.7vw,30px)] font-medium text-white/90">@aalsikauaa, “Baaki sab thik?”</p>
          </div>
        </div>
        <div data-count className="invisible absolute bottom-[2.6vw] left-[2.6vw] text-white">
          <span ref={count} className="block text-[min(9.6vw,30cqh)] leading-[0.86] font-extrabold tight tabular-nums">0</span>
          <p className="mt-[.6vw] text-[clamp(18px,2.3vw,42px)] leading-tight font-semibold">views on one reel</p>
          <p data-likes className="text-[clamp(18px,2.3vw,42px)] leading-tight font-semibold text-sub">{lakh(BIG_REELS[3].likes)} likes</p>
        </div>

        {/* the four of them, side by side */}
        <div data-four className="invisible absolute inset-0 bg-[linear-gradient(#0b1533,#1d3a63_70%,#33577d)]">
          <div className="absolute top-[2.6vw] left-[2.6vw]">
            <p className="text-[clamp(34px,6.4vw,120px)] leading-[0.92] font-extrabold tight">3 crore views.</p>
            <p className="text-[clamp(34px,6.4vw,120px)] leading-[0.92] font-extrabold tight text-sub">52 days.</p>
          </div>
          <div className="absolute bottom-0 left-[33%] flex h-[82%] w-[43%] items-end gap-[1.4vw]">
            {BIG_REELS.map((r, i) => (
              <a key={r.url} href={r.url} target="_blank" rel="noreferrer" className="group/bar flex h-full flex-1 flex-col items-center justify-end">
                <span data-tag className="mb-[.5vw] text-center text-[clamp(13px,1.35vw,24px)] leading-[1.12] font-bold whitespace-nowrap">
                  {lakh(r.views)}
                  <span className="block text-[.82em] font-medium text-white/80">{r.date}</span>
                </span>
                <span data-col className={`block w-full origin-bottom ${i === 3 ? "bg-sub" : "bg-[#7cc3ec]"} group-hover/bar:brightness-125`} style={{ height: `${(r.views / TOP) * 76}%` }} />
              </a>
            ))}
          </div>
          <div data-cards className="absolute top-1/2 right-[2.6vw] flex w-[clamp(150px,18vw,340px)] -translate-y-1/2 flex-col gap-[1.3vw] max-md:hidden">
            <PauseNote way="right" className="top-[max(-1.3vw,56px_-_(var(--fh)_-_100%)/2)]" a="1.54 crore views." b="Try to scroll past." more="It opens on Instagram." href={BIG_REELS[3].url} />
            <LinkCard href={BIG_REELS[3].url} label="Open the 1.54 crore reel">
              <span className="absolute inset-0 grid place-items-center bg-[#a9c97a]"><Crow className="w-[52%] fill-[#0c0c10] text-[#0c0c10]" /></span>
              <span className="absolute right-1.5 bottom-1.5 rounded-[4px] bg-black/85 px-1.5 text-[clamp(12px,.95vw,16px)] leading-[1.5] font-semibold">15.4M</span>
            </LinkCard>
            <LinkCard href={KAUAA} label="See the whole page">
              <span className="absolute inset-0 grid place-items-center bg-[#0c0c10] px-3 text-center text-[clamp(17px,1.7vw,30px)] leading-tight font-bold">@aalsikauaa</span>
            </LinkCard>
          </div>
        </div>

        {/* and then it went to sleep */}
        <div data-sleep className="invisible absolute inset-0 bg-[linear-gradient(#0a0f26,#1b2450_75%,#2c2f5e)]">
          <div className="absolute inset-x-0 bottom-0 h-[24%] bg-[#070914]" />
          <Crow eye="#2a3052" className="absolute bottom-[23%] left-[58%] w-[23vw] fill-[#04050c] text-[#04050c]" />
          {[0, 1, 2].map((i) => (
            <span key={i} data-z className="absolute font-extrabold text-sub" style={{ left: `${55 - i * 3.6}%`, bottom: `${62 + i * 9}%`, fontSize: `${3 + i * 1.6}vw`, lineHeight: 1 }}>z</span>
          ))}
          <p className="absolute top-[2.6vw] left-[2.6vw] text-[clamp(34px,6.4vw,120px)] leading-[0.92] font-extrabold tight">
            Page closed.
            <br />
            <span className="text-sub">Too lazy.</span>
          </p>
        </div>
      </div>
    </Scene>
  );
}

const Sky = ({ at, left = 14, w = 18, children }: { at: number; left?: number; w?: number; children: React.ReactNode }) => (
  <svg viewBox="0 0 86 48" className="absolute overflow-visible" style={{ bottom: `${(at / WORLD) * 100}%`, left: `${left}%`, width: `${w}%` }} aria-hidden>
    {children}
  </svg>
);
