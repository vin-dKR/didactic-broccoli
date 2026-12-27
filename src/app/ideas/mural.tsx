/* Drawn after the Sohrai walls of Hazaribagh: earth colours, and every thick line painted as many thin ones. */
import { type ReactNode, useId } from "react";

export const KAALI = "#17110f";
export const DUDHI = "#f4e8d4";
export const GERU = "#b8432a";
export const PEELI = "#e9ab3a";
export const NEEL = "#2b3a5c";
export const HARA = "#5c7f45";
export const SKIN = ["#a15a34", "#8a4a2b", "#b8734a", "#74402a"];

/** One path, painted as nested lines. A dot (`M x y v.01`) becomes rings. */
export function Band({ d, w, c = [DUDHI, KAALI], s = 4 }: { d: string; w: number; c?: string[]; s?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {Array.from({ length: Math.max(1, Math.floor(w / s)) }, (_, i) => <path key={i} d={d} stroke={c[i % c.length]} strokeWidth={w - i * s} />)}
    </g>
  );
}

/** A closed shape filled with its own outline, again and again, smaller each time. */
export function Shape({ d, c, w = 48, s = 4.8, edge = KAALI }: { d: string; c: string[]; w?: number; s?: number; edge?: string }) {
  const id = useId();
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={c[0]} />
      <g clipPath={`url(#${id})`}><Band d={d} w={w} c={c} s={s} /></g>
      <path d={d} fill="none" stroke={edge} strokeWidth="2.600" strokeLinejoin="round" />
    </g>
  );
}

const ARMS = {
  down: ["M-18 -69L-24 -53L-20 -37", "M18 -69L24 -53L20 -37"],
  up: ["M-18 -70L-32 -84L-28 -107", "M18 -70L32 -84L28 -107"],
  wide: ["M-18 -70L-36 -74L-52 -86", "M18 -70L36 -74L52 -86"],
  hips: ["M-18 -69L-34 -55L-19 -42", "M18 -69L34 -55L19 -42"],
  point: ["M-18 -69L-24 -53L-20 -37", "M18 -70L35 -70L53 -76"],
  raise: ["M-18 -69L-24 -53L-20 -37", "M18 -70L31 -86L29 -110"],
  strike: ["M-18 -69L-34 -55L-19 -42", "M18 -70L35 -80L33 -104"],
  hold: ["M-18 -68L-25 -52L-7 -50", "M18 -68L25 -52L7 -50"],
  cross: ["M-18 -68L-23 -53L12 -56", "M18 -68L23 -51L-12 -49"],
  ears: ["M-18 -69L-27 -66L12 -92", "M18 -69L27 -66L-12 -92"],
  reach: ["M-18 -69L-8 -56L24 -62", "M18 -70L36 -68L56 -74"],
} as const;
const FRONT = new Set(["hold", "cross", "ears", "reach"]);

export type Look = {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  edge?: string;
  back?: boolean;
  /** a child: small body, big head */
  kid?: boolean;
  fit?: "shirt" | "kurta" | "saree";
  top?: readonly string[];
  low?: string;
  arms?: keyof typeof ARMS;
  mood?: "smile" | "flat" | "open" | "laugh" | "angry";
  look?: [number, number];
  tilt?: number;
  hair?: "short" | "curls" | "bun" | "tails" | "bald" | "long" | "shaved";
  grey?: boolean;
  /** hair that is neither black nor grey */
  dye?: string;
  beard?: string;
  skin?: number;
  /** a skin that is not in the list, for visitors from far away */
  tone?: string;
  tache?: boolean;
  specs?: boolean;
  shades?: boolean;
  blindfold?: boolean;
  bindi?: boolean;
  tie?: string;
  bow?: string;
  safa?: string[];
  garland?: boolean;
  mask?: boolean;
  /** drawn behind the person, in the person's own space */
  behind?: ReactNode;
  children?: ReactNode;
};

