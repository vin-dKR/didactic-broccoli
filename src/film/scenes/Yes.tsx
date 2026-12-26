"use client";

import { useEffect, useRef } from "react";
import { CONTACT } from "@/content/contact";
import { engine } from "../engine";
import { drawFrame, fit, loadFrame, loadFrames, seq } from "../frames";
import { CopyReply, WayLink, useReply, useWays } from "../Reach";
import { Scene } from "../Scene";
import { useFilm } from "../store";

const JUMP = seq("jump", 8);

/** The last shot of Schedule S1E1. He started at the far left and ends here, in the middle. */
export function Yes() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const hired = useFilm((s) => s.hired);
  const active = useFilm((s) => s.scene === "yes");
  const { yes, few } = useReply();
  const ways = useWays();
  /** 6 is the top of the jump */
  const loop = useRef(6);

  const show = () => {
    const c = canvas.current && fit(canvas.current);
    if (c) drawFrame(c.ctx, loadFrame(JUMP[loop.current % 8]), c.w, c.h, { cy: 0.56 });
  };

  useEffect(() => {
    loadFrames(JUMP).forEach((i) => i.addEventListener("load", () => engine.refresh(), { once: true }));
  }, []);

  // he doesn't stop jumping
  useEffect(() => {
    if (!active) return;
    const t = window.setInterval(() => {
      loop.current += 1;
      show();
    }, 150);
    return () => window.clearInterval(t);
  }, [active]);

  return (
    <Scene
      id="yes"
      marks={[[0.01, "whoosh", 0.7], [0.03, "boom", 0.7], [0.05, "birds", 0.8], [0.21, "tada", 0.8], [0.5, "swish", 0.7]]}
      build={(tl, q) => {
        tl.fromTo(q("[data-id]"), { yPercent: -125, rotate: -9 }, { yPercent: 0, rotate: -2.2, duration: 0.09, ease: "back.out(1.3)" }, 0.12)
          .fromTo(q("[data-way]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.02, stagger: 0.012 }, 0.2);
      }}
      onProgress={show}
    >
      <div className="frame">
        <canvas ref={canvas} className="absolute inset-0 size-full" role="img" aria-label="Dusk. The same field, the same tree. He is in the middle of the frame now, mid-jump." />
      </div>

      {/* every office gives you one of these */}
      <div data-id className="absolute top-[calc(var(--ft)-6px)] left-[3.4vw] w-[clamp(310px,30.5vw,520px)] origin-top max-md:left-1/2 max-md:-ml-[45vw] max-md:w-[90vw]">
        <span aria-hidden className="mx-auto block h-[2.2svh] w-[clamp(20px,1.9vw,30px)] bg-[repeating-linear-gradient(45deg,#b23a2c_0_10px,#8f2a1f_10px_20px)]" />
        <div className="overflow-hidden rounded-[14px] bg-white text-ink shadow-[0_26px_60px_rgb(0_0_0/.6)]">
          <div className="flex items-center justify-between bg-door px-[5%] py-[1.1svh] text-white">
            <span className="text-[clamp(14px,1.15vw,19px)] font-bold">Murmu Talkies</span>
            <span aria-hidden className="h-[9px] w-[54px] rounded-full bg-black/45" />
            <span className="text-[clamp(14px,1.15vw,19px)] font-semibold">Applicant</span>
          </div>
          <div className="flex gap-[5%] px-[5%] pt-[1.8svh]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/film/stills/vinod.webp" alt="Vinod Kumar Murmu" className="aspect-square w-[38%] self-start rounded-[8px] object-cover object-[50%_28%]" />
            <div className="min-w-0 flex-1">
              <p className="text-[clamp(23px,2.35vw,40px)] leading-[0.98] font-extrabold tight">Vinod Kumar Murmu</p>
              <p className="mt-[.7svh] text-[clamp(15px,1.2vw,20px)] leading-tight">Ideas, clips and packaging</p>
              {CONTACT.location && <p className="mt-[.9svh] inline-block bg-[#ffe06b] px-1.5 text-[clamp(15px,1.2vw,20px)] leading-[1.35] font-bold">{CONTACT.location}</p>}
            </div>
          </div>
          <p className="px-[5%] pt-[1.4svh] text-[clamp(15px,1.2vw,20px)] leading-[1.3] font-semibold [@media(max-height:640px)]:hidden">
            {hired ? "Kab aana hai? " : ""}
            {yes.length ? `You approved ${few}. Let's shoot.` : "Pick any file from the desk. Let's shoot it."}
          </p>
          <div className="grid grid-cols-2 gap-2 px-[5%] pt-[1.3svh] pb-[1.8svh]">
            {ways.map((w, i) => (
              <span key={w.key} data-way className={i === 0 ? "col-span-2" : ""}>
                <WayLink
                  way={w}
                  className={`flex min-h-[44px] items-center gap-2.5 rounded-[7px] px-3.5 text-[clamp(15px,1.18vw,20px)] font-bold ${i === 0 ? "justify-center bg-[#1c7a4b] text-white hover:bg-[#166139]" : "border-2 border-ink/80 hover:bg-ink hover:text-white"}`}
                >
                  {i === 0 ? `WhatsApp ${w.detail}` : w.label}
                </WayLink>
              </span>
            ))}
            <span data-way className="col-span-2 [@media(max-height:640px)]:hidden">
              <CopyReply className="min-h-[40px] w-full text-[clamp(15px,1.12vw,18px)] font-semibold underline decoration-ink/40 underline-offset-4 hover:decoration-ink" />
            </span>
          </div>
        </div>
      </div>
    </Scene>
  );
}
