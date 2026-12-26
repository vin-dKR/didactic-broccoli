import { SCRIPT, type Line } from "@/content/script";
import voice from "@/content/voice.json";
import type { Track } from "./sound";

/** Running order.
    len   screens of scroll
    dur   seconds of picture. The voice stretches this when it needs longer.
    bars  the black bars: 0 open, 1 closed, or [from, to, start, end] when they move during the scene
    hold  [where, seconds]: the film waits here for the viewer, then carries on by itself */
export type SceneDef = {
  id: string;
  len: number;
  dur: number;
  bars: 0 | 1 | [from: number, to: number, start: number, end: number];
  music: Track;
  chapter?: string;
  hold?: [at: number, seconds: number];
};

export const SCENES: SceneDef[] = [
  { id: "cert", len: 1.8, dur: 8, bars: 0, music: "thriller", chapter: "Certificate" },
  { id: "run", len: 7, dur: 29, bars: [0, 1, 0.045, 0.15], music: "thriller", chapter: "The note" },
  { id: "note", len: 3, dur: 15, bars: 1, music: "dusk" },
  { id: "title", len: 2.6, dur: 10, bars: 1, music: "dusk", chapter: "Title" },
  { id: "find", len: 6, dur: 30, bars: 1, music: "dusk", chapter: "Far left" },
  { id: "take_code", len: 2.2, dur: 10, bars: 1, music: "hustle", chapter: "I filmed it" },
  { id: "take_meme", len: 4.4, dur: 26, bars: 1, music: "hustle", chapter: "Aalsi Kauaa" },
  { id: "take_app", len: 2.6, dur: 14, bars: 1, music: "hustle", chapter: "Takes" },
  { id: "take_job", len: 2.4, dur: 13, bars: 1, music: "hustle" },
  { id: "take_phone", len: 2, dur: 8, bars: 1, music: "hustle" },
  { id: "take_live", len: 2.4, dur: 13, bars: 1, music: "hustle" },
  { id: "take_speed", len: 3, dur: 16, bars: 1, music: "hustle" },
  { id: "take_end", len: 1.8, dur: 9, bars: [1, 0, 0.12, 0.42], music: "hustle" },
  { id: "interval", len: 1.5, dur: 8, bars: 0, music: "interval", chapter: "Interval" },
  { id: "dots", len: 6.5, dur: 34, bars: 0, music: "story", chapter: "221 videos" },
  { id: "love", len: 5, dur: 27, bars: 0, music: "story" },
  { id: "notes", len: 6, dur: 36, bars: 0, music: "story", chapter: "Three notes" },
  { id: "files", len: 10, dur: 66, bars: 0, music: "office", chapter: "The ideas" },
  { id: "why", len: 3.4, dur: 24, bars: 0, music: "play", chapter: "1 to 100" },
  { id: "board", len: 4, dur: 22, bars: 0, music: "play" },
  { id: "crew", len: 4, dur: 20, bars: [0, 1, 0, 0.08], music: "heart", chapter: "The empty line", hold: [0.93, 14] },
  { id: "yes", len: 3, dur: 18, bars: 1, music: "heart", chapter: "Contact" },
  { id: "roll", len: 4.5, dur: 26, bars: 1, music: "heart", chapter: "Credits", hold: [0.97, 4] },
  { id: "post", len: 2.4, dur: 13, bars: 1, music: "night" },
];

const secs = voice as Record<string, number>;
/** a short breath after every line */
const BREATH = 0.45;
const read = (id: string, say: string) => secs[id] ?? 0.6 + say.length * 0.07;
const spoken = (l: Line) => Math.max(read(l.id, l.say), l.alt ? read(l.alt.id, l.alt.say) : 0);

/** Picture and voice share one clock. Wherever a line is spoken the picture slows down to fit it;
    where nobody is talking it keeps its own pace. Points are [progress, seconds]. */
const MAPS = SCENES.map((s) => {
  const pts: [number, number][] = [[0, 0]];
  let p = 0;
  let t = 0;
  for (const l of SCRIPT[s.id] ?? []) {
    const [a, b] = l.at;
    t += Math.max(0, a - p) * s.dur;
    pts.push([a, t]);
    t += Math.max(spoken(l) + BREATH, (b - a) * s.dur * 0.5);
    pts.push([b, t]);
    p = b;
  }
  pts.push([1, t + (1 - p) * s.dur]);
  return pts;
});

const bend = (pts: [number, number][], x: number, from: 0 | 1, to: 0 | 1) => {
  let k = 1;
  while (k < pts.length - 1 && x > pts[k][from]) k++;
  const a = pts[k - 1];
  const b = pts[k];
  const d = b[from] - a[from];
  return d <= 0 ? b[to] : a[to] + ((b[to] - a[to]) * Math.min(1, Math.max(0, (x - a[from]) / d)));
};
/** progress inside scene i to seconds inside scene i, and back */
export const tOf = (i: number, p: number) => bend(MAPS[i], p, 0, 1);
export const pOf = (i: number, t: number) => bend(MAPS[i], t, 1, 0);
export const lengthOf = (i: number) => MAPS[i][MAPS[i].length - 1][1];

export const TOTAL_LEN = SCENES.reduce((a, s) => a + s.len, 0);

let l = 0;
let t = 0;
/** where every scene starts, in screens and in seconds */
export const STARTS = SCENES.map((s, i) => {
  const at = { len: l, t };
  l += s.len;
  t += lengthOf(i);
  return at;
});
export const TOTAL_DUR = t;

export const indexOf = (id: string) => SCENES.findIndex((s) => s.id === id);

/** the scene playing at a given second */
export function locate(sec: number): [scene: number, progress: number] {
  let i = SCENES.length - 1;
  while (i > 0 && sec < STARTS[i].t) i--;
  return [i, pOf(i, sec - STARTS[i].t)];
}

const soft = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
/** how closed the black bars are, 0 to 1 */
export function barsAt(s: SceneDef, p: number) {
  if (typeof s.bars === "number") return s.bars;
  const [from, to, a, b] = s.bars;
  return from + (to - from) * soft(Math.min(1, Math.max(0, (p - a) / (b - a))));
}

export const CHAPTERS = SCENES.reduce<{ id: string; label: string; from: number; dur: number }[]>((acc, s, i) => {
  if (s.chapter) acc.push({ id: s.id, label: s.chapter, from: STARTS[i].t, dur: lengthOf(i) });
  else acc[acc.length - 1].dur += lengthOf(i);
  return acc;
}, []);

export const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
