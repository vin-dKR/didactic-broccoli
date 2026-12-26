// Every sound effect in the film, made from scratch with maths. Run: npm run sfx
// Nothing is sampled, so there is nothing to license.
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SR = 44100;
const OUT = fileURLToPath(new URL("../public/film/sfx/", import.meta.url));
const { sin, PI, exp, min, max, abs, tanh, floor, pow } = Math;
const TAU = 2 * PI;

/* ---------- small toolbox ---------- */
let seed = 7;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const white = () => rnd() * 2 - 1;
const mk = (sec, f) => {
  const b = new Float32Array(floor(sec * SR));
  if (f) for (let i = 0; i < b.length; i++) b[i] = f(i / SR, i);
  return b;
};
const lerp = (a, b, k) => a + (b - a) * min(1, max(0, k));
const hit = (t, d, a = 0.002) => (t < 0 ? 0 : min(1, t / a) * exp(-t / d));
const bell = (t, len, peak = 0.5) => (t < 0 || t > len ? 0 : t < len * peak ? sin((PI / 2) * (t / (len * peak))) : sin((PI / 2) * ((len - t) / (len * (1 - peak)))));
const add = (to, from, at = 0, g = 1) => {
  const o = floor(at * SR);
  for (let i = 0; i < from.length && i + o < to.length; i++) if (i + o >= 0) to[i + o] += from[i] * g;
  return to;
};
/** state variable filter; f can change on every sample */
const svf = (x, type, f, q = 0.8) => {
  let lo = 0, ba = 0;
  const y = new Float32Array(x.length);
  for (let i = 0; i < x.length; i++) {
    const fc = min(9000, typeof f === "function" ? f(i / SR) : f);
    const k = 2 * sin((PI * fc) / SR);
    for (let s = 0; s < 2; s++) {
      lo += (k / 2) * ba * 1.0;
      const hi = x[i] - lo - (1 / q) * ba;
      ba += (k / 2) * hi;
    }
    y[i] = type === "lp" ? lo : type === "bp" ? ba : x[i] - lo - (1 / q) * ba;
  }
  return y;
};
const nz = (sec, env = () => 1) => mk(sec, (t) => white() * env(t));
/** a tone whose pitch moves */
const tone = (sec, freq, env, shape = sin) => {
  let ph = 0;
  return mk(sec, (t) => {
    ph += (TAU * (typeof freq === "function" ? freq(t) : freq)) / SR;
    return shape(ph) * env(t);
  });
};
const saw = (ph) => 2 * ((ph / TAU) % 1) - 1;
/** warm brass from a stack of partials that open up with loudness */
const brass = (sec, freq, env, bright = 1) => {
  let ph = 0;
  return mk(sec, (t) => {
    ph += (TAU * freq(t)) / SR;
    const e = env(t);
    let v = 0;
    for (let n = 1; n <= 11; n++) v += (sin(ph * n) / n) * exp(-(n - 1) * (0.62 - 0.42 * e * bright));
    return v * e;
  });
};
/** Schroeder reverb, stereo out */
const room = (x, size = 0.8, wet = 0.3, tail = 1) => {
  const n = x.length + floor(tail * SR);
  const make = (spread) => {
    const out = new Float32Array(n);
    for (const d of [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617]) {
      const len = d + spread, buf = new Float32Array(len);
      let k = 0, lp = 0;
      for (let i = 0; i < n; i++) {
        const y = buf[k];
        lp = y * 0.72 + lp * 0.28;
        buf[k] = (i < x.length ? x[i] : 0) * 0.03 + lp * (0.7 + size * 0.28);
        out[i] += y;
        k = (k + 1) % len;
      }
    }
    for (const d of [556, 441, 341, 225]) {
      const len = d + spread, buf = new Float32Array(len);
      let k = 0;
      for (let i = 0; i < n; i++) {
        const y = buf[k], v = out[i] + y * 0.5;
        buf[k] = v;
        out[i] = y - v * 0.5;
        k = (k + 1) % len;
      }
    }
    for (let i = 0; i < n; i++) out[i] = out[i] * wet * 5 + (i < x.length ? x[i] : 0) * (1 - wet * 0.4);
    return out;
  };
  return [make(0), make(23)];
};
/** move a mono sound across the room */
const pan = (x, from, to) => {
  const L = new Float32Array(x.length), R = new Float32Array(x.length);
  for (let i = 0; i < x.length; i++) {
    const p = (lerp(from, to, i / x.length) + 1) * (PI / 4);
    L[i] = x[i] * Math.cos(p) * 1.2;
    R[i] = x[i] * sin(p) * 1.2;
  }
  return [L, R];
};
const drive = (x, g) => x.map((v) => tanh(v * g));
const sum = (sec, ...parts) => parts.reduce((b, [x, at = 0, g = 1]) => add(b, x, at, g), mk(sec));

