// Backing music.
// npm run music -- keep <name> <file> [from] [last]   use a real track. <name> is one of: thriller dusk hustle interval story office play heart night.
//                                                     [from] is the second the music starts, [last] the second its last chord starts.
//                                                     Leave them out and they are worked out for you.
// npm run music -- <name>                             go back to the simple loop that is composed here in code
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SR = 44100, TAU = 2 * Math.PI;
const { sin, exp, min, max, floor, pow, tanh } = Math;
const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const OUT = at("../public/film/music/"), LIST = at("../src/content/music.json");
let seed = 11;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const hz = (n) => 440 * pow(2, (n - 69) / 12);

/** A loop is a circle: whatever rings past the end lands on the beginning, so it never clicks. */
class Loop {
  constructor(sec) { this.n = floor(sec * SR); this.sec = sec; this.L = new Float32Array(this.n); this.R = new Float32Array(this.n); this.wet = new Float32Array(this.n); }
  put(t, len, f, g = 1, pan = 0, send = 0.25) {
    const o = floor(t * SR), m = floor(len * SR), l = Math.cos((pan + 1) * Math.PI / 4) * g, r = sin((pan + 1) * Math.PI / 4) * g;
    for (let i = 0; i < m; i++) { const v = f(i / SR, i / m), k = (((o + i) % this.n) + this.n) % this.n; this.L[k] += v * l; this.R[k] += v * r; this.wet[k] += v * g * send; }
  }
  /** hall reverb, run round the circle twice so the tail meets itself */
  hall(size = 0.86, mix = 1) {
    for (const [ch, spread] of [[this.L, 0], [this.R, 31]]) {
      const out = new Float32Array(this.n);
      for (const d of [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617]) {
        const len = d + spread, b = new Float32Array(len); let k = 0, lp = 0;
        for (let i = 0; i < this.n * 2; i++) { const j = i % this.n, y = b[k]; lp = y * 0.6 + lp * 0.4; b[k] = this.wet[j] * 0.05 + lp * size; if (i >= this.n) out[j] += y; k = (k + 1) % len; }
      }
      for (let i = 0; i < this.n; i++) ch[i] += out[i] * mix * 2.2;
    }
  }
}
/* ---------- instruments: (loop, time, note, length, loudness, pan) ---------- */
const pad = (b, t, n, len, g = 0.1, bright = 1) => {
  for (const [d, p] of [[-0.06, -0.6], [0.05, 0.6], [0, 0]]) {
    const f = hz(n + d); let ph = rnd(), lp = 0, lp2 = 0;
    b.put(t, len, (s, k) => { ph += f / SR; const e = min(1, s / (len * 0.3)) * min(1, (1 - k) * 3.2); const c = 0.03 + 0.05 * bright * e; lp += c * ((2 * (ph % 1) - 1) - lp); lp2 += c * (lp - lp2); return lp2 * e; }, g, p, 0.5);
  }
};
const pluck = (b, t, n, g = 0.3, pan = 0, ring = 0.996) => {
  const len = max(2, floor(SR / hz(n))), buf = Float32Array.from({ length: len }, () => rnd() * 2 - 1); let k = 0;
  for (let q = 0; q < 2; q++) for (let i = 0; i < len; i++) buf[i] = (buf[i] + buf[(i + 1) % len]) / 2;
  b.put(t, 2.4, (s, z) => { const y = buf[k]; buf[k] = (y + buf[(k + 1) % len]) * 0.5 * ring; k = (k + 1) % len; return y * min(1, (1 - z) * 8); }, g, pan, 0.35);
};
const keys = (b, t, n, len, g = 0.16, pan = 0) => { const f = hz(n); b.put(t, len + 0.7, (s) => sin(TAU * f * s + 1.5 * exp(-s / 0.35) * sin(TAU * f * 2 * s)) * min(1, s / 0.004) * exp(-s / (0.45 + len * 0.5)), g, pan, 0.35); };
const wood = (b, t, n, g = 0.25, pan = 0) => { const f = hz(n); b.put(t, 0.9, (s) => (sin(TAU * f * s) * exp(-s / 0.17) + 0.32 * sin(TAU * f * 3.93 * s) * exp(-s / 0.035)) * min(1, s / 0.002), g, pan, 0.3); };
const bass = (b, t, n, len, g = 0.34) => { const f = hz(n); b.put(t, len, (s, k) => tanh(1.6 * (sin(TAU * f * s) + 0.35 * sin(TAU * 2 * f * s) * exp(-s / 0.12))) * min(1, s / 0.006) * min(1, (1 - k) * 7) * exp(-s / 0.9), g, 0, 0.05); };
const flute = (b, t, n, len, g = 0.13, pan = 0.2) => { const f = hz(n); let ph = 0, br = 0; b.put(t, len, (s, k) => { ph += (f * (1 + 0.006 * sin(TAU * 5.1 * s) * min(1, s * 2))) / SR; br += 0.2 * ((rnd() * 2 - 1) - br); const e = min(1, s / 0.12) * min(1, (1 - k) * 5); return (sin(TAU * ph) + 0.18 * sin(TAU * 2 * ph) + br * 0.35) * e; }, g, pan, 0.6); };
const kick = (b, t, g = 0.6) => { let ph = 0; b.put(t, 0.45, (s) => { ph += (46 + 90 * exp(-s / 0.03)) / SR; return sin(TAU * ph) * exp(-s / 0.13); }, g, 0, 0.04); };
/** something between a dhol and a tabla */
const dhol = (b, t, hi, g = 0.4, pan = 0) => { let ph = 0; const f = hi ? 215 : 92; b.put(t, 0.4, (s) => { ph += (f * (1 + 0.5 * exp(-s / 0.02))) / SR; return sin(TAU * ph) * exp(-s / (hi ? 0.055 : 0.13)) + (rnd() * 2 - 1) * 0.5 * exp(-s / 0.006); }, g, pan, 0.18); };
const shake = (b, t, g = 0.06, pan = 0.3) => { let p = 0; b.put(t, 0.09, (s) => { const w = rnd() * 2 - 1, y = w - p; p = w; return y * sin(min(1, s / 0.03) * 1.57) * exp(-s / 0.025); }, g, pan, 0.1); };
const brass = (b, t, n, len, g = 0.12, pan = 0) => { const f = hz(n); let ph = 0; b.put(t, len, (s, k) => { ph += f / SR; const e = min(1, s / 0.02) * min(1, (1 - k) * 6); let v = 0; for (let m = 1; m < 9; m++) v += (sin(TAU * ph * m) / m) * exp(-(m - 1) * (0.5 - 0.25 * e)); return v * e; }, g, pan, 0.3); };
const reed = (b, t, n, len, g = 0.1, pan = -0.2) => { const f = hz(n); let ph = 0, lp = 0; b.put(t, len, (s, k) => { ph += (f * (1 + 0.004 * sin(TAU * 5.5 * s))) / SR; lp += 0.16 * ((ph % 1 < 0.5 ? 1 : -1) - lp); return lp * min(1, s / 0.025) * min(1, (1 - k) * 6); }, g, pan, 0.3); };

