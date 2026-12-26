"use client";

import { useEffect, useRef, useState } from "react";
import { Bars, Player, Subtitles } from "./Chrome";
import { ClipPlayer } from "./ClipPlayer";
import { engine } from "./engine";
import { Gate } from "./Gate";
import { TOTAL_LEN, indexOf } from "./scenes";
import { BoardScene } from "./scenes/BoardScene";
import { Certificate } from "./scenes/Certificate";
import { Crew } from "./scenes/Crew";
import { Dots } from "./scenes/Dots";
import { Files } from "./scenes/Files";
import { FindMe } from "./scenes/FindMe";
import { Interval } from "./scenes/Interval";
import { Kauaa } from "./scenes/Kauaa";
import { Love } from "./scenes/Love";
import { Note } from "./scenes/Note";
import { Notes } from "./scenes/Notes";
import { Post } from "./scenes/Post";
import { Roll } from "./scenes/Roll";
import { Run } from "./scenes/Run";
import { Takes } from "./scenes/Takes";
import { Title } from "./scenes/Title";
import { Why } from "./scenes/Why";
import { Yes } from "./scenes/Yes";
import { sound } from "./sound";
import { useFilm } from "./store";

export function Film() {
  const spacer = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!spacer.current || !root.current) return;
    useFilm.persist.rehydrate();
    sound.mute(useFilm.getState().muted);
    sound.preloadFx();
    const stop = engine.start(spacer.current, root.current);
    if (process.env.NODE_ENV === "development") Object.assign(window, { film: engine, filmState: useFilm, filmSound: sound });

    // a link like /#files skips the ticket and opens the film at that scene
    const id = window.location.hash.slice(1);
    if (id && indexOf(id) >= 0) {
      useFilm.getState().set({ entered: true, skip: true });
      engine.goTo(id, 0.02);
    } else if (!useFilm.getState().entered) {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
      engine.lock(true);
    }
    return stop;
  }, []);

  return (
    <main ref={root} data-film>
      <div ref={spacer} aria-hidden style={{ height: `${(TOTAL_LEN + 1) * 100}svh` }} />
      {/* click the picture to pause it, like any video */}
      <div className="fixed inset-0 bg-black" onClick={(e) => !(e.target as Element).closest("button,a,dialog,input") && engine.toggle()}>
        <Certificate />
        <Run />
        <Note />
        <Title />
        <FindMe />
        <Takes />
        <Kauaa />
        <Interval />
        <Dots />
        <Love />
        <Notes />
        <Files />
        <Why />
        <BoardScene />
        <Crew />
        <Yes />
        <Roll />
        <Post />
      </div>
      <Bars />
      <div aria-hidden className="grain" />
      <Subtitles />
      <Player />
      <ColdStart />
      <ClipPlayer />
      <Gate />
    </main>
  );
}

/** arrived by a direct link: browsers want one click before they allow sound */
function ColdStart() {
  const skip = useFilm((s) => s.skip);
  const playing = useFilm((s) => s.playing);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (!skip) return;
    // once is enough: however the film starts, this button never comes back
    const go = () => setGone(true);
    const stop = useFilm.subscribe((s) => s.playing && go());
    window.addEventListener("wheel", go, { once: true, passive: true });
    window.addEventListener("touchmove", go, { once: true, passive: true });
    return () => {
      stop();
      window.removeEventListener("wheel", go);
      window.removeEventListener("touchmove", go);
    };
  }, [skip]);
  if (!skip || gone || playing) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-30 grid place-items-center">
      <button
        onClick={() => {
          setGone(true);
          engine.play();
        }}
        className="pointer-events-auto flex items-center gap-4 rounded-full bg-door py-4 pr-8 pl-6 text-[22px] font-bold text-white shadow-[0_14px_40px_rgb(0_0_0/.6)] hover:bg-[#c94433]"
      >
        <svg width="26" height="26" viewBox="0 0 18 18" fill="currentColor" aria-hidden><path d="M3 1.500v15l13-7.500z" /></svg>
        Play with sound
      </button>
    </div>
  );
}