/* ---------- the sounds ---------- */
const thump = (f1, f2, d, g = 1) => tone(d * 6, (t) => f2 + (f1 - f2) * exp(-t / (d * 0.28)), (t) => hit(t, d) * g);
const clack = (f, d = 0.012, q = 3) => svf(nz(d * 7, (t) => hit(t, d, 0.0004)), "bp", f, q);
const chime = (f, d, parts = [[1, 1], [2.76, 0.45], [5.4, 0.22], [8.9, 0.1]]) => mk(d * 5, (t) => parts.reduce((a, [m, g]) => a + sin(TAU * f * m * t) * g * hit(t, d / pow(m, 0.6), 0.001), 0));
const wood = (f, d = 0.16) => mk(d * 6, (t) => sin(TAU * f * t) * hit(t, d) + sin(TAU * f * 3.9 * t) * 0.35 * hit(t, d * 0.22));
const grains = (sec, rate, env, hz) => {
  const e = mk(sec);
  for (let t = 0; t < sec; t += -Math.log(1 - rnd()) / rate(t)) add(e, mk(0.012, (u) => exp(-u / (0.0012 + rnd() * 0.003))), t, 0.3 + rnd());
  return svf(mk(sec, (t, i) => white() * e[i] * env(t)), "hp", hz, 0.8);
};
const clap = () => svf(nz(0.05, (t) => hit(t, 0.008 + rnd() * 0.008, 0.0005)), "bp", 800 + rnd() * 1700, 1.4);