/* ---------- the pieces ---------- */
const T = {
  // a red door and a bulb that can't decide
  thriller: () => { const b = new Loop(32);
    for (const t of [0, 8, 16, 24]) { pad(b, t, 38, 10, 0.2, 0.4); pad(b, t + 1, 45, 9, 0.09, 0.4); }
    pad(b, 5, 63, 7, 0.035, 0.9); pad(b, 13, 62, 8, 0.035, 0.9); pad(b, 21, 63, 7, 0.04, 0.9); pad(b, 27, 58, 7, 0.045, 0.9);
    for (let i = 0; i < 16; i++) { bass(b, i * 2, 26, 0.5, 0.26); if (i % 4 === 3) bass(b, i * 2 + 0.4, 27, 0.5, 0.18); }
    [[3, 86], [11.5, 87], [14, 81], [19, 86], [28.5, 80]].forEach(([t, n], i) => keys(b, t, n, 1.6, 0.05, i % 2 ? 0.7 : -0.7)); b.hall(0.93, 1.2); return b; },
  // pink sky, one palm tree
  dusk: () => { const q = 60 / 72, b = new Loop(q * 32), ch = [[50, 57, 66, 69], [47, 54, 62, 69], [43, 50, 59, 66], [45, 52, 59, 64]];
    ch.forEach((c, i) => { const t = i * q * 8; c.forEach((n) => pad(b, t, n, q * 9.5, 0.085, 0.75)); bass(b, t, c[0] - 12, q * 3, 0.2); [0, 1, 2, 3, 2, 1, 3, 2].forEach((k, j) => pluck(b, t + j * q, c[k] + 12, 0.16, j % 2 ? 0.45 : -0.45)); });
    [[2, 74, 3], [5, 76, 1], [6, 78, 4], [12, 81, 3], [15, 78, 1], [16, 76, 5], [22, 74, 2], [24, 76, 3], [27, 73, 1], [28, 69, 4]].forEach(([t, n, l]) => flute(b, t * q, n, l * q, 0.085)); b.hall(0.9, 1.1); return b; },
  // a boy trying seven things at once
  hustle: () => { const q = 60 / 98, b = new Loop(q * 32), ch = [[45, 60, 64, 67], [41, 60, 64, 69], [48, 60, 64, 67], [43, 59, 62, 67]];
    ch.forEach((c, i) => { const t = i * q * 8;
      for (let h = 0; h < 2; h++) { const u = t + h * q * 4; c.slice(1).forEach((n, j) => { keys(b, u + q * 0.5, n, 0.3, 0.075, j * 0.4 - 0.4); keys(b, u + q * 2, n, 0.5, 0.07, j * 0.4 - 0.4); keys(b, u + q * 3.5, n, 0.25, 0.06, j * 0.4 - 0.4); });
        bass(b, u, c[0] - 12, q * 0.8, 0.3); bass(b, u + q * 1.5, c[0] - 12, q * 0.4, 0.24); bass(b, u + q * 2.5, c[0] - 5, q * 0.5, 0.24); bass(b, u + q * 3.25, c[0], q * 0.5, 0.2); } });
    for (let i = 0; i < 32; i++) { const t = i * q; if (i % 4 === 0 || i % 8 === 6) kick(b, t, 0.42); if (i % 4 === 2) dhol(b, t, true, 0.24, 0.2); dhol(b, t + q * 0.75, true, 0.1, -0.3); if (i % 2) dhol(b, t + q * 0.5, false, 0.16, -0.15); shake(b, t, 0.05); shake(b, t + q / 2, 0.08); }
    [[4, 76], [4.5, 79], [5, 81], [6, 79], [12, 76], [12.5, 74], [13, 72], [20, 79], [20.5, 81], [21, 84], [22, 81], [28, 79], [28.5, 76], [29, 74]].forEach(([t, n], i) => pluck(b, t * q, n, 0.13, i % 2 ? 0.5 : -0.5)); b.hall(0.74, 0.55); return b; },
  // the lights come on, everybody runs for samosa
  interval: () => { const q = 60 / 126, b = new Loop(q * 16);
    [[0, 0.5], [0.75, 0.25], [1, 0.75], [2.5, 0.5], [3, 1]].forEach(([t, l], i) => [[60, 64, 67], [60, 64, 67], [65, 69, 72], [64, 67, 71], [62, 67, 71]][i].forEach((n, j) => { brass(b, t * q, n, l * q, 0.09, j * 0.4 - 0.4); brass(b, (t + 8) * q, n + (i > 2 ? 0 : 0), l * q, 0.09, j * 0.4 - 0.4); }));
    [72, 74, 76, 79, 76, 74, 72, 67].forEach((n, i) => { wood(b, (4 + i * 0.5) * q, n, 0.2, i % 2 ? 0.4 : -0.4); wood(b, (12 + i * 0.5) * q, n + 5, 0.2, i % 2 ? 0.4 : -0.4); });
    for (let i = 0; i < 16; i++) { kick(b, i * q, i % 2 ? 0.2 : 0.42); dhol(b, (i + 0.5) * q, true, 0.24, 0.2); dhol(b, (i + 0.75) * q, true, 0.13, -0.2); if (i % 2) dhol(b, i * q, false, 0.3); shake(b, (i + 0.5) * q, 0.08); bass(b, i * q, [36, 36, 41, 43][floor(i / 2) % 4], q * 0.7, 0.24); } b.hall(0.72, 0.5); return b; },
  // numbers that turn into a person
  story: () => { const q = 60 / 84, b = new Loop(q * 32), ch = [[40, 59, 64, 67], [36, 60, 64, 67], [43, 59, 62, 67], [38, 57, 62, 66]];
    ch.forEach((c, i) => { const t = i * q * 8; c.slice(1).forEach((n) => pad(b, t, n, q * 9, 0.06, 0.8)); pad(b, t, c[0], q * 9, 0.14, 0.4);
      for (let j = 0; j < 16; j++) keys(b, t + j * q / 2, c[1 + ([0, 2, 1, 2][j % 4])] + (j % 8 === 6 ? 12 : 0), 0.25, 0.06 + (j % 4 === 0 ? 0.025 : 0), j % 2 ? 0.5 : -0.5); for (let j = 0; j < 4; j++) bass(b, t + j * q * 2, c[0], q * 1.2, 0.2); });
    for (let i = 0; i < 16; i++) kick(b, i * q * 2, 0.22); b.hall(0.88, 0.9); return b; },
  // a very serious office
  office: () => { const q = 60 / 108, b = new Loop(q * 32), low = [43, 50, 44, 50, 45, 50, 46, 47, 48, 55, 47, 55, 45, 50, 42, 38];
    for (let r = 0; r < 2; r++) low.forEach((n, i) => { pluck(b, (r * 16 + i) * q, n, 0.32, -0.1, 0.985); if (i % 2) [59, 62].forEach((m) => pluck(b, (r * 16 + i) * q, m + (i > 7 && i < 12 ? 1 : 0), 0.11, 0.35, 0.982)); });
    [[2, 67, 0.4], [2.5, 71, 0.4], [3, 74, 0.9], [4.5, 73, 0.3], [5, 74, 0.8], [7, 71, 0.6], [10, 72, 0.4], [10.5, 76, 0.4], [11, 79, 0.9], [13, 74, 0.4], [13.5, 72, 0.4], [14, 69, 1.4], [18, 67, 0.4], [18.5, 71, 0.4], [19, 74, 0.9], [20.5, 76, 0.3], [21, 77, 0.8], [23, 74, 0.6], [26, 72, 0.4], [26.5, 71, 0.4], [27, 69, 0.4], [28, 66, 0.4], [29, 67, 1.8]].forEach(([t, n, l]) => reed(b, t * q, n, l * q, 0.075));
    for (let i = 0; i < 64; i++) if (i % 2 || i % 8 === 0) shake(b, i * q / 2, i % 8 === 7 ? 0.11 : 0.05, i % 4 ? 0.4 : -0.4); b.hall(0.7, 0.45); return b; },
  // Sunday afternoon, one board, four cousins
  play: () => { const q = 60 / 120, b = new Loop(q * 32), ch = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]];
    for (let r = 0; r < 2; r++) ch.forEach((c, i) => { const t = (r * 16 + i * 4) * q; [0, 2, 1, 3, 2, 3, 1, 2].forEach((k, j) => wood(b, t + j * q / 2, c[k] + 12, 0.17, j % 2 ? 0.45 : -0.45)); bass(b, t, c[0] - 24, q * 1.2, 0.26); bass(b, t + q * 2, c[0] - 17, q, 0.2); for (let j = 0; j < 4; j++) { dhol(b, t + (j + 0.5) * q, true, 0.11, 0.25); if (j % 2 === 0) kick(b, t + j * q, 0.24); shake(b, t + (j + 0.5) * q, 0.05); } });
    [[4, 79], [5, 81], [6, 84], [12, 83], [13, 81], [14, 79], [20, 84], [21, 86], [22, 88], [28, 86], [29, 84], [30, 83]].forEach(([t, n]) => flute(b, t * q, n - 12, q * 0.9, 0.06)); b.hall(0.72, 0.5); return b; },
  // far left to the middle
  heart: () => { const q = 60 / 80, b = new Loop(q * 32), ch = [[38, 57, 62, 66], [33, 57, 61, 64], [35, 59, 62, 66], [31, 59, 62, 67]];
    ch.forEach((c, i) => { const t = i * q * 8; c.slice(1).forEach((n) => pad(b, t, n, q * 9, 0.085, 1)); pad(b, t, c[0] + 12, q * 9, 0.13, 0.5); for (let j = 0; j < 16; j++) keys(b, t + j * q / 2, c[1 + [0, 1, 2, 1][j % 4]] + 12, 0.35, 0.07, j % 2 ? 0.45 : -0.45); bass(b, t, c[0], q * 3, 0.26); bass(b, t + q * 4, c[0], q * 3, 0.24); });
    for (let i = 0; i < 32; i++) { if (i % 4 === 0) kick(b, i * q, 0.36); if (i % 4 === 2) dhol(b, i * q, false, 0.2); shake(b, (i + 0.5) * q, 0.05); }
    [[0, 78, 3], [3, 76, 1], [4, 74, 4], [8, 73, 3], [11, 74, 1], [12, 76, 4], [16, 78, 3], [19, 81, 1], [20, 83, 4], [24, 81, 2], [26, 78, 2], [28, 79, 2], [30, 76, 2]].forEach(([t, n, l]) => flute(b, t * q, n, l * q * 1.05, 0.085, 0)); b.hall(0.9, 1); return b; },
  // he's still up there on the wire
  night: () => { const b = new Loop(20); for (const t of [0, 10]) { pad(b, t, 40, 12, 0.16, 0.4); pad(b, t + 2, 59, 9, 0.045, 0.6); } [[1, 52], [1.5, 52], [2, 55], [6, 51], [6.5, 51], [7, 47], [11, 52], [11.5, 52], [12, 57], [16, 55], [16.5, 54], [17, 52]].forEach(([t, n], i) => pluck(b, t, n, 0.24, i % 2 ? 0.3 : -0.3, 0.988)); [[3.5, 83], [13.5, 86], [18.5, 80]].forEach(([t, n]) => keys(b, t, n, 1.2, 0.045, 0.6)); b.hall(0.92, 1.1); return b; },
};

