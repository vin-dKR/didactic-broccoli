import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ClipKey } from "@/content/clips";

export type Verdict = "yes" | "no";

type State = {
  entered: boolean;
  /** arrived by a direct link, so no ticket */
  skip: boolean;
  scene: string;
  /** the line being spoken */
  line: { id: string; hi: string; en: string } | null;
  playing: boolean;
  clip: ClipKey | null;
  hired: boolean;
  /** captions in English, in Hinglish, or off */
  lang: "en" | "hi" | "off";
  muted: boolean;
  stamps: Record<string, Verdict>;
  done: number[];
  set: (s: Partial<State>) => void;
  stamp: (slug: string, v: Verdict) => void;
  toggleStep: (n: number) => void;
};

export const useFilm = create<State>()(
  persist(
    (set) => ({
      entered: false,
      skip: false,
      scene: "cert",
      line: null,
      playing: false,
      clip: null,
      hired: false,
      lang: "hi",
      muted: false,
      stamps: {},
      done: [],
      set: (s) => set(s),
      stamp: (slug, v) =>
        set((s) => {
          const stamps = { ...s.stamps };
          if (stamps[slug] === v) delete stamps[slug];
          else stamps[slug] = v;
          return { stamps };
        }),
      toggleStep: (n) =>
        set((s) => ({ done: s.done.includes(n) ? s.done.filter((x) => x !== n) : [...s.done, n] })),
    }),
    {
      name: "guy-on-the-left-2",
      partialize: (s) => ({ lang: s.lang, stamps: s.stamps, done: s.done }),
      skipHydration: true,
    },
  ),
);