const S = {
  tick: () => sum(0.05, [clack(2600, 0.004, 5)], [tone(0.03, 1750, (t) => hit(t, 0.005, 0.0004)), 0, 0.5]),
  blip: () => tone(0.11, (t) => 760 + 240 * exp(-t / 0.01), (t) => hit(t, 0.028, 0.002)),
  pop: () => tone(0.2, (t) => 260 + 900 * (1 - exp(-t / 0.03)), (t) => hit(t, 0.034, 0.002)),
  key: () => sum(0.16, [clack(3100, 0.006, 4)], [clack(900, 0.018, 3), 0.012, 0.9], [thump(190, 120, 0.02), 0.004, 0.5]),
  torch: () => sum(0.2, [clack(2300, 0.005, 6)], [clack(1500, 0.008, 5), 0.055, 0.8]),
  shutter: () => sum(0.36, [clack(2700, 0.012, 2)], [clack(1300, 0.018, 2), 0.02, 0.8], [clack(2100, 0.016, 2), 0.13, 0.9], [thump(150, 90, 0.018), 0.13, 0.5]),
  thud: () => room(sum(0.4, [thump(150, 62, 0.075)], [svf(nz(0.1, (t) => hit(t, 0.014)), "lp", 900), 0, 0.5]), 0.3, 0.16, 0.4),
  drum: () => room(sum(0.9, [thump(175, 72, 0.17)], [svf(nz(0.12, (t) => hit(t, 0.02)), "bp", 1500, 0.8), 0, 0.55], [tone(0.7, 146, (t) => hit(t, 0.1)), 0, 0.3]), 0.55, 0.26, 0.9),
  stamp: () => room(sum(0.5, [thump(135, 50, 0.085, 1.1)], [svf(nz(0.1, (t) => hit(t, 0.016)), "lp", 2200), 0, 0.8], [wood(310, 0.03), 0, 0.5], [clack(1900, 0.01, 1.5), 0.1, 0.18]), 0.25, 0.14, 0.4),
  boom: () => room(drive(sum(2.4, [tone(2.4, (t) => 31 + 72 * exp(-t / 0.12), (t) => hit(t, 0.62, 0.003))], [svf(nz(2.2, (t) => hit(t, 0.4)), "lp", 130), 0, 1.2], [svf(nz(0.1, (t) => hit(t, 0.02)), "lp", 1300), 0, 0.7]), 1.5), 0.92, 0.34, 1.9),
  // the comedy one: short, fat, over-driven, with a tail like an empty hall
  vine: () => room(drive(sum(1.1, [tone(1.1, (t) => 54 + 95 * exp(-t / 0.045), (t) => hit(t, 0.26, 0.002))], [tone(0.6, 108, (t) => hit(t, 0.12)), 0, 0.5], [svf(nz(0.08, (t) => hit(t, 0.012)), "lp", 1800), 0, 0.9]), 3.4), 0.86, 0.42, 1.5),
  whoosh: () => pan(svf(nz(0.75, (t) => bell(t, 0.75, 0.55)), "bp", (t) => 260 + 2300 * bell(t, 0.75, 0.6), 1.1), -0.7, 0.7),
  swish: () => pan(svf(nz(0.3, (t) => bell(t, 0.3, 0.45)), "bp", (t) => 900 + 3600 * bell(t, 0.3, 0.55), 1), 0.7, -0.4),
  drop: () => sum(0.75, [tone(0.42, (t) => 760 * exp(-t / 0.17) + 70, (t) => bell(t, 0.42, 0.12) * 0.7)], [thump(120, 52, 0.07), 0.4, 1]),
  ding: () => room(chime(1318, 0.34), 0.5, 0.2, 0.6),
  kaching: () => room(sum(1.3, [clack(1500, 0.012, 2)], [thump(170, 110, 0.03), 0, 0.5], [chime(2093, 0.22), 0.07, 0.8], [chime(2637, 0.3), 0.15, 0.9], ...Array.from({ length: 9 }, (_, i) => [chime(3300 + rnd() * 3000, 0.05), 0.2 + i * 0.035 + rnd() * 0.02, 0.2])), 0.4, 0.18, 0.5),
  riser: () => {
    const n = svf(nz(2.3, (t) => pow(t / 2.3, 2.2)), "bp", (t) => 250 + 5200 * pow(t / 2.3, 2), 1.4);
    const v = [1, 1.008, 1.5, 2.01].map((m) => tone(2.3, (t) => 98 * m * pow(2, (2 * t) / 2.3), (t) => pow(t / 2.3, 2) * 0.16, saw));
    return pan(sum(2.32, [n], ...v.map((x) => [svf(x, "lp", (t) => 300 + 3500 * pow(t / 2.3, 2)), 0, 1])), -0.15, 0.15);
  },
  heartbeat: () => sum(1.0, [thump(82, 44, 0.075), 0, 1], [thump(74, 40, 0.06), 0.27, 0.75]),
  crickets: () => {
    const one = (f, off, per, n) => mk(5.6, (t) => {
      const u = (t + off) % per, k = floor(u / 0.034);
      return k < n ? sin(TAU * f * t) * bell(u - k * 0.034, 0.024, 0.4) : 0;
    });
    const env = (x) => x.map((v, i) => v * min(1, i / SR / 0.8, (5.6 - i / SR) / 1.4));
    return [env(sum(5.6, [one(4350, 0.1, 0.62, 4)], [one(4720, 0.4, 0.83, 3), 0, 0.5])), env(sum(5.6, [one(4350, 0.1, 0.62, 4), 0, 0.45], [one(4080, 0.2, 0.74, 5), 0, 0.8]))];
  },
  creak: () => {
    const e = mk(1.15);
    let t = 0.02;
    while (t < 1.05) { add(e, mk(0.004, (u) => exp(-u / 0.0009)), t, 0.5 + rnd() * 0.5); t += 1 / (26 + 95 * bell(t, 1.1, 0.62) + rnd() * 9); }
    return room(sum(1.2, [svf(e, "bp", (u) => 430 + 260 * bell(u, 1.1, 0.6), 9)], [svf(e, "bp", (u) => 1050 + 420 * bell(u, 1.1, 0.6), 8), 0, 0.7], [svf(e, "bp", 2300, 6), 0, 0.3]), 0.5, 0.22, 0.6);
  },
  buzz: () => {
    const gate = [[0, 0.07], [0.12, 0.05], [0.24, 0.14], [0.44, 0.04], [0.55, 0.5]];
    const g = (t) => (gate.some(([a, l]) => t >= a && t < a + l) ? 1 : 0);
    return sum(1.1, [svf(tone(1.1, 100, (t) => g(t) * 0.8, saw), "bp", 1900, 0.9)], [tone(1.1, 100, (t) => g(t) * 0.25)], ...gate.map(([a]) => [clack(3800, 0.003, 3), a, 0.6]));
  },
  paper: () => grains(0.55, (t) => 260 * bell(t, 0.55, 0.3) + 20, (t) => bell(t, 0.55, 0.25), 1700),
  tear: () => sum(0.95, [grains(0.85, (t) => 420 + 700 * (t / 0.85), (t) => bell(t, 0.85, 0.7) * 0.9 + 0.1, 1300)], [svf(nz(0.85, (t) => bell(t, 0.85, 0.75) * 0.35), "bp", (t) => 1500 + 2600 * (t / 0.85), 0.9), 0, 0.8]),
  dice: () => {
    const b = mk(0.95);
    let t = 0, gap = 0.032;
    while (t < 0.8) { add(b, sum(0.1, [clack(1200 + rnd() * 1300, 0.007, 5)], [wood(520 + rnd() * 300, 0.012), 0, 0.5]), t, 0.5 + rnd() * 0.5); t += gap * (0.6 + rnd() * 0.8); gap *= 1.13; }
    return b;
  },
  ladder: () => room(sum(0.9, ...[523, 659, 784, 1047, 1319].map((f, i) => [wood(f, 0.13), i * 0.075, 0.8 + i * 0.05])), 0.4, 0.18, 0.5),
  snake: () => {
    const e = (t) => bell(t, 0.85, 0.2);
    return sum(1.2, [tone(0.85, (t) => 980 * exp(-t / 0.42) + 60 + 22 * sin(TAU * 7 * t), (t) => e(t) * 0.7)], [svf(nz(0.9, (t) => bell(t, 0.9, 0.6) * 0.5), "hp", 4200), 0, 0.9], [thump(120, 55, 0.06), 0.86, 0.9]);
  },
  trombone: () => {
    const notes = [[293.7, 0, 0.3], [277.2, 0.34, 0.3], [261.6, 0.68, 0.3], [246.9, 1.02, 1.15]];
    return room(sum(2.4, ...notes.map(([f, at, len], i) => {
      const last = i === 3;
      const x = brass(len, (t) => f * (last ? 1 - 0.055 * max(0, t - 0.5) + 0.013 * sin(TAU * 5.6 * t) * min(1, t * 2) : 1 - 0.02 * exp(-t / 0.03)), (t) => bell(t, len, last ? 0.16 : 0.3) * 0.9);
      return [svf(x, "lp", (t) => 500 + 1500 * bell(t % 0.3, 0.3, 0.4) + (last ? 500 : 0), 1.6), at, 1];
    })), 0.4, 0.16, 0.5);
  },
  tada: () => {
    const chord = (len, g) => sum(len, ...[261.6, 329.6, 392, 523.3, 659.3].map((f) => [brass(len, () => f, (t) => min(1, t / 0.018) * exp(-t / (len * 0.55)) * g, 1.15), 0, 0.42]));
    return room(sum(1.7, [chord(0.16, 0.8)], [chord(1.35, 1), 0.2, 1], [svf(nz(1.3, (t) => hit(t, 0.35)), "hp", 5200), 0.2, 0.22]), 0.6, 0.24, 0.9);
  },
  caw: () => {
    const one = (len, f) => {
      let ph = 0, n = 0;
      const x = mk(len, (t) => {
        n = n * 0.86 + white() * 0.14;
        ph += (TAU * (f * (1.05 - 0.22 * (t / len)) + n * 420)) / SR;
        return (saw(ph) * 0.8 + white() * 0.35) * bell(t, len, 0.28);
      });
      return sum(len, [svf(x, "bp", 1180, 3.2)], [svf(x, "bp", 1850, 4), 0, 0.8], [svf(x, "bp", 2900, 4), 0, 0.35]);
    };
    return room(sum(1.05, [one(0.31, 560)], [one(0.38, 530), 0.45, 0.9]), 0.55, 0.2, 0.7);
  },
  applause: () => {
    const L = mk(2.9), R = mk(2.9);
    for (let i = 0; i < 620; i++) {
      const t = rnd() * 2.6, g = (0.3 + rnd() * 0.7) * min(1, t / 0.25 + 0.15) * min(1, (2.7 - t) / 1.4), p = rnd(), c = clap();
      add(L, c, t, g * (1 - p)); add(R, c, t, g * p);
    }
    return [L, R];
  },
  bell: () => {
    const strikes = [];
    for (const start of [0, 0.75]) for (let t = 0; t < 0.52; t += 0.045) strikes.push([chime(1870, 0.09, [[1, 1], [2.31, 0.6], [3.9, 0.35]]), start + t, 0.4]);
    return room(sum(1.9, ...strikes), 0.55, 0.2, 0.6);
  },
  river: () => {
    const side = () => {
      const x = nz(6.6);
      const a = svf(x, "bp", (t) => 520 + 160 * sin(TAU * 0.31 * t) + 90 * sin(TAU * 0.83 * t), 0.7), h = svf(nz(6.6), "hp", 3200);
      const b = sum(6.6, [a, 0, 0.55], [h, 0, 0.09]);
      for (let i = 0; i < 90; i++) { const f = 380 + rnd() * 900, l = 0.03 + rnd() * 0.05; add(b, tone(l, (t) => f * (1 + (t / l) * 0.8), (t) => bell(t, l, 0.3) * 0.3), rnd() * 6.3, rnd()); }
      return b.map((v, i) => v * min(1, i / SR / 0.9, (6.6 - i / SR) / 1.8));
    };
    return [side(), side()];
  },
  birds: () => {
    const wind = () => svf(nz(6.2), "bp", (t) => 380 + 120 * sin(TAU * 0.2 * t), 0.6).map((v) => v * 0.16);
    const L = wind(), R = wind();
    const song = (at, f, n, p) => { for (let i = 0; i < n; i++) { const c = tone(0.09, (t) => f * (1 + 0.22 * sin((PI * t) / 0.09)) + i * 40, (t) => bell(t, 0.09, 0.4)); add(L, c, at + i * 0.13, 0.22 * (1 - p)); add(R, c, at + i * 0.13, 0.22 * p); } };
    song(0.6, 3100, 4, 0.2); song(1.9, 3900, 3, 0.8); song(3.1, 2800, 5, 0.35); song(4.5, 3600, 3, 0.65);
    const env = (x) => x.map((v, i) => v * min(1, i / SR / 0.7, (6.2 - i / SR) / 1.5));
    return [env(L), env(R)];
  },
  scratch: () => {
    const f = (t) => (t < 0.13 ? lerp(500, 2900, t / 0.13) : t < 0.24 ? lerp(2900, 700, (t - 0.13) / 0.11) : lerp(700, 1700, (t - 0.24) / 0.12));
    const x = sum(0.42, [nz(0.4, (t) => bell(t, 0.4, 0.3)), 0, 0.7], [tone(0.4, (t) => f(t) * 0.25, (t) => bell(t, 0.4, 0.3), saw), 0, 0.6]);
    return svf(x, "bp", f, 1.8);
  },
  crunch: () => sum(0.55, ...[0, 0.11, 0.2, 0.33].map((a, i) => [grains(0.14, () => 420, (t) => hit(t, 0.03), 900), a, 1 - i * 0.18]), [svf(nz(0.1, (t) => hit(t, 0.02)), "lp", 1400), 0, 0.5]),
  slurp: () => svf(nz(0.72, (t) => bell(t, 0.7, 0.72) * (0.55 + 0.45 * sin(TAU * (24 + 14 * t) * t))), "bp", (t) => 700 + 2100 * pow(t / 0.72, 1.6), 3.5),
  popcorn: () => { const b = mk(1.0); for (let i = 0; i < 12; i++) add(b, sum(0.1, [clack(1500 + rnd() * 1600, 0.005, 3)], [tone(0.05, (t) => 420 + 500 * (t / 0.05), (t) => hit(t, 0.012)), 0, 0.6]), rnd() * 0.85, 0.4 + rnd() * 0.6); return b; },
  whistle: () => {
    const w = (len) => mk(len, (t) => (sin(TAU * 2860 * t) + 0.8 * sin(TAU * 3040 * t) + 0.12 * white()) * bell(t, len, 0.12) * (0.62 + 0.38 * sin(TAU * 38 * t)));
    return room(sum(0.95, [w(0.17)], [w(0.55), 0.26, 1]), 0.35, 0.12, 0.3);
  },
  horn: () => {
    const h = (len, f) => sum(len, ...[f, f * 1.26, f * 1.005].map((x) => [tone(len, x, (t) => min(1, t / 0.02, (len - t) / 0.05), saw), 0, 0.4]));
    return room(svf(sum(1.15, [h(0.24, 370)], [h(0.72, 415), 0.32, 1]), "bp", 1100, 0.7), 0.4, 0.14, 0.4);
  },
  ring: () => mk(1.05, (t) => { const on = t < 0.4 || (t >= 0.6 && t < 1.0); return on ? (sin(TAU * 400 * t) + 0.3 * sin(TAU * 800 * t)) * (0.55 + 0.45 * sin(TAU * 25 * t)) : 0; }),
  snore: () => {
    const inn = svf(mk(1.0, (t) => white() * bell(t, 1.0, 0.6) * max(0, sin(TAU * 31 * t)) ** 3), "bp", (t) => 260 + 240 * t, 2.4);
    const out = svf(nz(0.9, (t) => bell(t, 0.9, 0.3) * 0.35), "bp", (t) => 2100 - 500 * t, 9);
    return room(sum(2.1, [inn, 0, 1.4], [out, 1.1, 0.9]), 0.3, 0.12, 0.3);
  },
  projector: () => {
    const b = mk(4.2);
    for (let i = 0, t = 0; t < 4.1; i++, t = i / 19 + rnd() * 0.002) add(b, clack(1700 + (i % 2) * 500, 0.006, 1.6), t, (0.5 + rnd() * 0.3) * min(1, t / 0.5 + 0.2, (4.2 - t) / 1.6));
    return sum(4.2, [b], [tone(4.2, 96, (t) => 0.05 * min(1, t / 0.6, (4.2 - t) / 1.6))]);
  },
};