// where each track repeats, in seconds: [from, to]. "real" remembers which ones are not composed here.
const { real: real_ = {}, ...list } = existsSync(LIST) ? JSON.parse(readFileSync(LIST, "utf8")) : {};
const save = () => writeFileSync(LIST, JSON.stringify({ ...list, real: real_ }, null, 1).replace(/\[\s+([\d.]+),\s+([\d.]+)\s+\]/g, "[$1, $2]") + "\n");
mkdirSync(OUT, { recursive: true });

/** A real track ends on one last chord that rings out. Here the track starts again underneath that chord,
    so a repeat sounds played, not cut. Then it is set to the same loudness as all the others. */
function real(name, file, start, end) {
  const raw = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-ac", "2", "-ar", String(SR), "-f", "f32le", "-"], { maxBuffer: 1 << 30 });
  const all = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)), H = 441;
  const levels = (a) => { const o = []; for (let i = 0; i + H * 2 <= a.length; i += H * 2) { let s = 0; for (let k = 0; k < H * 2; k++) s += a[i + k] ** 2; o.push(10 * Math.log10(s / (H * 2) + 1e-10)); } return o; };
  const from = start ?? max(0, levels(all).findIndex((v) => v > -50) - 1) / 100;
  const x = all.subarray(floor(from * SR) * 2), level = levels(x);
  const usual = [...level].sort((a, b) => a - b)[floor(level.length * 0.6)];
  const over = (level.findLastIndex((v) => v > -58) + 1) / 100;
  const last = end === undefined ? max(1, min(over - 0.5, level.findLastIndex((v) => v > usual - 6) / 100)) : end - from;
  const L = floor(last * SR), n = max(floor(over * SR), L + floor(0.1 * SR)), spare = floor(0.25 * SR), out = new Float32Array((n + spare) * 2);
  for (let i = 0; i < n + spare; i++) for (const c of [0, 1]) out[i * 2 + c] = (i < n ? (x[i * 2 + c] ?? 0) : 0) * min(1, i / 441) + (i >= L ? x[(i - L) * 2 + c] : 0);
  const tmp = join(tmpdir(), `real-${name}.f32`); writeFileSync(tmp, Buffer.from(out.buffer));
  const input = ["-f", "f32le", "-ac", "2", "-ar", String(SR), "-i", tmp];
  const heard = spawnSync("ffmpeg", ["-hide_banner", "-nostats", ...input, "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8" }).stderr;
  const gain = -17.4 - Number(heard.match(/I:\s+(-?[\d.]+) LUFS(?![\s\S]*I:\s)/)[1]);
  execFileSync("ffmpeg", ["-v", "error", "-y", ...input, "-af", `volume=${gain.toFixed(2)}dB,alimiter=limit=0.8:level=false`, "-c:a", "libmp3lame", "-b:a", "128k", `${OUT}${name}.mp3`]); rmSync(tmp);
  list[name] = [+((n - L) / SR).toFixed(5), +(n / SR).toFixed(5)];
  real_[name] = true;
  console.log(name.padEnd(10), `${(n / SR).toFixed(1)}s, repeats after ${(L / SR).toFixed(2)}s, turned ${gain < 0 ? "down" : "up"} ${Math.abs(gain).toFixed(1)} dB`);
}

