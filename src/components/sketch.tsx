/** A tiny kit for drawing storyboards: marker lines, one red, one yellow. */
import type { ReactNode } from "react";

export const INK = "#1f1a24";
export const RED = "#d8432c";
export const SUN = "#f7c63f";
const TONE = "#d9d2c4";
const PAPER = "#fffdf8";

type Pose = "stand" | "point" | "stop" | "up" | "phone" | "shrug" | "hips" | "hold" | "sit" | "clap" | "write";
type Face = "flat" | "smile" | "open" | "sad" | "angry";

type ManProps = {
  x: number;
  y: number;
  s?: number;
  pose?: Pose;
  face?: Face;
  shirt?: string;
  text?: string[];
  /** Rajeev has the curly hair */
  curly?: boolean;
  bun?: boolean;
  cap?: string;
  shades?: boolean;
  garland?: boolean;
  headset?: boolean;
  flip?: boolean;
};

const ARMS: Record<Pose, [string, string]> = {
  stand: ["-10 -52 -17 -39 -14 -26", "10 -52 17 -39 14 -26"],
  point: ["-10 -52 -20 -42 -11 -32", "10 -52 24 -51 39 -54"],
  stop: ["-10 -52 -20 -42 -11 -32", "10 -52 22 -58 22 -76"],
  up: ["-10 -52 -21 -63 -17 -81", "10 -52 21 -63 17 -81"],
  phone: ["-10 -52 -17 -39 -14 -26", "10 -52 21 -47 13 -62"],
  shrug: ["-10 -52 -20 -42 -31 -55", "10 -52 20 -42 31 -55"],
  hips: ["-10 -52 -23 -42 -11 -31", "10 -52 23 -42 11 -31"],
  hold: ["-10 -52 -16 -40 3 -39", "10 -52 16 -40 5 -37"],
  sit: ["-10 -52 -14 -38 6 -32", "10 -52 18 -40 14 -32"],
  clap: ["-10 -52 -17 -44 -1 -52", "10 -52 17 -44 1 -52"],
  write: ["-10 -52 -16 -40 2 -38", "10 -52 18 -42 6 -42"],
};
const MOUTH: Record<Face, ReactNode> = {
  flat: <path d="M-4 -61h8" />,
  smile: <path d="M-5 -62.5q5 5 10 0" />,
  open: <ellipse cx="0" cy="-60.5" rx="2.6" ry="3.4" fill={INK} />,
  sad: <path d="M-4 -60q4 -4 8 0" />,
  angry: <path d="M-4 -60.5q4 -3 8 0M-7 -71l5 2M7 -71l-5 2" />,
};

export function Man({ x, y, s = 1, pose = "stand", face = "flat", shirt = PAPER, text, curly, bun, cap, shades, garland, headset, flip }: ManProps) {
  const [l, r] = ARMS[pose];
  const words = text && (
    <text textAnchor="middle" fontSize={text.length > 1 ? 6.4 : 7} fontWeight="800" fill={shirt === PAPER || shirt === "#fff" ? INK : "#fff"} stroke="none" fontFamily="var(--f-anek)" transform={flip ? "scale(-1 1)" : undefined}>
      {text.map((t, i) => (
        <tspan key={t} x="0" y={-44 + i * 7.5}>{t}</tspan>
      ))}
    </text>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {pose === "sit" ? <path d="M-5 -26L12 -24L12 -2M5 -26L18 -23L18 -2" /> : <path d="M-5 -26L-8 0h-4M5 -26L8 0h4" />}
      <path d="M-11 -54Q0 -59 11 -54L13 -25H-13Z" fill={shirt} />
      {words}
      <polyline points={l} />
      <polyline points={r} />
      {pose === "phone" && <rect x="9" y="-73" width="6" height="12" rx="1.5" fill={INK} />}
      <circle cx="0" cy="-67" r="10.5" fill={PAPER} />
      {curly && <path d="M-11 -66q-4 -5 0 -9q0 -7 6 -6q3 -5 7 -2q7 -2 8 5q5 4 1 11q-3 -6 -8 -6q-8 1 -14 7z" fill={INK} />}
      {bun && <path d="M-10.500 -68q1 -10 10.500 -10t10.500 10q-10 -6 -21 0zM7 -78a4 4 0 1 0 6 4" fill={INK} />}
      {cap && <path d="M-11 -69q1 -11 11 -11t11 11h7q-1 3 -7 3z" fill={cap} />}
      {shades ? <path d="M-8 -69h16M-7.500 -69v3q3 3 6 0v-3M1.500 -69v3q3 3 6 0v-3" fill={INK} /> : <path d="M-3.600 -68.500v.6M3.600 -68.500v.6" strokeWidth="3" />}
      {MOUTH[face]}
      {headset && <path d="M-11 -68q0 -13 11 -13t11 13M11 -68v5q-1 4 -6 4" stroke={RED} />}
      {garland && <path d="M-8 -54Q-10 -34 0 -31Q10 -34 8 -54" stroke="#f08a24" strokeWidth="5" strokeDasharray="1 6" />}
    </g>
  );
}

export function Bubble({ x, y, w, h = 26, tail, children, dark }: { x: number; y: number; w: number; h?: number; tail?: [number, number]; children: string | string[]; dark?: boolean }) {
  const rows = Array.isArray(children) ? children : [children];
  const fill = dark ? INK : PAPER;
  return (
    <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
      {tail && <path d={`M${tail[0]} ${tail[1]}L${x + w / 2 - 7} ${tail[1] > y ? y + h - 1 : y + 1}L${x + w / 2 + 7} ${tail[1] > y ? y + h - 1 : y + 1}Z`} fill={fill} />}
      <rect x={x} y={y} width={w} height={h} rx="11" fill={fill} />
      {tail && <path d={`M${x + w / 2 - 6} ${tail[1] > y ? y + h - 1 : y + 1}h12`} stroke={fill} strokeWidth="3.4" />}
      <text x={x + w / 2} textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--f-hand)" fill={dark ? "#fff" : INK} stroke="none">
        {rows.map((t, i) => (
          <tspan key={i} x={x + w / 2} y={y + h / 2 + 4.8 + (i - (rows.length - 1) / 2) * 14}>{t}</tspan>
        ))}
      </text>
    </g>
  );
}

