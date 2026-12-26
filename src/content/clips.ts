/** Which part of each YouTube video plays.
    segs are [start, end] in seconds. Two pairs means it cuts from one to the other.
    Always stop a second before the video ends, or YouTube shows its own suggestions. */
export type Clip = {
  id: string;
  kind: string;
  year: number;
  title: string;
  segs: [number, number][];
  note: string;
  still?: string;
  tall?: boolean;
};

const still = (n: string) => `/film/stills/${n}.webp`;

export const CLIPS = {
  escape: { id: "cOc-bWeA2Ko", kind: "Short film", year: 2024, title: "Escape", segs: [[0, 57]], still: "/film/seq/door-39.webp", note: "The whole film. It's one minute long." },
  ride: { id: "C0sKRA9ixlU", kind: "Web series", year: 2024, title: "Schedule S1E1: the bike intro", segs: [[83, 130.6]], still: still("ride"), note: "“Today is my holiday. Let's go, baby.” Then the beat drops. Stay for the season title at the end." },
  sky: { id: "C0sKRA9ixlU", kind: "Cinematic", year: 2024, title: "Schedule S1E1, the last shot", segs: [[485, 506.6]], still: "/film/seq/walk-30.webp", note: "The shot this film's title card comes from." },
  quit: { id: "EH8lwI9jpVI", kind: "Documentary", year: 2024, title: "Plash: should I quit?", segs: [[568, 599], [984, 1031]], still: still("powercut"), note: "The power goes. Then it cuts to the moment it works." },
  cinema: { id: "EH8lwI9jpVI", kind: "Documentary", year: 2024, title: "Plash: only the cinematic shots", segs: [[150, 170.5]], still: still("cinema"), note: "No talking. Just the shots and the beat, from the middle of a 20-minute documentary about code." },
  octopus: { id: "EH8lwI9jpVI", kind: "Documentary", year: 2024, title: "Plash: the opening", segs: [[66, 107]], still: still("rooftop"), note: "The opening monologue. There is an octopus joke." },
  filmmaker: { id: "C0sKRA9ixlU", kind: "Web series", year: 2024, title: "Schedule S1E1", segs: [[24, 55]], still: still("filmmaker"), note: "“Maybe plumber, astronaut or doctor… or maybe a filmmaker.”" },
  consistency: { id: "yMWjHyVBVoc", kind: "Documentary", year: 2023, title: "My Journey in Coding", segs: [[74, 97]], still: still("redroom"), note: "Half shot in July, half in December. “Hats off to my consistency.”" },
  sunset: { id: "KbeNVPU6Tb8", kind: "Cinematic", year: 2023, title: "How is it going (BTS)", segs: [[76, 139], [455, 471]], still: still("sunset"), note: "Village, trees, one very good sunset." },
  speedFlip: { id: "SPVhyMvIV-o", kind: "Shorts", year: 2025, title: "Speed flip went wrong", segs: [[0, 17]], tall: true, note: "25,783 views, on a channel with 250 subscribers." },
  speedShock: { id: "jwaYPfGTYJM", kind: "Shorts", year: 2025, title: "Speed shocked", segs: [[0, 35]], tall: true, note: "22,877 views, two days earlier." },
  baap: { id: "lasCg_ZLggs", kind: "Comedy", year: 2024, title: "Papa finds out I'm joining Rajeev", segs: [[0, 41]], still: still("baap"), note: "We acted this out in our PG in Lucknow in 2024: JEE, Sharma ji ka beta, the full lecture. Then I really did quit engineering. Turns out this was the trailer." },
  team: { id: "0a3sdZNCk4M", kind: "Where it began", year: 2018, title: "Geography with A V Singh Rajpoot", segs: [[0, 30], [826, 834.4]], still: still("team"), note: "The opening, then the team photo at the very end." },
} satisfies Record<string, Clip>;

export type ClipKey = keyof typeof CLIPS;
export const CLIP_ORDER = Object.keys(CLIPS) as ClipKey[];

/** a frame from the clip itself, or YouTube's own thumbnail for the Shorts */
export const thumbOf = (c: Clip) => c.still ?? `https://i.ytimg.com/vi/${c.id}/mqdefault.jpg`;

export const watchUrl = (c: Clip) =>
  `https://www.youtube.com/watch?v=${c.id}&t=${Math.floor(c.segs[0][0])}s`;
