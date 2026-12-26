import beds from "@/content/music.json";

/** Everything you hear. Sound has no memory: when the film plays, the engine says which moment it is
    and the right voice and music start from exactly there. When it stops, for any reason, everything
    is cut at once and nothing is left over to come out later. */
export const FX = [
  "stamp", "whoosh", "swish", "boom", "vine", "thud", "pop", "tick", "ding", "kaching", "riser", "heartbeat", "crickets", "creak", "buzz",
  "paper", "tear", "torch", "shutter", "key", "dice", "ladder", "snake", "trombone", "tada", "caw", "applause", "bell", "river", "birds",
  "scratch", "drum", "blip", "crunch", "slurp", "popcorn", "drop", "whistle", "horn", "ring", "snore", "projector",
] as const;
export type Fx = (typeof FX)[number];
export type Track = "thriller" | "dusk" | "hustle" | "interval" | "story" | "office" | "play" | "heart" | "night";

const url = { voice: (id: string) => `/film/voice/${id}.mp3`, fx: (id: string) => `/film/sfx/${id}.mp3`, bed: (id: string) => `/film/music/${id}.mp3` };
const BED = 0.5;
const UNDER_VOICE = 0.36;

/** something you can hear right now. `zero` is when its first second was, or would have been */
type Playing = { src: AudioBufferSourceNode; g: GainNode; zero: number; ring: boolean };

class Sound {
  private ctx: AudioContext | null = null;
  private out!: GainNode;
  private talk!: GainNode;
  private beds!: GainNode;
  private hits!: GainNode;
  private files = new Map<string, Promise<AudioBuffer | null>>();
  private ready_ = new Map<string, AudioBuffer | null>();
  private live = new Set<Playing>();
  private said: (Playing & { id: string }) | null = null;
  private wanted = "";
  private bed: { track: Track; on: Playing | null } | null = null;
  private doze = 0;
  private lastTick = 0;
  muted = false;

  /** browsers only allow sound after a click or a key, so this is called from one */
  unlock() {
    window.clearTimeout(this.doze);
    if (!this.ctx) {
      const c = new AudioContext({ latencyHint: "interactive" });
      this.ctx = c;
      const gain = (v: number, to: AudioNode) => {
        const g = c.createGain();
        g.gain.value = v;
        g.connect(to);
        return g;
      };
      const glue = c.createDynamicsCompressor();
      glue.threshold.value = -12;
      glue.ratio.value = 4;
      glue.attack.value = 0.004;
      glue.release.value = 0.2;
      glue.connect(c.destination);
      this.out = gain(this.muted ? 0 : 1, glue);
      this.talk = gain(1.15, this.out);
      this.beds = gain(BED, this.out);
      this.hits = gain(0.8, this.out);
    }
    return this.ctx.state === "running" ? null : this.ctx.resume();
  }
  /** done when the speakers are really on, so picture and sound leave together */
  async wake() {
    const on = this.unlock();
    if (on) await Promise.race([on, new Promise((r) => window.setTimeout(r, 700))]).catch(() => {});
  }
  get awake() {
    return this.ctx?.state === "running";
  }

  private load(src: string) {
    let f = this.files.get(src);
    if (!f) {
      f = fetch(src)
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
        .then((b) => new OfflineAudioContext(1, 1, 44100).decodeAudioData(b))
        .catch(() => null)
        .then((b) => {
          this.ready_.set(src, b);
          return b;
        });
      this.files.set(src, f);
    }
    return f;
  }
  preload(voices: string[], track?: Track) {
    voices.forEach((v) => this.load(url.voice(v)));
    if (track) this.load(url.bed(track));
  }
  preloadFx() {
    FX.forEach((f) => this.load(url.fx(f)));
  }
  /** true once a line is loaded, or known to be missing */
  ready(id: string) {
    return this.ready_.has(url.voice(id));
  }
  has(id: string) {
    return !!this.ready_.get(url.voice(id));
  }

  private ramp(p: AudioParam, v: number, s: number) {
    const t = this.ctx!.currentTime;
    p.cancelScheduledValues(t);
    p.setValueAtTime(p.value, t);
    p.linearRampToValueAtTime(v, t + s);
  }
  private start(buf: AudioBuffer, to: AudioNode, o: { gain?: number; at?: number; rate?: number; fade?: number; loop?: [number, number]; ring?: boolean } = {}): Playing {
    const c = this.ctx!;
    const { gain = 1, at = 0, rate = 1, fade = 0, loop, ring = false } = o;
    const g = c.createGain();
    g.connect(to);
    g.gain.value = fade ? 0 : gain;
    const src = c.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    let from = at;
    if (loop) {
      const [a, b] = loop;
      src.loop = true;
      src.loopStart = a;
      src.loopEnd = b;
      if (from >= b) from = a + ((from - a) % (b - a));
    }
    src.connect(g);
    src.start(0, from);
    const n: Playing = { src, g, zero: c.currentTime - at, ring };
    if (fade) this.ramp(g.gain, gain, fade);
    this.live.add(n);
    src.addEventListener("ended", () => {
      this.live.delete(n);
      g.disconnect();
    });
    return n;
  }
  private end(n: Playing, fade: number) {
    const c = this.ctx!;
    this.live.delete(n);
    // asleep, so a fade would only be heard on waking up: unplug it instead
    if (c.state !== "running") return n.g.disconnect();
    this.ramp(n.g.gain, 0, fade);
    n.src.stop(c.currentTime + fade + 0.01);
  }
  /** the music steps back while somebody talks */
  private duck(on: boolean, s: number) {
    const v = on ? BED * UNDER_VOICE : BED;
    if (s) return this.ramp(this.beds.gain, v, s);
    this.beds.gain.cancelScheduledValues(0);
    this.beds.gain.value = v;
  }

