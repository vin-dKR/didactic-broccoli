// npm run voice -- list              write voice-lines.txt, to paste into any voice studio
// npm run voice -- import <folder>   use the audio files in a folder. Name each one after its line: run1.mp3, meme3.wav...
// npm run voice -- mac               stand-in voice from macOS, for lines that have nothing yet
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, basename } from "node:path";
import { LINES, keep, sources } from "./lines.mjs";

const [, , what, ...rest] = process.argv;
if (what === "list") {
  let part = "";
  const text = LINES.map((l) => `${l.part !== part ? `\n## ${(part = l.part)}\n` : ""}${l.id}\t${l.say}`).join("\n");
  writeFileSync("voice-lines.txt", text.trim() + "\n");
  console.log(`${LINES.length} lines, ${LINES.reduce((a, l) => a + l.say.length, 0)} letters, written to voice-lines.txt`);
} else if (what === "import") {
  const files = readdirSync(rest[0]).filter((f) => /\.(mp3|wav|m4a|ogg|webm|flac|aac)$/i.test(f));
  const ids = new Set(LINES.map((l) => l.id));
  for (const f of files) {
    const id = basename(f, extname(f));
    if (ids.has(id)) console.log(id.padEnd(16), keep(id, join(rest[0], f), "studio"), "s");
    else console.log(`skipped ${f}: no line has that name`);
  }
} else if (what === "mac") {
  const have = sources();
  const dir = mkdtempSync(join(tmpdir(), "voice-"));
  const todo = LINES.filter((l) => rest.includes("all") ? have[l.id] !== "me" && have[l.id] !== "studio" : !have[l.id]);
  for (const l of todo) {
    const raw = join(dir, `${l.id}.aiff`), low = join(dir, `${l.id}.wav`);
    // the only Hindi voice on a Mac is a woman's, so it is lowered a little. It is a stand-in, not the real thing.
    execFileSync("say", ["-v", "Lekha", "-r", "178", "-o", raw, l.say.replaceAll("...", ", ")]);
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", raw, "-af", "aresample=44100,asetrate=44100*0.84,aresample=44100,atempo=1.17", low]);
    keep(l.id, low, "mac");
  }
  rmSync(dir, { recursive: true });
  console.log(`${todo.length} stand-in lines made`);
} else console.log("Use: list, import <folder>, or mac");
