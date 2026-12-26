"use client";

import { useRef, useState } from "react";
import { engine } from "../engine";
import { Scene } from "../Scene";
import { sound } from "../sound";
import { useFilm } from "../store";

/** from the description of Rajeev's last video */
const CREW: [string, string][] = [
  ["Directed and concept by", "Rajeev Kachhap"],
  ["Camera", "Sourya Suphal"],
  ["Cameraman", "Birsa"],
  ["Drone", "RDX"],
  ["Edit", "Raghuveer Kachhap"],
  ["Writers", "Rakesh Kedar and Bablu"],
  ["Co-director", "Bablu Yadav"],
  ["Production", "Abhishek Kumar"],
];
const NAME = "Vinod Kumar Murmu";

export function Crew() {
  const hired = useFilm((s) => s.hired);
  const set = useFilm((s) => s.set);
  const [typed, setTyped] = useState(0);
  const busy = useRef(false);

  const write = () => {
    if (busy.current) return;
    busy.current = true;
    engine.pause();
    sound.unlock();
    let n = 0;
    const t = window.setInterval(() => {
      n += 1;
      setTyped(n);
      sound.fx("key", 0.8, 0.9 + (n % 5) * 0.05);
      if (n < NAME.length) return;
      window.clearInterval(t);
      sound.fx("applause", 0.9, 1, true);
      window.setTimeout(() => {
        busy.current = false;
        set({ hired: true });
        engine.goTo("yes");
        engine.play();
      }, 1100);
    }, 62);
  };

  const row = "grid grid-cols-[1fr_1fr] items-baseline gap-[2.2vw] text-[clamp(16px,min(2vw,3.15svh),36px)] leading-[1.62]";
  return (
    <Scene
      id="crew"
      marks={[[0.56, "drop", 1], [0.6, "heartbeat", 0.9], [0.66, "pop", 0.9], [0.8, "heartbeat", 0.9]]}
      className="bg-black"
      build={(tl, q) => {
        tl.fromTo(q("[data-crew]"), { y: "46vh" }, { y: 0, duration: 0.5 }, 0.02)
          .to(q("[data-crew] [data-row]"), { opacity: 0.28, duration: 0.05 }, 0.56)
          .fromTo(q("[data-hole]"), { opacity: 0 }, { opacity: 1, duration: 0.04 }, 0.56)
          .fromTo(q("[data-ask]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.04 }, 0.66);
      }}
    >
      <div className="frame max-md:[--fh:calc(100svh-190px)] max-md:[--ft:36px]">
        <div data-crew className="absolute inset-0 flex flex-col justify-center">
          {CREW.map(([a, b]) => (
            <div key={a} data-row className={row}>
              <span className="text-right text-white/65">{a}</span>
              <span className="font-semibold">{b}</span>
            </div>
          ))}
          <div data-hole className={`${row} mt-[1.1vw]`}>
            <span className="text-right text-sub">Ideas, clips and packaging</span>
            <span className="flex items-baseline gap-[1.4vw]">
              <span className="relative inline-block min-w-[9.6em] border-b-[3px] border-white/70 pb-[.02em]">
                <span className="font-hand text-[1.12em] leading-none font-bold text-sub">{hired ? NAME : NAME.slice(0, typed)}</span>
                {!hired && <span className="ml-[.1em] inline-block h-[.92em] w-[3px] translate-y-[.14em] animate-[blink_1s_steps(2)_infinite] bg-white" />}
              </span>
            </span>
          </div>
          <div data-ask className={`${row} mt-[.9vw]`}>
            <span />
            <button onClick={write} className="nudge w-fit rounded bg-door px-6 py-3 whitespace-nowrap max-md:px-3.5 max-md:text-[15px]! text-[clamp(17px,1.45vw,24px)] leading-[1.4] font-bold hover:bg-[#c94433]">
              {hired ? "You already did" : "Write my name there"}
            </button>
          </div>
        </div>
      </div>
    </Scene>
  );
}