/** Rajeev is the one with the curls */
export const YOU = { hair: "curls", top: [GERU, DUDHI] } as const;

export function Person(p: Look) {
  const { s = 1, edge = KAALI, fit = "shirt", top = [DUDHI, KAALI], low = KAALI, arms = "down", mood = "smile", look = [0, 0], hair = "short", skin = 0 } = p;
  const tone = p.tone ?? SKIN[skin], hc = p.dye ?? (p.grey ? DUDHI : KAALI), he = p.grey ? KAALI : edge;
  const limb = (d: string, w = 7.6) => <g key={d}><path d={d} stroke={edge} strokeWidth={w + 3.8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={tone} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
  const both = ARMS[arms].map((d) => limb(d));
  const body = fit === "saree" ? "M-15 -77Q0 -83 15 -77L23 -63L17 -54L28 -4Q0 3 -28 -4L-17 -54L-23 -63Z" : fit === "kurta" ? "M-15 -77Q0 -83 15 -77L23 -63L17 -56L23 -21Q0 -15 -23 -21L-17 -56L-23 -63Z" : "M-15 -77Q0 -83 15 -77L23 -63L17 -57L19 -38Q0 -33 -19 -38L-17 -57L-23 -63Z";
  const head = p.kid ? "translate(0 -78) scale(1.34) translate(0 78)" : undefined;
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${(p.flip ? -1 : 1) * s} ${s})${p.kid ? " scale(0.72)" : ""}`}>
      {p.behind}
      {!FRONT.has(arms) && both}
      {fit !== "saree" && <>
        <path d={fit === "kurta" ? "M-13 -26H-1V-5H-12ZM13 -26H1V-5H12Z" : "M-15 -44H15L14 -5H3L0 -28L-3 -5H-14Z"} fill={fit === "kurta" ? DUDHI : low} stroke={edge} strokeWidth="2.400" strokeLinejoin="round" />
        <path d="M-14 -3h10M4 -3h10" stroke={edge} strokeWidth="9" strokeLinecap="round" /><path d="M-14 -3h10M4 -3h10" stroke={fit === "kurta" ? GERU : tone} strokeWidth="5" strokeLinecap="round" />
      </>}
      <Shape d={body} c={[...top]} edge={edge} />
      {fit === "saree" && <><path d="M-13 -78Q-4 -52 20 -38L24 -20" stroke={KAALI} strokeWidth="12" fill="none" strokeLinecap="round" /><path d="M-13 -78Q-4 -52 20 -38L24 -20" stroke={top[1]} strokeWidth="8" fill="none" strokeLinecap="round" /><path d="M-27 -10Q0 -3 27 -10" stroke={top[1]} strokeWidth="3" fill="none" /></>}
      {p.tie && <path d="M-3 -77h6l2.500 21l-5.500 7l-5.500 -7z" fill={p.tie} stroke={KAALI} strokeWidth="2" strokeLinejoin="round" />}
      {FRONT.has(arms) && both}
      <g transform={head}>
        <g transform={`rotate(${p.tilt ?? 0} 0 -82)`}>
          <path d="M-5 -86V-77Q0 -73 5 -77V-86Z" fill={tone} />
          {hair === "tails" && <><ellipse cx="-20" cy="-93" rx="6" ry="10" transform="rotate(24 -20 -93)" fill={hc} stroke={he} strokeWidth="1.800" /><ellipse cx="20" cy="-93" rx="6" ry="10" transform="rotate(-24 20 -93)" fill={hc} stroke={he} strokeWidth="1.800" /></>}
          {hair === "long" && <path d="M-19 -76Q-25 -115 0 -114.500Q25 -115 19 -76Q14 -70 9 -76V-92H-9V-76Q-14 -70 -19 -76Z" fill={hc} stroke={he} strokeWidth="2" strokeLinejoin="round" />}
          {hair === "bun" && <circle cx="0" cy="-113" r="7" fill={hc} stroke={he} strokeWidth="2" />}
          <path d="M-15 -96q-4 -1 -3.500 3t4 4M15 -96q4 -1 3.500 3t-4 4" fill={tone} stroke={edge} strokeWidth="2" />
          <circle cx="0" cy="-95" r="15" fill={tone} stroke={edge} strokeWidth="2.600" />
          {p.back ? (
            <path d="M-14.600 -91Q-17 -112 0 -111Q17 -112 14.600 -91Q8 -82 0 -82T-14.600 -91Z" fill={hc} stroke={he} strokeWidth="2" />
          ) : (
            <>
              {hair === "shaved" ? <path d="M-13.500 -101Q0 -106 13.500 -101" fill="none" stroke={KAALI} strokeWidth="1.300" strokeDasharray="1.500 2.500" /> : hair === "bald" ? <path d="M-15 -92q-4 -7 1 -12q2 6 1 11zM15 -92q4 -7 -1 -12q-2 6 -1 11z" fill={hc} stroke={he} strokeWidth="1.600" /> : <path d={hair === "bun" || hair === "tails" ? "M-16 -92Q-17 -113 0 -112.500Q17 -113 16 -92Q12 -104 0 -107Q-12 -104 -16 -92Z" : "M-15 -95Q-16 -112 0 -111.500Q16 -112 15 -95Q9 -104 0 -104T-15 -95Z"} fill={hc} stroke={he} strokeWidth="2" strokeLinejoin="round" />}
              {p.grey && <path d="M-12.500 -90l3 1M12.500 -90l-3 1M-12 -87l3 -.5M12 -87l-3 -.5" stroke={KAALI} strokeWidth="1.200" strokeLinecap="round" />}
              {p.beard && <path d="M-14.500 -92Q-14 -79.500 0 -79.500T14.500 -92Q11 -86.500 6 -88.500Q0 -90.500 -6 -88.500Q-11 -86.500 -14.500 -92Z" fill={p.beard} stroke={KAALI} strokeWidth="1.500" strokeLinejoin="round" />}
              {[-6, 6].map((e) => <g key={e}><path d={`M${e - 4.800} -94q4.800 -5.600 9.600 0q-4.800 4.600 -9.600 0z`} fill="#fff" stroke={KAALI} strokeWidth="1.300" /><circle cx={e + look[0]} cy={-94.300 + look[1]} r="2.200" fill={KAALI} /></g>)}
              {mood === "angry" && <path d="M-12 -102.500L-2.500 -98M12 -102.500L2.500 -98" stroke={KAALI} strokeWidth="2.800" strokeLinecap="round" />}
              {mood === "open" && <path d="M-10.500 -102q4 -3 8 -.5M10.500 -102q-4 -3 -8 -.5" stroke={KAALI} strokeWidth="1.800" fill="none" strokeLinecap="round" />}
              <path d="M0 -93l-1.600 5h3" fill="none" stroke={KAALI} strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" />
              {mood === "laugh" ? <path d="M-5.500 -86Q0 -84.500 5.500 -86Q4 -79.500 0 -79.500T-5.500 -86Z" fill={DUDHI} stroke={KAALI} strokeWidth="1.500" strokeLinejoin="round" /> : mood === "open" ? <ellipse cx="0" cy="-83.500" rx="3" ry="3.800" fill={KAALI} /> : <path d={mood === "smile" ? "M-4.500 -85.500q4.500 4 9 0" : mood === "angry" ? "M-4.500 -83q4.500 -4 9 0" : "M-4 -84h8"} fill="none" stroke={KAALI} strokeWidth="1.900" strokeLinecap="round" />}
              {p.tache && <path d="M-7.500 -85.500Q-4 -89.500 0 -87Q4 -89.500 7.500 -85.500Q3 -86 0 -85.200Q-3 -86 -7.500 -85.500Z" fill={hc} stroke={KAALI} strokeWidth="1.300" strokeLinejoin="round" />}
              {p.bindi && <circle cx="0" cy="-101" r="1.900" fill={GERU} />}
              {p.specs && <g fill="none" stroke={KAALI} strokeWidth="1.700"><circle cx="-6" cy="-94" r="6" /><circle cx="6" cy="-94" r="6" /><path d="M-12 -94h-3M12 -94h3" /></g>}
              {p.shades && <path d="M-13 -98h26M-11.500 -98v3q0 5 5 5t5 -5v-3M1.500 -98v3q0 5 5 5t5 -5v-3" fill={KAALI} stroke={KAALI} strokeWidth="2.400" strokeLinejoin="round" />}
            </>
          )}
          {hair === "curls" && <g fill={KAALI} stroke={edge === KAALI ? "#4a352b" : edge} strokeWidth="1.300">{[[-13, -100], [-10, -107], [-3, -111], [5, -111], [11, -106], [14, -99], [-6, -104], [2, -106], [8, -102]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="5.300" />)}</g>}
          {p.blindfold && <><path d="M-16 -98.500Q0 -102 16 -98.500V-90Q0 -88 -16 -90Z" fill={GERU} stroke={KAALI} strokeWidth="2" strokeLinejoin="round" /><path d="M-16 -95l-11 -5M-16 -93l-10 5" stroke={GERU} strokeWidth="4" strokeLinecap="round" /></>}
          {p.mask && <><path d="M-16 -97L-15 -121L-7 -110H7L15 -121L16 -97Q15 -89 9 -89.500Q3 -90 0 -93Q-3 -90 -9 -89.500Q-15 -89 -16 -97Z" fill={KAALI} stroke={DUDHI} strokeWidth="1.800" strokeLinejoin="round" /><path d="M-11 -95.500l8 2.500q-5 3 -8 -2.500zM11 -95.500l-8 2.500q5 3 8 -2.500z" fill="#fff" /></>}
          {p.safa && <><Shape d="M-18 -99Q-20 -119 0 -120Q20 -119 18 -99Q0 -107 -18 -99Z" c={p.safa} s={3.6} w={30} /><path d="M15 -101q9 6 6 20l-6 -3q2 -9 -3 -13z" fill={p.safa[0]} stroke={KAALI} strokeWidth="2" strokeLinejoin="round" /></>}
        </g>
      </g>
      {p.bow && <path d="M0 -74l-10 -6v12zM0 -74l10 -6v12z" fill={p.bow} stroke={KAALI} strokeWidth="2" strokeLinejoin="round" />}
      {p.garland && <g fill={PEELI} stroke={GERU} strokeWidth="1.600">{Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * Math.PI; return <circle key={i} cx={-Math.cos(a) * 12.500} cy={-74 + Math.sin(a) * 34} r="4" />; })}</g>}
      {p.children}
    </g>
  );
}

/** a word on a thumbnail: white with a black edge, the way Rajeev does it */
export const Word = ({ x, y, size = 30, fill = "#fff", anchor = "start", dev, children }: { x: number; y: number; size?: number; fill?: string; anchor?: "start" | "middle" | "end"; dev?: boolean; children: ReactNode }) => (
  <text x={x} y={y} fontSize={size} textAnchor={anchor} fontWeight="800" fontFamily={dev ? "var(--f-anek-dev)" : "var(--f-anek)"} stroke={KAALI} strokeWidth={size * 0.2} strokeLinejoin="round" fill={fill} style={{ fontStretch: dev ? undefined : "118%", paintOrder: "stroke" }}>{children}</text>
);

/** plain letters on a board */
export const Ink = ({ x, y, size = 18, fill = KAALI, dev, children }: { x: number; y: number; size?: number; fill?: string; dev?: boolean; children: ReactNode }) => (
  <text x={x} y={y} fontSize={size} textAnchor="middle" fontWeight="800" fontFamily={dev ? "var(--f-anek-dev)" : "var(--f-anek)"} fill={fill} stroke="none">{children}</text>
);
