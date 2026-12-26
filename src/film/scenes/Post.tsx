"use client";

import { Crow } from "@/components/Crow";
import { engine } from "../engine";
import { WayLink, useWays } from "../Reach";
import { Scene } from "../Scene";

/** The wire, in tenths of a vw: its left end, how far the middle is pulled down, its right end. */
const WIRE = { left: 60, sag: 92, right: 52 };
const wire = (sag = WIRE.sag) => `M0 ${WIRE.left}Q500 ${sag} 1000 ${WIRE.right}`;
/** how low the wire hangs at x (0 to 1), in vw */
const wireAt = (x: number, sag = WIRE.sag) => ((1 - x) ** 2 * WIRE.left + 2 * (1 - x) * x * sag + x * x * WIRE.right) / 10;

/** The bird, in vw. Its feet are 138 units below the top of a drawing that is 196 wide, and they belong on the wire. */
const BIRD = { left: 30, wide: 12.5 };
const PERCH = (BIRD.left + BIRD.wide / 2) / 100;
const LIFT = wireAt(PERCH) - (138 / 196) * BIRD.wide;
/** landing pulls the wire down, and the bird goes with it */
const LANDING = 104;
const DIP = wireAt(PERCH, LANDING) - wireAt(PERCH);

/** You waited till the end. Good. The contacts stay on screen after everything else is over. */
export function Post() {
  const ways = useWays();
  return (
    <Scene
      id="post"
      className="bg-black"
      marks={[[0.03, "crickets", 0.9], [0.17, "swish", 0.5], [0.36, "thud", 0.7], [0.4, "caw", 1], [0.54, "scratch", 0.7], [0.59, "boom", 1], [0.96, "caw", 0.8]]}
      build={(tl, q) => {
        tl.fromTo(q("[data-night]"), { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0.02)
          .fromTo(q("[data-bird]"), { x: "46vw", y: "-16vw", rotate: -16 }, { x: 0, y: 0, rotate: 0, duration: 0.2, ease: "power2.out" }, 0.16)
          .to(q("[data-wire]"), { attr: { d: wire(LANDING) }, duration: 0.02 }, 0.36)
          .to(q("[data-bird]"), { y: `${DIP}vw`, duration: 0.02 }, 0.36)
          .to(q("[data-wire]"), { attr: { d: wire() }, duration: 0.05, ease: "elastic.out(1,.4)" }, 0.38)
          .to(q("[data-bird]"), { y: 0, duration: 0.05, ease: "elastic.out(1,.4)" }, 0.38)
          .to(q("[data-bird]"), { scaleX: -1, duration: 0.012 }, 0.47)
          .to(q("[data-crow-head]"), { rotate: 17, duration: 0.04, ease: "power2.out" }, 0.53)
          .fromTo(q("[data-return]"), { opacity: 0 }, { opacity: 1, duration: 0.05 }, 0.585)
          .fromTo(q("[data-end] > *"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.02, stagger: 0.01 }, 0.78);
      }}
    >
      <div className="frame max-md:[--fh:62svh] max-md:[--ft:9svh]">
        <div data-night className="absolute inset-0 bg-[linear-gradient(#0c1330,#2a3568_70%,#5a4a78)]">
          <div className="absolute top-[12%] right-[13%] size-[9vw] rounded-full bg-[#f7ecd0]" />
          <svg viewBox="0 0 1000 418" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
            <path d="M0 418V366Q120 330 240 356T520 340T780 352T1000 326V418Z" fill="#0a0d1f" />
            <path d="M88 418V150h12v268zM60 176h68v8H60z" fill="#070914" />
          </svg>
          <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="absolute inset-x-0 top-[45%] h-[12vw] w-full overflow-visible" aria-hidden>
            <path data-wire d={wire()} fill="none" stroke="#05060d" strokeWidth="3.500" vectorEffect="non-scaling-stroke" />
          </svg>
          <div data-bird className="absolute" style={{ left: `${BIRD.left}%`, top: `calc(45% + ${LIFT.toFixed(3)}vw)`, width: `${BIRD.wide}vw` }}>
            <Crow perched className="w-full fill-[#05060d] text-[#05060d]" />
          </div>
        </div>
        <div data-return className="absolute right-[5vw] bottom-[8.4vw] text-right max-md:top-[8%] max-md:bottom-auto">
          <p className="font-tall text-[8.6vw] leading-[0.9] uppercase">Aalsi Kauaa will return</p>
        </div>
        <div data-end className="absolute inset-x-[2.6vw] bottom-[1.7vw] flex flex-wrap items-center justify-end gap-2.5">
          <button onClick={() => { engine.goTo("cert"); engine.play(); }} className="mr-auto min-h-[44px] rounded border-2 border-white/70 px-4 text-[clamp(15px,1.15vw,19px)] font-bold hover:bg-white hover:text-black">
            Watch again
          </button>
          {ways.map((w, i) => (
            <WayLink key={w.key} way={w} className={`flex min-h-[44px] items-center gap-2 rounded px-4 text-[clamp(15px,1.15vw,19px)] font-bold ${i === 0 ? "bg-[#1c7a4b] text-white hover:bg-[#23945c]" : "bg-white text-black hover:bg-sub"}`} />
          ))}
        </div>
      </div>
    </Scene>
  );
}
