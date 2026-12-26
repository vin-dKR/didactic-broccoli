import gsap from "gsap";
import { SCRIPT, type Line } from "@/content/script";
import { SCENES, STARTS, TOTAL_DUR, TOTAL_LEN, barsAt, indexOf, lengthOf, locate, tOf } from "./scenes";
import { sound, type Fx } from "./sound";
import { useFilm } from "./store";

/** a sound that belongs to a moment in a scene */
export type Mark = [at: number, fx: Fx, gain?: number, rate?: number];

type Reg = {
  el: HTMLElement;
  tl: gsap.core.Timeline;
  /** live is true only while the film plays, so counters tick then and stay quiet when someone scrolls */
  onProgress?: (p: number, live: boolean, bar: number) => void;
  marks?: Mark[];
};
type How = "play" | "scroll" | "cut";

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

/** Film second at which each scene's music began. Neighbours with the same track share it without a break. */
const SCORE = SCENES.map((s, i) => {
  let j = i;
  while (j > 0 && SCENES[j - 1].music === s.music) j--;
  return STARTS[j].t;
});

/** The film. While it plays it runs on its own clock and never touches the page's scroll,
    so there is only one small thing to draw per frame. Scrolling moves the same film by hand.
    One rule for sound: you hear it only while the film plays, and always from the picture you see. */
class Engine {
  private regs = new Map<string, Reg>();
  private spacer: HTMLElement | null = null;
  private bars: HTMLElement[] = [];
  private vh = 1;
  private i = -1;
  private p = 0;
  private t = 0;
  private bar = -1;
  private line: Line | null = null;
  private waited = 0;
  private held = 0;
  private heldAt = "";
  private wasPlaying = false;
  /** where we last put the page ourselves; that movement is not somebody scrolling */
  private put = -1;
  /** scrolling by hand: where the page is, and where the picture is on its way there, both in screens */
  private aim = 0;
  private at = 0;
  private gliding = false;
  /** when the last frame was drawn. Kept here, so time spent paused never counts as film time */
  private clock = 0;
  /** counts every play and pause, so a slow start can tell that it has been cancelled */
  private turn = 0;
  /** just jumped while playing: stay quiet until the jumping stops */
  private quiet = false;
  private later = 0;
  /** where the music was when we paused, because it runs on while the film waits for him */
  private kept: { film: number; music: number } | null = null;
  private wheelAt = 0;
  private flick = false;
  private listeners = new Set<(seconds: number) => void>();
  private cleanup: (() => void) | null = null;
  seconds = 0;

  register(id: string, reg: Reg) {
    this.regs.set(id, reg);
    reg.el.style.visibility = "hidden";
    if (SCENES[this.i]?.id === id) this.i = -1;
    this.refresh();
    return () => {
      if (this.regs.get(id) === reg) this.regs.delete(id);
    };
  }

  start(spacer: HTMLElement, root: HTMLElement) {
    this.spacer = spacer;
    this.bars = [...root.querySelectorAll<HTMLElement>("[data-cinema]")];
    const onScroll = () => {
      if (!useFilm.getState().playing) this.scrolled();
    };
    const onResize = () => {
      this.refresh();
      if (this.i >= 0 && !useFilm.getState().playing && !this.gliding) this.settle();
    };
    const byHand = () => {
      const now = performance.now();
      // the tail of a flick that began before play was pressed is not a new hand on the wheel
      if (now - this.wheelAt > 160) this.flick = false;
      this.wheelAt = now;
      if (!this.flick) this.scrub();
    };
    const onHide = () => document.hidden && this.pause();

    // first in line, so the page is in the right place before anything scrolls it
    window.addEventListener("wheel", byHand, { passive: true, capture: true });
    window.addEventListener("touchmove", byHand, { passive: true, capture: true });
    gsap.ticker.lagSmoothing(0);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onHide);
    this.refresh();

