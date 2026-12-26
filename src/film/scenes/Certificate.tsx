"use client";

import { Scene } from "../Scene";

/** Every Indian film opens with this page, filling the whole screen. */
export function Certificate() {
  return (
    <Scene
      id="cert"
      className="bg-black"
      build={(tl, q) => {
        tl.fromTo(q("[data-cert]"), { opacity: 0 }, { opacity: 1, duration: 0.07 }, 0)
          .fromTo(q("[data-cert]"), { scale: 1 }, { scale: 1.018, duration: 0.9 }, 0)
          .fromTo(q("[data-seal]"), { autoAlpha: 0, scale: 2.4, rotate: -18 }, { autoAlpha: 1, scale: 1, rotate: -7, duration: 0.035, ease: "power3.in" }, 0.44)
          .to(q("[data-cert]"), { yPercent: -7, opacity: 0, duration: 0.13, ease: "power1.in" }, 0.87);
      }}
      marks={[[0, "projector", 0.7], [0.475, "stamp", 1]]}
    >
      <div data-cert className="paper absolute inset-0 p-[clamp(12px,1.7vw,30px)] text-[#2a211c]">
        <div className="flex h-full flex-col items-center justify-between border-[5px] border-double border-[#2a211c] px-[4vw] pt-[4.2svh] pb-[calc(2svh+104px)] text-center">
          <div>
            <p className="text-[clamp(20px,2.9vw,52px)] leading-[1.05] font-extrabold">Central Board of Job Applications</p>
            <p className="mt-1 text-[clamp(14px,1.15vw,20px)] text-[#2a211c]/75">(this is not a real board)</p>
          </div>
          <p className="font-type text-[clamp(15px,1.5vw,27px)] leading-[1.35]">This is to certify that the Hindi, colour film</p>
          <p className="font-tall text-[min(15vw,23svh)] leading-[0.9] uppercase max-md:text-[21vw]">The Guy on the Left</p>
          <p className="font-type max-w-[38em] text-[clamp(15px,1.5vw,27px)] leading-[1.35]">
            has been passed for viewing by exactly one person, <b>Rajeev Kachhap of Ranchi</b>, and nobody else should enjoy it as much.
          </p>
          <div className="font-type grid w-full grid-cols-3 items-end text-[clamp(13px,1.25vw,22px)] leading-[1.35] max-md:grid-cols-1 max-md:gap-3">
            <p className="text-left max-md:text-center">
              Applicant
              <br />
              <b>Vinod Kumar Murmu</b>
            </p>
            <div className="grid place-items-center">
              <p data-seal className="stamp-ink grid place-items-center rounded-full border-[5px] border-stamp px-[2.6vw] py-[.8vw] font-sans text-[clamp(14px,1.25vw,22px)] leading-none font-semibold text-stamp max-md:px-7 max-md:py-2">
                <b className="text-[clamp(34px,4.6vw,82px)] leading-[0.95]">UA</b>
                Under audition
              </p>
            </div>
            <p className="text-right max-md:text-center">
              Warning
              <br />
              <b>Muting this film is injurious to it</b>
            </p>
          </div>
        </div>
      </div>
    </Scene>
  );
}
