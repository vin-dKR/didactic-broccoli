"use client";

import { Scene } from "../Scene";

/** Rajeev's post, on the same desk. */
export function Note() {
  return (
    <Scene
      id="note"
      marks={[[0.03, "whoosh", 0.7], [0.115, "thud", 1.1], [0.32, "swish", 0.5], [0.63, "drop", 0.6]]}
      build={(tl, q) => {
        tl.fromTo(q("[data-paper]"), { rotate: 17, scale: 1.5, y: "-70vh" }, { rotate: -3.2, scale: 1, y: 0, duration: 0.09, ease: "power2.in" }, 0.03)
          .to(q("[data-cam]"), { scale: 1.13, duration: 0.6 }, 0.14)
          .fromTo(q("[data-mark]"), { backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%", duration: 0.14 }, 0.32)
          .to(q("[data-rest]"), { opacity: 0.16, duration: 0.06 }, 0.63)
          .to(q("[data-cam]"), { opacity: 0, duration: 0.08 }, 0.91);
      }}
    >
      <div className="frame max-md:[--fh:64svh] max-md:[--ft:9svh]">
        <div data-cam className="absolute inset-0 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/film/stills/desk.webp" alt="" className="absolute inset-0 size-full object-cover brightness-[.55]" />
          <div data-paper className="paper relative w-[min(47vw,900px)] px-[3vw] py-[2.5vw] max-md:w-[86vw] max-md:p-5 text-[clamp(14px,1.62vw,30px)] leading-[1.32] font-semibold text-[#17131a] shadow-[0_26px_40px_rgb(0_0_0/.55)]">
            <p data-rest className="text-[1.3em] font-extrabold">WE ARE HIRING! 🚀</p>
            <p data-rest className="mt-[.8em]">
              Looking for a talented and creative person from my city, Ranchi, who is passionate about YouTube, content creation and developing unique video ideas.
            </p>
            <p className="mt-[.8em]">
              <span data-mark className="bg-[linear-gradient(#ffe06b,#ffe06b)] bg-left bg-no-repeat box-decoration-clone py-[.1em]">Creativity matters more than experience!</span>
            </p>
            <p data-rest className="mt-[.8em]">Interested? Get in touch.</p>
          </div>
        </div>
      </div>
    </Scene>
  );
}