    this.cleanup = () => {
      this.pause();
      this.still();
      window.removeEventListener("wheel", byHand, { capture: true });
      window.removeEventListener("touchmove", byHand, { capture: true });
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onHide);
    };
    return () => this.cleanup?.();
  }

  lock(on: boolean) {
    document.documentElement.style.overflow = on ? "hidden" : "";
  }

  /** redraw the frame we are on, after a resize or when a picture has loaded */
  refresh() {
    if (!this.spacer) return;
    this.vh = this.spacer.offsetHeight / (TOTAL_LEN + 1) || window.innerHeight;
    if (this.i >= 0) this.draw(this.i, this.p, "cut");
    else this.draw(...this.where(this.page()), "cut");
  }

  /** how far down the page is, in screens */
  private page() {
    return clamp(window.scrollY / this.vh, 0, TOTAL_LEN);
  }
  private where(at: number): [number, number] {
    let i = SCENES.length - 1;
    while (i > 0 && at < STARTS[i].len) i--;
    return [i, clamp((at - STARTS[i].len) / SCENES[i].len)];
  }
  private scrolled() {
    if (this.put >= 0 && Math.abs(window.scrollY - this.put) < 2) return;
    this.put = -1;
    this.aim = this.page();
    if (this.gliding) return;
    this.at = STARTS[this.i].len + this.p * SCENES[this.i].len;
    this.gliding = true;
    this.clock = performance.now() - 8;
    gsap.ticker.add(this.glide);
  }
  /** milliseconds since the last frame */
  private step() {
    const now = performance.now();
    const ms = now - this.clock;
    this.clock = now;
    return ms;
  }
  /** a mouse wheel moves the page in steps. The picture slides between them. */
  private glide = () => {
    const ms = Math.min(this.step(), 60);
    const far = this.aim - this.at;
    // a long way off is the End key or a dragged scrollbar: go there, don't fly through every scene on the way
    const there = Math.abs(far) < 0.0005 || Math.abs(far) > 6;
    this.at = there ? this.aim : this.at + far * (1 - Math.exp(-ms / 75));
    if (there) this.still();
    const [i, p] = this.where(this.at);
    if (i !== this.i || Math.abs(p - this.p) > 1e-6) this.draw(i, p, "scroll");
  };
  private still() {
    this.gliding = false;
    gsap.ticker.remove(this.glide);
  }

  private draw(i: number, p: number, how: How) {
    const def = SCENES[i];
    const live = how === "play" && !this.quiet;
    const moved = i !== this.i;
    const from = moved ? -1 : this.p;
    if (moved) {
      this.regs.forEach((r, id) => (r.el.style.visibility = id === def.id ? "visible" : "hidden"));
      this.i = i;
      useFilm.getState().set({ scene: def.id });
      if (live) sound.music(def.music);
      for (const s of SCENES.slice(i, i + 3)) sound.preload((SCRIPT[s.id] ?? []).flatMap((l) => (l.alt ? [l.id, l.alt.id] : [l.id])), s.music);
    }
    this.p = p;

    const bar = barsAt(def, p);
    if (Math.abs(bar - this.bar) > 0.0004) {
      this.bar = bar;
      for (const b of this.bars) b.style.transform = `scaleY(${bar.toFixed(4)})`;
    }

    const reg = this.regs.get(def.id);
    if (reg) {
      reg.tl.time(p);
      reg.onProgress?.(p, live, bar);
      if (live && reg.marks && p > from) for (const [at, fx, gain, rate] of reg.marks) if (at > from && at <= p) sound.fx(fx, gain, rate);
    }

    this.captionAt(def.id, p, live);
    this.seconds = STARTS[i].t + tOf(i, p);
    this.listeners.forEach((fn) => fn(this.seconds));
  }

  private lineAt(id: string, p: number) {
    return (SCRIPT[id] ?? []).find((l) => p >= l.at[0] && p <= l.at[1]) ?? null;
  }
  private pick(l: Line) {
    return l.alt && !useFilm.getState().hired ? l.alt : l;
  }
  /** the words follow the picture always, the voice only while it plays */
  private captionAt(id: string, p: number, live: boolean) {
    const l = this.lineAt(id, p);
    if (l === this.line) return;
    this.line = l;
    useFilm.getState().set({ line: l && this.pick(l) });
    if (l && live) sound.speak(this.pick(l).id, () => this.into(l));
  }
  /** how many seconds into this line the picture already is */
  private into(l: Line) {
    return Math.max(0, tOf(this.i, this.p) - tOf(this.i, l.at[0]));
  }

  onTime(fn: (seconds: number) => void) {
    this.listeners.add(fn);
    fn(this.seconds);
    return () => {
      this.listeners.delete(fn);
    };
  }

  /** put the page where the film is, so scrolling carries on from here */
  private settle() {
    const y = (STARTS[this.i].len + this.p * SCENES[this.i].len) * this.vh;
    this.put = y;
    window.scrollTo(0, y);
  }

  /** cut straight to a scene */
  goTo(id: string, p = 0) {
    const i = indexOf(id);
    if (i < 0) return;
    this.cutTo(i, p);
  }
  seek(seconds: number) {
    const [i, p] = locate(clamp(seconds, 0, TOTAL_DUR));
    this.cutTo(i, p);
  }
  private cutTo(i: number, p: number) {
    this.still();
    this.kept = null;
    this.heldAt = "";
    this.held = 0;
    if (useFilm.getState().playing) {
      // holding the arrow key makes many jumps: silent on the way, and sound from wherever it stops
      this.quiet = true;
      sound.silence(0.02);
      window.clearTimeout(this.later);
      this.later = window.setTimeout(() => useFilm.getState().playing && this.cue(), 130);
    }
    this.line = null;
    useFilm.getState().set({ line: null });
    this.draw(i, p, "cut");
    this.t = this.seconds;
    this.settle();
  }

  /** start every sound that belongs to this exact picture */
  private cue() {
    this.quiet = false;
    const { kept, line } = this;
    this.kept = null;
    const at = kept && Math.abs(kept.film - this.seconds) < 0.03 ? kept.music : this.seconds - SCORE[this.i];
    sound.roll(SCENES[this.i].music, Math.max(0, at), line && { id: this.pick(line).id, from: () => this.into(line) });
  }

  private tick = () => {
    const dt = Math.min(this.step(), 600) / 1000;
    const def = SCENES[this.i];

    // never run ahead of a voice that is still loading, but don't wait for ever either
    const soon = this.lineAt(def.id, clamp(this.p + 0.004));
    if (soon && !sound.ready(this.pick(soon).id) && this.waited < 3) {
      this.waited += dt;
      return;
    }
    this.waited = 0;

    if (def.hold && this.heldAt !== def.id && this.t + dt >= STARTS[this.i].t + tOf(this.i, def.hold[0])) {
      this.held += dt;
      if (this.held < def.hold[1]) return;
      this.heldAt = def.id;
      this.held = 0;
    }

    // the voice is the boss: if a slow frame let it get away, the picture catches up gently
    const said = this.line && sound.voiceAt(this.pick(this.line).id);
    const off = this.line && said !== null ? said - this.into(this.line) : 0;
    this.t = Math.min(TOTAL_DUR, this.t + dt + (Math.abs(off) > 0.045 ? clamp(off * 0.1, -dt * 0.6, 0.08) : 0));
    this.draw(...locate(this.t), "play");
    if (this.t >= TOTAL_DUR - 0.02) this.pause(1.6);
  };

  play() {
    const s = useFilm.getState();
    if (s.playing || this.i < 0) return;
    if (this.seconds >= TOTAL_DUR - 0.1) this.goTo(SCENES[0].id);
    this.still();
    this.t = this.seconds;
    this.flick = performance.now() - this.wheelAt < 160;
    s.set({ playing: true });
    const me = ++this.turn;
    sound.wake().then(() => {
      if (me !== this.turn) return;
      if (!this.quiet) this.cue();
      this.clock = performance.now();
      gsap.ticker.add(this.tick);
    });
  }
  /** picture and sound stop together, and nothing is left ringing */
  pause(fade = 0.03) {
    const was = useFilm.getState().playing;
    this.turn += 1;
    window.clearTimeout(this.later);
    this.quiet = false;
    if (was) {
      gsap.ticker.remove(this.tick);
      const music = sound.musicAt;
      this.kept = music === null ? null : { film: this.seconds, music };
      useFilm.getState().set({ playing: false });
    }
    sound.silence(fade);
    if (was) this.settle();
  }
  toggle() {
    if (useFilm.getState().playing) this.pause();
    else this.play();
  }
  /** a hand on the wheel takes over from the projector */
  scrub() {
    if (useFilm.getState().playing) this.pause();
  }

  /** something opened on top of the film: stop, and carry on when it closes */
  away() {
    this.wasPlaying = useFilm.getState().playing;
    this.pause();
  }
  back() {
    if (this.wasPlaying) this.play();
    this.wasPlaying = false;
  }

  /** for tests: how long each scene runs */
  lengths() {
    return Object.fromEntries(SCENES.map((s, i) => [s.id, +lengthOf(i).toFixed(1)]));
  }
}

export const engine = new Engine();