  /** Everything you should be hearing at this moment, and nothing that came before it.
      `at` is seconds into the music, `from` is seconds into the line. */
  roll(track: Track, at: number, line: { id: string; from: () => number } | null) {
    this.silence(0.015, true);
    if (!this.ctx) return;
    window.clearTimeout(this.doze);
    this.duck(!!line, 0);
    this.music(track, at, 0.12);
    if (line) this.speak(line.id, line.from);
  }
  /** Dead silence, at once: voice, music, and effects that are still ringing. */
  silence(fade = 0.03, spareRinging = false) {
    this.wanted = "";
    this.said = null;
    this.bed = null;
    for (const n of [...this.live]) if (!(spareRinging && n.ring)) this.end(n, fade);
    const c = this.ctx;
    if (!c) return;
    // nothing is playing now, so after a while the speakers can rest too
    window.clearTimeout(this.doze);
    this.doze = window.setTimeout(() => c.suspend(), 20000);
  }

  /** say a line. `from` is asked at the last moment, because a file that loads late has to catch up */
  speak(id: string, from: () => number = () => 0, onEnd?: () => void) {
    this.hush(0.05);
    if (!this.ctx) return;
    this.wanted = id;
    const src = url.voice(id);
    const go = (buf: AudioBuffer | null) => {
      if (!this.ctx || !buf || this.wanted !== id) return;
      const at = from();
      if (at >= buf.duration - 0.05) return this.duck(false, 0.5);
      const n = Object.assign(this.start(buf, this.talk, { at, fade: at > 0.02 ? 0.02 : 0 }), { id });
      this.said = n;
      this.duck(true, 0.22);
      n.src.addEventListener("ended", () => {
        if (this.said !== n) return;
        this.said = null;
        this.duck(false, 0.7);
        onEnd?.();
      });
    };
    if (this.ready_.has(src)) go(this.ready_.get(src)!);
    else this.load(src).then(go);
  }
  /** how far the voice has got in this line, or null when it isn't talking */
  voiceAt(id: string) {
    return this.said?.id === id && this.ctx ? this.ctx.currentTime - this.said.zero : null;
  }
  hush(fade = 0.12) {
    this.wanted = "";
    const s = this.said;
    if (!s || !this.ctx) return;
    this.said = null;
    this.end(s, fade);
    this.duck(false, 0.6);
  }

  /** the music under this scene, starting `at` seconds in */
  music(track: Track, at = 0, fade = 1.2) {
    const c = this.ctx;
    if (!c || this.bed?.track === track) return;
    if (this.bed?.on) this.end(this.bed.on, 1.4);
    const bed: NonNullable<typeof this.bed> = { track, on: null };
    this.bed = bed;
    const asked = c.currentTime;
    const go = (buf: AudioBuffer | null) => {
      if (!buf || this.bed !== bed) return;
      // every file carries a little extra after the end, so the seam is never at the edge of the file
      const [a, b] = beds[track];
      bed.on = this.start(buf, this.beds, { at: at + c.currentTime - asked, fade, loop: [a, b] });
    };
    const src = url.bed(track);
    if (this.ready_.has(src)) go(this.ready_.get(src)!);
    else this.load(src).then(go);
  }
  /** how far into its track the music is, or null */
  get musicAt() {
    return this.bed?.on && this.ctx ? this.ctx.currentTime - this.bed.on.zero : null;
  }

  /** `ring` lets an effect finish over a cut, like applause. A pause still stops it. */
  fx(name: Fx, gain = 1, rate = 1, ring = false) {
    const buf = this.ready_.get(url.fx(name));
    if (!buf || !this.ctx) return;
    if (this.awake) this.start(buf, this.hits, { gain, rate, ring });
    else this.unlock()?.then(() => this.start(buf, this.hits, { gain, rate, ring }));
  }
  /** for numbers that are counting: never more than about twenty a second */
  tick(gain = 0.5, rate = 1) {
    const now = performance.now();
    if (now - this.lastTick < 48) return;
    this.lastTick = now;
    this.fx("tick", gain, rate);
  }

  mute(on: boolean) {
    this.muted = on;
    if (this.ctx) this.ramp(this.out.gain, on ? 0 : 1, 0.08);
  }
}

export const sound = new Sound();