if (process.argv[2] === "keep") {
  const [, , , name, file, from, last] = process.argv, sec = (v) => (v === undefined ? undefined : Number(v));
  if (!T[name]) throw new Error(`There is no track called ${name}. Use one of: ${Object.keys(T).join(" ")}`);
  if (!file || !existsSync(file)) throw new Error(`Cannot find the file ${file}`);
  real(name, file, sec(from), sec(last));
  save();
} else {
  const only = process.argv.slice(2);
  for (const [name, make] of Object.entries(T)) {
    if (only.length ? !only.includes(name) : real_[name]) continue;
    const b = make(), lead = floor(0.25 * SR), n = b.n + 2 * lead;
    let sq = 0, top = 0; for (let i = 0; i < b.n; i++) { sq += b.L[i] ** 2 + b.R[i] ** 2; top = max(top, Math.abs(b.L[i]), Math.abs(b.R[i])); }
    const g = min(0.13 / Math.sqrt(sq / (2 * b.n)), 2.2 / top);
    const buf = Buffer.alloc(44 + n * 4); buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write("WAVEfmt ", 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(n * 4, 40);
    // a little of the end before the start, and a little of the start after the end: any point inside can be the seam
    for (let i = 0; i < n; i++) { const k = (i - lead + b.n) % b.n; buf.writeInt16LE(Math.round(tanh(b.L[k] * g) * 30000), 44 + i * 4); buf.writeInt16LE(Math.round(tanh(b.R[k] * g) * 30000), 46 + i * 4); }
    const tmp = join(tmpdir(), `bed-${name}.wav`); writeFileSync(tmp, buf);
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", tmp, "-c:a", "libmp3lame", "-b:a", "112k", `${OUT}${name}.mp3`]); rmSync(tmp);
    list[name] = [0.25, +(0.25 + b.n / SR).toFixed(5)]; delete real_[name]; console.log(name.padEnd(10), `${b.sec.toFixed(1)}s`);
  }
  save();
}
