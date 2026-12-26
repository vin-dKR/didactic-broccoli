// every spoken line in the film and in the six storyboards, in the order you hear them
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { IDEAS } from "../src/content/ideas.ts";
import { SCRIPT } from "../src/content/script.ts";

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
export const VOICE = at("../public/film/voice/");
const TIMES = at("../src/content/voice.json");
const FROM = at("./voice-from.json");
const read = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : {});

export const LINES = [
  ...Object.entries(SCRIPT).flatMap(([part, ls]) => ls.flatMap((l) => [{ part, id: l.id, say: l.say, hi: l.hi }, ...(l.alt ? [{ part, id: l.alt.id, say: l.alt.say, hi: l.alt.hi }] : [])])),
  ...IDEAS.flatMap((i) => i.beats.map((b, k) => ({ part: `story: ${i.short}`, id: `${i.slug}-${k + 1}`, say: b.say, hi: b.hi }))),
];
/** who is speaking each line right now: "mac", "studio" or "me" */
export const sources = () => read(FROM);

/** Take any recording, cut the silence, set the same loudness for all, save it as the line `id`. */
export function keep(id, file, by) {
  if (!LINES.some((l) => l.id === id)) throw new Error(`There is no line called ${id}`);
  mkdirSync(VOICE, { recursive: true });
  const out = `${VOICE}${id}.mp3`;
  const quiet = "silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.04";
  const cut = [quiet, "areverse", quiet.replace("0.04", "0.12"), "areverse", "highpass=f=70"].join(",");
  // measure first, then turn the whole line up or down by one amount: a two-word line ends up as loud as a long one
  const tmp = join(tmpdir(), `line-${process.pid}.wav`);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", file, "-vn", "-af", cut, "-ac", "1", "-ar", "44100", tmp]);
  const heard = [...spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", tmp, "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8" }).stderr.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)?.[1];
  const gain = Math.max(-20, Math.min(24, -17 - Number(heard ?? -17)));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", tmp, "-af", `volume=${gain.toFixed(2)}dB,alimiter=limit=0.84:attack=2:release=60:level=false`, "-c:a", "libmp3lame", "-b:a", "96k", out]);
  rmSync(tmp);
  const secs = +(+execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out], { encoding: "utf8" })).toFixed(2);
  if (!(secs > 0.25)) throw new Error(`${id} came out empty (${secs}s)`);
  writeFileSync(TIMES, JSON.stringify(Object.fromEntries(Object.entries({ ...read(TIMES), [id]: secs }).sort()), null, 1) + "\n");
  writeFileSync(FROM, JSON.stringify(Object.fromEntries(Object.entries({ ...read(FROM), [id]: by }).sort()), null, 1) + "\n");
  return secs;
}
