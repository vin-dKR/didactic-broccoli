"use client";

import { useEffect, useRef } from "react";
import { PauseNote } from "../PauseNote";
import { VideoCard } from "../VideoCard";
import { engine } from "../engine";
import { drawFrame, ease, fit, lerp, loadFrame, loadFrames, seq, span, strip } from "../frames";
import { Scene } from "../Scene";

const DOOR = seq("door", 40);
const NOTE = seq("note", 7);

/** Where the bulb hangs in the last door frame, and how big its glass is, in that picture's own 1280 x 600 pixels.
    The light is drawn from here with the same camera as the picture, so it sits on the bulb in any window. */
const BULB = { x: 212, y: 108, r: 80 };
/** it tries three times before it stays on */
const TRIES = [[0, 0.07], [0.16, 0.21], [0.32, 0.42], [0.55, 2]];

/** Escape (2024), played by the scroll wheel. */
export function Run() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const all = [...loadFrames(DOOR), ...loadFrames(NOTE), loadFrame("/film/seq/hand.webp"), loadFrame("/film/seq/face.webp")];
    const redraw = () => engine.refresh();
    all.forEach((i) => i.addEventListener("load", redraw, { once: true }));
  }, []);

  const draw = (p: number, bar: number) => {
    const c = canvas.current && fit(canvas.current);
    if (!c) return;
    const { ctx, w } = c;
    const { y, h } = strip(w, c.h, bar);
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, c.h);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, y, w, h);
    ctx.clip();

    if (p < 0.445) {
      // push in on the red door, then hold on the bulb
      const f = span(p, 0, 0.32) * (DOOR.length - 1);
      const i = Math.floor(f);
      const shot = { zoom: 1.02 + 0.1 * span(p, 0.3, 0.445), cx: lerp(0.5, 0.47, span(p, 0.3, 0.445)) };
      drawFrame(ctx, loadFrame(DOOR[i]), w, h, shot, y);
      if (i < DOOR.length - 1) drawFrame(ctx, loadFrame(DOOR[i + 1]), w, h, { ...shot, alpha: ease(span(f - i, 0.1, 0.9)) }, y);

      // the bulb wakes up, badly. It waits for the camera to stop, so the light never slides off the glass.
      const on = span(p, 0.32, 0.4);
      if (on > 0) {
        const a = TRIES.some(([from, to]) => on >= from && on < to) ? 1 : 0.08;
        const s = Math.max(w / 1280, h / 600) * shot.zoom;
        const bx = w / 2 + (BULB.x - shot.cx * 1280) * s;
        const by = y + h / 2 + (BULB.y - 300) * s;
        const light = (r: number, stops: [number, string, number][]) => {
          const g = ctx.createRadialGradient(bx, by, 0, bx, by, r);
          for (const [at, rgb, alpha] of stops) g.addColorStop(at, `rgba(${rgb},${alpha * a})`);
          ctx.fillStyle = g;
          ctx.fillRect(0, y, w, h);
        };
        ctx.globalCompositeOperation = "screen";
        // the glass itself, then what it throws on the door
        light(BULB.r * s * 1.25, [[0, "255,250,232", 1], [0.38, "255,232,176", 0.92], [0.74, "255,190,104", 0.5], [1, "255,160,80", 0]]);
        light(w * 0.62, [[0, "255,196,120", 0.62], [0.22, "255,172,92", 0.34], [0.55, "255,150,70", 0.13], [1, "255,140,60", 0]]);
        ctx.globalCompositeOperation = "source-over";
      }
      const fadeIn = 1 - span(p, 0, 0.03);
      if (fadeIn > 0) {
        ctx.fillStyle = `rgba(0,0,0,${fadeIn})`;
        ctx.fillRect(0, y, w, h);
      }
    } else if (p < 0.455) {
      // a blink of black between shots
    } else if (p < 0.525) {
      drawFrame(ctx, loadFrame("/film/seq/hand.webp"), w, h, { zoom: 1.03 + 0.07 * span(p, 0.455, 0.525) }, y);
    } else if (p < 0.61) {
      drawFrame(ctx, loadFrame(NOTE[p < 0.56 ? 0 : 1]), w, h, { zoom: 1.04 + 0.05 * span(p, 0.525, 0.61), cy: 0.56 }, y);
    } else if (p < 0.68) {
      drawFrame(ctx, loadFrame("/film/seq/face.webp"), w, h, { zoom: 1.02 + 0.08 * span(p, 0.61, 0.68), cy: 0.4 }, y);
    } else {
      // he opens it; then the camera turns the page the right way up
      const f = span(p, 0.68, 0.795) * 4;
      const n = Math.min(4, Math.floor(f));
      const k = ease(span(p, 0.8, 0.885));
      const shot = {
        zoom: lerp(1.04, 2.34, k) + 0.06 * span(p, 0.885, 1),
        turn: lerp(0, 158.9, k),
        cx: lerp(0.5, 0.564, k),
        cy: lerp(0.55, 0.709, k),
      };
      drawFrame(ctx, loadFrame(NOTE[2 + n]), w, h, shot, y);
      if (n < 4) drawFrame(ctx, loadFrame(NOTE[3 + n]), w, h, { ...shot, alpha: ease(span(f - n, 0.45, 1)) }, y);
    }
    ctx.restore();
  };

  return (
    <Scene
      id="run"
      build={(tl, q) => tl.fromTo(q("[data-escape]"), { autoAlpha: 0, x: 60 }, { autoAlpha: 1, x: 0, duration: 0.02, ease: "power2.out" }, 0.31).to(q("[data-escape]"), { autoAlpha: 0, duration: 0.01 }, 0.445)}
      onProgress={(p, _live, bar) => draw(p, bar)}
      marks={[
        [0.01, "crickets", 0.8], [0.045, "boom", 0.9], [0.2, "creak", 0.7], [0.32, "buzz", 0.9], [0.364, "torch", 0.8], [0.43, "vine", 0.8],
        [0.455, "whoosh", 0.35], [0.53, "paper", 0.9], [0.61, "heartbeat", 1], [0.68, "paper", 1], [0.74, "heartbeat", 1], [0.8, "riser", 0.55], [0.885, "boom", 1.1],
      ]}
    >
      <div className="absolute inset-0">
        <canvas ref={canvas} className="size-full" role="img" aria-label="Frames from Vinod's short film Escape: a man walks to a red door, leaves a note on a desk, and the note says RUN." />
      </div>
      {/* the whole film is one click away while the narrator makes fun of its views */}
      <div data-escape className="frame pointer-events-none">
        <div className="absolute right-[2.6vw] bottom-[2.4vw] w-[clamp(150px,18vw,340px)] max-md:hidden">
          <PauseNote way="down" a="28 views so far." b="Be number 29." more="The whole film is 57 seconds." clip="escape" />
          <VideoCard clip="escape" label="Escape, the whole film" className="pointer-events-auto w-full" />
        </div>
      </div>
    </Scene>
  );
}
