"use client";

import { useEffect, useRef } from "react";
import { VideoCard } from "../VideoCard";
import { engine } from "../engine";
import { drawFrame, ease, fit, lerp, loadFrame, loadFrames, seq, span, strip } from "../frames";
import { Scene } from "../Scene";

const DOOR = seq("door", 40);
const NOTE = seq("note", 7);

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

      // the bulb wakes up, badly
      const on = span(p, 0.305, 0.4);
      if (on > 0) {
        const flicker = on < 1 ? (Math.sin(p * 1900) > 0.1 || on > 0.72 ? 1 : 0.12) : 1;
        const s = Math.max(w / 1280, h / 600) * shot.zoom;
        const bx = w / 2 + (0.34 - shot.cx) * 1280 * s;
        const by = y + h / 2 + (0.335 - 0.5) * 600 * s;
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, w * 0.42);
        const a = flicker * Math.min(1, on * 1.6);
        g.addColorStop(0, `rgba(255,236,200,${0.95 * a})`);
        g.addColorStop(0.045, `rgba(255,214,150,${0.6 * a})`);
        g.addColorStop(0.3, `rgba(255,170,90,${0.2 * a})`);
        g.addColorStop(1, "rgba(255,150,70,0)");
        ctx.globalCompositeOperation = "screen";
        ctx.fillStyle = g;
        ctx.fillRect(0, y, w, h);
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
        [0.01, "crickets", 0.8], [0.045, "boom", 0.9], [0.2, "creak", 0.7], [0.305, "buzz", 0.9], [0.4, "torch", 0.8], [0.43, "vine", 0.8],
        [0.455, "whoosh", 0.35], [0.53, "paper", 0.9], [0.61, "heartbeat", 1], [0.68, "paper", 1], [0.74, "heartbeat", 1], [0.8, "riser", 0.55], [0.885, "boom", 1.1],
      ]}
    >
      <div className="absolute inset-0">
        <canvas ref={canvas} className="size-full" role="img" aria-label="Frames from Vinod's short film Escape: a man walks to a red door, leaves a note on a desk, and the note says RUN." />
      </div>
      {/* the whole film is one click away while the narrator makes fun of its views */}
      <div data-escape className="frame pointer-events-none">
        <VideoCard clip="escape" label="Escape, the whole film" className="pointer-events-auto absolute! right-[2.6vw] bottom-[2.4vw] w-[clamp(150px,18vw,340px)] max-md:hidden" />
      </div>
    </Scene>
  );
}