/* ---------- write them ---------- */
const PEAK = { tick: 0.5, blip: 0.5, projector: 0.4, crickets: 0.32, birds: 0.42, river: 0.45, applause: 0.7, key: 0.6, paper: 0.6, riser: 0.62, ring: 0.45, snore: 0.6, buzz: 0.4, creak: 0.55, whistle: 0.5, horn: 0.6 };
const wav = (chs) => {
  const n = chs[0].length, c = chs.length, b = Buffer.alloc(44 + n * c * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + n * c * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(c, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * c * 2, 28); b.writeUInt16LE(c * 2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * c * 2, 40);
  for (let i = 0; i < n; i++) for (let k = 0; k < c; k++) b.writeInt16LE(max(-32767, min(32767, Math.round(chs[k][i] * 32767))), 44 + (i * c + k) * 2);
  return b;
};
mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
for (const [name, make] of Object.entries(S)) {
  if (only.length && !only.includes(name)) continue;
  let x = make();
  x = x[0] instanceof Float32Array ? x : [x];
  const top = max(...x.map((c) => c.reduce((a, v) => max(a, abs(v)), 0)));
  if (!Number.isFinite(top) || top === 0) throw new Error(`${name} came out silent or broken`);
  const g = (PEAK[name] ?? 0.88) / top, len = x[0].length, tail = min(len * 0.2, 0.05 * SR);
  x = x.map((c) => c.map((v, i) => v * g * min(1, (len - i) / tail)));
  const tmp = join(tmpdir(), `sfx-${name}.wav`);
  writeFileSync(tmp, wav(x));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", tmp, "-c:a", "libmp3lame", "-q:a", "4", join(OUT, `${name}.mp3`)]);
  rmSync(tmp);
}
console.log(`${only.length || Object.keys(S).length} sounds written`);