export function Sign({ x, y, w, h, fill = PAPER, color = INK, size = 13, lines, posts, strike }: { x: number; y: number; w: number; h: number; fill?: string; color?: string; size?: number; lines: string[]; posts?: number; strike?: number }) {
  return (
    <g stroke={INK} strokeWidth="2.4" strokeLinecap="round">
      {posts && <path d={`M${x + w * 0.2} ${y + h}v${posts}M${x + w * 0.8} ${y + h}v${posts}`} />}
      <rect x={x} y={y} width={w} height={h} fill={fill} />
      <text textAnchor="middle" fontSize={size} fontWeight="800" fill={color} stroke="none" fontFamily="var(--f-anek), var(--f-anek-dev)">
        {lines.map((t, i) => (
          <tspan key={i} x={x + w / 2} y={y + h / 2 + size * 0.36 + (i - (lines.length - 1) / 2) * size * 1.12}>{t}</tspan>
        ))}
      </text>
      {strike !== undefined && <path d={`M${x + 8} ${y + h / 2 + (strike - (lines.length - 1) / 2) * size * 1.12 + 2}L${x + w - 8} ${y + h / 2 + (strike - (lines.length - 1) / 2) * size * 1.12 - 3}`} stroke={RED} strokeWidth="4" />}
    </g>
  );
}

export const Ground = ({ y = 172 }: { y?: number }) => <path d={`M6 ${y}Q80 ${y - 3} 160 ${y}T314 ${y - 1}`} stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />;
export const Sun = ({ x, y, r = 15 }: { x: number; y: number; r?: number }) => (
  <g stroke={INK} strokeWidth="2.2" strokeLinecap="round">
    <circle cx={x} cy={y} r={r} fill={SUN} />
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4;
      return <path key={i} d={`M${(x + Math.cos(a) * (r + 5)).toFixed(1)} ${(y + Math.sin(a) * (r + 5)).toFixed(1)}L${(x + Math.cos(a) * (r + 12)).toFixed(1)} ${(y + Math.sin(a) * (r + 12)).toFixed(1)}`} />;
    })}
  </g>
);

export function Bus({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth="2.6" strokeLinejoin="round">
      <path d="M0 -14V-66Q0 -74 8 -74H116Q128 -74 130 -62L134 -36V-14Z" fill={RED} />
      <path d="M0 -32H134" fill="none" stroke={PAPER} strokeWidth="4" />
      {[8, 32, 56, 80].map((i) => <rect key={i} x={i} y="-64" width="19" height="22" rx="2" fill="#cfe6ee" />)}
      <path d="M106 -64H118Q122 -64 124 -56L127 -42H106Z" fill="#cfe6ee" />
      <circle cx="28" cy="-13" r="12" fill={INK} /><circle cx="28" cy="-13" r="4" fill={TONE} />
      <circle cx="104" cy="-13" r="12" fill={INK} /><circle cx="104" cy="-13" r="4" fill={TONE} />
    </g>
  );
}

export function Shed({ x, y, s = 1, label = "BUS STOP" }: { x: number; y: number; s?: number; label?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
      <path d="M8 0V-70M92 0V-70" stroke="#a9793c" strokeWidth="5" />
      <path d="M-4 -68L10 -88H92L104 -68Z" fill={TONE} />
      <path d="M22 -86L16 -70M42 -87L39 -70M62 -87L63 -70M82 -86L87 -70" strokeWidth="1.6" />
      <rect x="20" y="-67" width="60" height="15" fill={SUN} />
      <text x="50" y="-55.500" textAnchor="middle" fontSize="11" fontWeight="800" fill={INK} stroke="none" fontFamily="var(--f-anek)">{label}</text>
      <path d="M18 -20H82M24 -20V0M76 -20V0" strokeWidth="4" stroke="#a9793c" />
    </g>
  );
}

export const Tone = ({ d }: { d: string }) => <path d={d} fill={TONE} />;

/** the label and arrow from Rajeev's thumbnails */
export function Me({ x, y, to, size = 26 }: { x: number; y: number; to: string; size?: number }) {
  return (
    <g>
      <path d={to} fill="none" stroke="#000" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d={to} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x={x} y={y} fontSize={size} fontWeight="800" fontFamily="var(--f-anek)" style={{ fontStretch: "125%", paintOrder: "stroke" }} stroke="#000" strokeWidth="6" strokeLinejoin="round" fill="#fff">me</text>
    </g>
  );
}

export function Big({ x, y, size = 24, fill = "#fff", children, anchor = "start" }: { x: number; y: number; size?: number; fill?: string; children: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={size} textAnchor={anchor} fontWeight="800" fontFamily="var(--f-anek)" stroke="#000" strokeWidth={size * 0.2} strokeLinejoin="round" fill={fill} style={{ paintOrder: "stroke" }}>
      {children}
    </text>
  );
}

export function Panel({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  return (
    <svg viewBox="0 0 320 200" className={className} role="img" aria-label={label}>
      <defs>
        <filter id="wobble" x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="3.4" />
        </filter>
      </defs>
      <rect width="320" height="200" fill={PAPER} />
      <g filter="url(#wobble)">{children}</g>
    </svg>
  );
}
