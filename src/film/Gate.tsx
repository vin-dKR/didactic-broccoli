"use client";

import gsap from "gsap";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { engine } from "./engine";
import { sound } from "./sound";
import { useFilm } from "./store";

const small = "(max-width: 899px), (pointer: coarse) and (max-width: 1100px)";
const useSmall = () =>
  useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(small);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(small).matches,
    () => false,
  );

/** no ticket, straight to a scene */
function enterAt(id: string) {
  engine.lock(false);
  useFilm.getState().set({ entered: true });
  engine.goTo(id);
  engine.play();
}

export function Gate() {
  const entered = useFilm((s) => s.entered);
  const skip = useFilm((s) => s.skip);
  const [gone, setGone] = useState(false);
  const [anyway, setAnyway] = useState(false);
  const isSmall = useSmall();
  if (gone || skip) return null;
  if (isSmall && !anyway && !entered) return <PhoneGate onWatch={() => setAnyway(true)} />;
  return <Ticket onGone={() => setGone(true)} />;
}

function Ticket({ onGone }: { onGone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const torn = useRef(false);

  const tear = () => {
    const el = root.current;
    if (!el || torn.current) return;
    torn.current = true;
    sound.unlock();
    sound.fx("tear", 1, 1, true);
    const q = gsap.utils.selector(el);
    gsap
      .timeline({ onComplete: onGone })
      .to(q("[data-stub]"), { rotate: 9, x: 26, y: 8, duration: 0.28, ease: "power2.out" })
      .to(q("[data-stub]"), { rotate: 38, x: 190, y: 620, opacity: 0, duration: 0.8, ease: "power2.in" })
      .to(q("[data-main]"), { rotate: -3, y: -26, scale: 0.97, duration: 0.7, ease: "power2.out" }, 0.25)
      .to(q("[data-ui]"), { opacity: 0, duration: 0.3 }, 0)
      .add(() => {
        engine.lock(false);
        useFilm.getState().set({ entered: true });
        engine.goTo("cert");
        engine.play();
      }, 0.95)
      .to(el, { opacity: 0, duration: 0.8, ease: "power1.inOut" }, 0.95);
  };

  return (
    <div ref={root} className="fixed inset-0 z-50 overflow-y-auto bg-[#120807]">
      {/* the projector is already on */}
      <div aria-hidden className="pointer-events-none fixed inset-0 bg-[radial-gradient(60%_50%_at_50%_42%,rgb(255_190_140/.16),transparent_70%)]" />
      <div className="relative flex min-h-full flex-col items-center justify-center px-5 py-10">
        <button
          onClick={tear}
          aria-label="Tear the ticket and start the film"
          className="group relative flex h-[clamp(230px,24vw,320px)] w-[min(860px,94vw)] rotate-[-1.2deg] cursor-pointer text-left text-[#7c1712] drop-shadow-[0_30px_40px_rgb(0_0_0/.6)] transition-transform duration-300 hover:rotate-0"
        >
          <div data-main className="ticket-paper relative flex min-w-0 flex-1 flex-col justify-between py-[4%] pr-[4%] pl-[5%] [mask:radial-gradient(circle_11px_at_right_0,#0000_98%,#000)_top/100%_51%_no-repeat,radial-gradient(circle_11px_at_right_100%,#0000_98%,#000)_bottom/100%_51%_no-repeat]">
            <span className="flex items-baseline justify-between gap-4">
              <span className="font-dev text-[clamp(17px,1.9vw,26px)] leading-none font-bold">मुर्मू टॉकीज़</span>
              <span className="text-[clamp(14px,1.2vw,17px)] font-semibold">Murmu Talkies</span>
            </span>
            <span className="font-tall text-[clamp(60px,11.4vw,152px)] leading-[0.86] whitespace-nowrap uppercase">The Guy on the Left</span>
            <span className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 text-[clamp(14px,1.25vw,17px)] leading-tight font-medium">
              <span>
                Admit one{" "}
                <span className="font-hand ml-1 border-b border-[#7c1712]/50 text-[1.5em] font-bold text-[#22358f]">Rajeev Kachhap</span>
              </span>
              <span>Seat: centre</span>
              <span>₹0 and eight minutes</span>
            </span>
          </div>
          <div data-stub className="ticket-paper relative flex w-[19%] min-w-[84px] origin-bottom-left flex-col items-center justify-between border-l-2 border-dashed border-[#7c1712]/45 py-[4%] [mask:radial-gradient(circle_11px_at_left_0,#0000_98%,#000)_top/100%_51%_no-repeat,radial-gradient(circle_11px_at_left_100%,#0000_98%,#000)_bottom/100%_51%_no-repeat]">
            <span className="text-[clamp(14px,1.2vw,17px)] font-semibold">Tear here</span>
            <span className="font-tall text-[clamp(52px,7vw,96px)] leading-none">1</span>
            <span className="text-[clamp(14px,1.2vw,17px)] font-semibold tabular-nums">000001</span>
          </div>
        </button>
        <div data-ui className="mt-12 flex flex-col items-center gap-4 text-center">
          <button onClick={tear} className="rounded bg-door px-7 py-3.5 text-[19px] font-semibold text-white hover:bg-[#c94433]">
            Tear the ticket
          </button>
          <p className="max-w-[34em] text-[17px] leading-[1.5] text-bone/80">
            Turn the sound on. It plays by itself, like a film.
            <br />
            Space pauses it, and you can always scroll at your own speed.
          </p>
          <button onClick={() => { onGone(); enterAt("files"); }} className="text-[17px] text-bone/80 underline decoration-bone/40 underline-offset-4 hover:text-bone hover:decoration-bone">
            In a hurry? Go straight to the ideas
          </button>
        </div>
      </div>
    </div>
  );
}

function PhoneGate({ onWatch }: { onWatch: () => void }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window === "undefined" ? "" : window.location.origin;
  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-center overflow-y-auto bg-[#120807] px-6 py-10">
      <p className="font-dev text-[19px] font-bold text-[#f1b7a3]">मुर्मू टॉकीज़</p>
      <h1 className="mt-4 text-[clamp(38px,11vw,60px)] leading-[0.98] font-extrabold tight">Bhai, not on the phone.</h1>
      <p className="mt-5 text-[18px] leading-[1.5] text-bone/80">
        I built this film for a laptop. On a phone it&apos;s like watching Baahubali on a wristwatch. Send yourself the link and open it on the big screen.
      </p>
      <div className="mt-8 grid gap-3">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`Open this on the laptop: ${url}`)}`}
          className="rounded bg-door px-5 py-4 text-center text-[18px] font-semibold"
        >
          WhatsApp it to myself
        </a>
        <button
          onClick={() => navigator.clipboard.writeText(url).then(() => setCopied(true), () => {})}
          className="rounded border border-white/30 px-5 py-4 text-[18px]"
        >
          {copied ? "Copied" : "Copy the link"}
        </button>
      </div>
      <p className="mt-8 text-[17px] text-bone/70">
        One thing does work on a phone:{" "}
        <Link href="/roadmap" className="text-bone underline underline-offset-4">your plan from 1 to 100</Link>. Or{" "}
        <button onClick={onWatch} className="text-bone underline underline-offset-4">watch it here anyway</button>.
      </p>
    </div>
  );
}
