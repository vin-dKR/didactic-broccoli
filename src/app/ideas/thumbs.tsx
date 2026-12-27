import type { ReactNode } from "react";
import { Me } from "@/components/sketch";
import { Band, DUDHI, GERU, HARA, Ink, KAALI, type Look, NEEL, PEELI, Person, Shape, Word, YOU } from "./mural";

const P = Person;
const Rings = ({ x, y, c, s = 22, w = 760 }: { x: number; y: number; c: string[]; s?: number; w?: number }) => <Band d={`M${x} ${y}v.01`} w={w} c={c} s={s} />;
const Bg = ({ c }: { c: string }) => <rect width="480" height="270" fill={c} />;
/** a painted strip of floor with little triangles, like the foot of a mud wall */
const Foot = ({ y, c = GERU, t = DUDHI }: { y: number; c?: string; t?: string }) => (
  <g><path d={`M0 ${y}H480V270H0Z`} fill={c} /><path d={`M0 ${y}H480`} stroke={KAALI} strokeWidth="3" />
    {Array.from({ length: 25 }, (_, i) => <path key={i} d={`M${i * 20} ${y + 6}h20l-10 11z`} fill={t} />)}</g>
);
const Star = ({ x, y, r, fill, edge = KAALI, dash }: { x: number; y: number; r: number; fill: string; edge?: string; dash?: string }) => (
  <path d={`M${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, k = i % 2 ? r * 0.46 : r; return `${(x + Math.cos(a) * k).toFixed(1)} ${(y + Math.sin(a) * k).toFixed(1)}`; }).join("L")}Z`} fill={fill} stroke={edge} strokeWidth="4" strokeLinejoin="round" strokeDasharray={dash} />
);
const Flash = ({ x, y, r }: { x: number; y: number; r: number }) => <path d={`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`} fill="#fff" stroke={KAALI} strokeWidth="1.600" />;
const Say = ({ x, y, w, h = 34, tail, size = 20, children }: { x: number; y: number; w: number; h?: number; tail: string; size?: number; children: string }) => (
  <g stroke={KAALI} strokeWidth="2.600" strokeLinejoin="round"><path d={tail} fill="#fff" /><rect x={x} y={y} width={w} height={h} rx="13" fill="#fff" /><path d={tail} fill="#fff" stroke="none" /><text x={x + w / 2} y={y + h / 2 + size * 0.34} textAnchor="middle" fontSize={size} fontWeight="700" fontFamily="var(--f-hand)" fill={KAALI} stroke="none">{children}</text></g>
);
const Heads = ({ list, edge = DUDHI }: { list: [x: number, y: number, s: number, kind?: "curls" | "bun" | "tails"][]; edge?: string }) => (
  <>{list.map(([x, y, s, kind]) => (
    <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${s})`} fill={KAALI} stroke={edge} strokeWidth="2.200">
      <path d="M-26 40Q-26 14 -8 12H8Q26 14 26 40Z" />{kind === "bun" && <circle cy="-17" r="7" />}{kind === "tails" && <><ellipse cx="-19" cy="2" rx="6" ry="10" /><ellipse cx="19" cy="2" rx="6" ry="10" /></>}<circle r="15" />
      {kind === "curls" && [[-12, -5], [-7, -12], [1, -15], [9, -11], [13, -3], [-4, -3], [4, -5], [-9, 4], [0, 5], [9, 5]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="5.400" strokeWidth="1.400" />)}
    </g>
  ))}</>
);
const Mithai = () => <g transform="translate(-14 -64)"><rect width="28" height="17" rx="2" fill={GERU} stroke={KAALI} strokeWidth="2.200" /><path d="M0 6h28M14 0v17" stroke={PEELI} strokeWidth="2.400" /></g>;
const Marigolds = ({ from, to, sag, n }: { from: [number, number]; to: [number, number]; sag: number; n: number }) => (
  <g fill={PEELI} stroke={GERU} strokeWidth="1.800">{Array.from({ length: n }, (_, i) => { const k = i / (n - 1); return <circle key={i} cx={from[0] + (to[0] - from[0]) * k} cy={from[1] + (to[1] - from[1]) * k + sag * 4 * k * (1 - k)} r="5" />; })}</g>
);
const Goat = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={KAALI} strokeWidth="2.600" strokeLinejoin="round" strokeLinecap="round">
    <path d="M-12 -16V0M-4 -16V0M20 -16V0M28 -16V0" strokeWidth="6" /><Shape d="M-18 -34Q-16 -46 6 -46Q32 -47 34 -32Q35 -15 24 -14H-8Q-20 -16 -18 -34Z" c={["#fff", KAALI]} s={4} w={36} />
    <path d="M34 -38q8 -5 7 -11" fill="none" strokeWidth="4" /><path d="M-14 -40L-24 -58Q-40 -60 -46 -48Q-44 -40 -30 -40L-20 -32Z" fill="#fff" /><path d="M-26 -58q-1 -12 9 -16M-32 -59q-3 -11 5 -17" fill="none" strokeWidth="3.600" /><path d="M-38 -41l-2 9l6 -7" fill={KAALI} /><circle cx="-33" cy="-51" r="1.600" fill={KAALI} />
  </g>
);

const crowd: Look[] = [
  { x: 262, y: 222, fit: "saree", hair: "bun", top: [HARA, PEELI], arms: "up", mood: "laugh", skin: 2 },
  { x: 308, y: 218, tache: true, top: [NEEL, DUDHI], arms: "up", mood: "laugh", skin: 1 },
  { x: 354, y: 222, fit: "saree", hair: "bun", top: [DUDHI, GERU], arms: "wide", mood: "laugh" },
  { x: 402, y: 218, top: [KAALI, DUDHI], arms: "up", mood: "open", skin: 3 },
  { x: 446, y: 224, fit: "saree", hair: "bun", top: [NEEL, PEELI], arms: "up", mood: "laugh", skin: 2 },
];

/** one thumbnail for each big idea, 480 by 270 */
export const THUMBS: Record<string, ReactNode> = {
  egg: (
    <g><Bg c={NEEL} /><Rings x={250} y={120} c={[NEEL, "#3b4d78"]} s={24} />
      <path d="M0 196Q120 180 250 192T480 186V270H0Z" fill={HARA} stroke={KAALI} strokeWidth="3" /><path d="M0 222Q130 208 250 218T480 212M0 250Q130 236 250 246T480 240" stroke="#4c6b39" strokeWidth="6" fill="none" />
      {([
        { x: 28, y: 226, s: 0.82, top: [GERU, DUDHI], arms: "up", mood: "open", skin: 1 }, { x: 72, y: 220, s: 0.8, fit: "saree", hair: "bun", top: [PEELI, GERU], arms: "hold", mood: "open", skin: 2 },
        { x: 332, y: 218, s: 0.8, top: [DUDHI, KAALI], arms: "raise", mood: "open", tache: true, skin: 1 }, { x: 456, y: 222, s: 0.82, fit: "saree", hair: "bun", grey: true, top: [DUDHI, HARA], arms: "hold", mood: "open", skin: 0 },
      ] as Look[]).map((p) => <P key={p.x} {...p} />)}
      <g transform="translate(234 0)">
        <Shape d="M0 14C48 14 78 96 76 150C74 204 42 232 0 232S-74 204 -76 150C-78 96 -48 14 0 14Z" c={["#fff6e2", "#e6d3ae"]} s={10} w={150} />
        {[[-38, 96, 9, 12, 20], [22, 60, 7, 9, -10], [-22, 178, 12, 8, 8], [40, 190, 8, 6, 0], [-52, 146, 6, 8, 0], [4, 206, 7, 5, 0]].map(([a, b, rx, ry, r]) => <ellipse key={`${a}${b}`} cx={a} cy={b} rx={rx} ry={ry} transform={`rotate(${r} ${a} ${b})`} fill={GERU} />)}
        <path d="M30 40L14 72L36 88L12 116L34 132L22 152" stroke={KAALI} strokeWidth="9" fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M30 40L14 72L36 88L12 116L34 132L22 152" stroke={PEELI} strokeWidth="3.600" fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M36 88L56 82M12 116L-6 112M34 132L50 140" stroke={KAALI} strokeWidth="4" strokeLinecap="round" />
      </g>
      <P x={112} y={256} s={1.26} hair="bun" bindi top={[PEELI, KAALI]} low={NEEL} arms="point" mood="open" look={[2, 0]} skin={0}><path d="M50 -75L64 -78" stroke={KAALI} strokeWidth="10" strokeLinecap="round" /><circle cx="69" cy="-79" r="8.500" fill={GERU} stroke={KAALI} strokeWidth="2.400" /></P>
      <P x={48} y={260} s={1.24} tache top={["#3d4657", KAALI]} arms="hold" mood="flat" look={[2, 0]} skin={1}><g transform="translate(16 -98)"><path d="M-14 -13H18V11H-14Z" fill={KAALI} stroke={DUDHI} strokeWidth="2" /><path d="M18 -8L30 -13V11L18 6Z" fill="#7c8896" stroke={KAALI} strokeWidth="2" /><circle cx="-6" cy="-18" r="6" fill={KAALI} stroke={DUDHI} strokeWidth="1.800" /><circle cx="8" cy="-18" r="6" fill={KAALI} stroke={DUDHI} strokeWidth="1.800" /></g></P>
      <P x={376} y={258} s={1.34} flip fit="kurta" grey specs hair="bald" top={["#fff", "#c9d3dc"]} arms="point" mood="open" look={[2, 0]} skin={2}><path d="M52 -76L63 -84" stroke={KAALI} strokeWidth="7" strokeLinecap="round" /><circle cx="74" cy="-93" r="14" fill="#cfe6ee" fillOpacity=".75" stroke={KAALI} strokeWidth="5" /></P>
      <P x={434} y={262} s={1.28} flip fit="kurta" specs hair="short" top={["#fff", "#c9d3dc"]} arms="hold" mood="flat" look={[2, 0]} skin={1}><g transform="translate(0 -52) rotate(5)"><rect x="-15" y="-15" width="30" height="34" rx="2" fill="#fff" stroke={KAALI} strokeWidth="2.400" /><circle cy="0" r="6.500" fill="none" stroke={KAALI} strokeWidth="2" /><path d="M-8 12H8" stroke={KAALI} strokeWidth="2" /></g></P>
      <P x={206} y={352} s={1.28} {...YOU} mood="smile" look={[1, -1]} /><g fill={KAALI} stroke={DUDHI} strokeWidth="1.600"><rect x="190" y="225" width="14" height="13" rx="4" /><rect x="208" y="225" width="14" height="13" rx="4" /><path d="M204 230h4" strokeWidth="3" /></g>
      <path d="M142 272Q138 246 158 246Q164 232 180 241Q190 232 204 242Q220 232 230 243Q246 234 252 248Q270 248 266 272Z" fill="#3f5c2f" stroke={KAALI} strokeWidth="3" strokeLinejoin="round" /><path d="M164 258l7 -7M190 260l6 -8M216 258l7 -7M242 260l6 -7" stroke="#6f9a52" strokeWidth="3" strokeLinecap="round" />
      <Me x={140} y={205} to="M174 208Q184 210 187 217M177 215L189 220L193 208" size={25} />
    </g>
  ),
  alien: (
    <g><Bg c={DUDHI} /><Rings x={232} y={110} c={[DUDHI, "#ecdcc0"]} />
      <path d="M0 222H480V270H0Z" fill="#8d8578" stroke={KAALI} strokeWidth="3" /><path d="M8 250h60M104 250h60M330 250h60M426 250h54" stroke={DUDHI} strokeWidth="5" />
      <g stroke={KAALI} strokeLinejoin="round" strokeWidth="3.400" transform="translate(4 4)"><path d="M-8 92Q-6 66 22 66H100Q124 66 131 90L144 158H-8Z" fill={PEELI} /><path d="M18 84H88V160H18Z" fill={KAALI} /></g>
      <clipPath id="cab"><path d="M22 88H92V164H22Z" /></clipPath><g clipPath="url(#cab)"><P x={58} y={246} s={1.2} tache top={["#c9a062", KAALI]} arms="down" mood="open" look={[2, 0]} skin={1} /></g>
      <g stroke={KAALI} strokeLinejoin="round" strokeWidth="3.400" transform="translate(4 4)"><path d="M100 86H112Q118 86 120 93L132 150H100Z" fill="#cfe6ee" /><path d="M-8 156H144L158 184V216H-8Z" fill={HARA} /><path d="M-8 178H150" stroke={PEELI} strokeWidth="7" /><circle cx="150" cy="190" r="8" fill="#fff" /><circle cx="28" cy="220" r="18" fill={KAALI} /><circle cx="28" cy="220" r="7" fill="#aab2bd" /><circle cx="126" cy="220" r="18" fill={KAALI} /><circle cx="126" cy="220" r="7" fill="#aab2bd" /></g>
      <path d="M356 262V54H474V262" fill={GERU} stroke={KAALI} strokeWidth="4" /><path d="M372 262V76H458V262" fill="#4a1c10" stroke={KAALI} strokeWidth="3" />
      <g transform="rotate(-3 414 62)"><rect x="350" y="44" width="128" height="38" rx="3" fill="#fff" stroke={KAALI} strokeWidth="3" /><Ink x={414} y={61} size={16}>KAMRA</Ink><Ink x={414} y={77} size={16}>KHALI HAI</Ink></g>
      <P x={416} y={260} s={1.5} grey tache hair="bald" fit="kurta" top={["#fff", "#d5dde3"]} arms="cross" mood="flat" look={[-2, -1]} skin={2} />
      <P x={240} y={258} s={1.42} tone="#86b052" top={[GERU, DUDHI]} hair="shaved" arms="down">
        <g stroke={KAALI} strokeLinejoin="round" strokeLinecap="round"><path d="M-10 -134Q-13 -148 -23 -153M10 -134Q13 -148 23 -153" fill="none" strokeWidth="4.400" /><circle cx="-25" cy="-155" r="6" fill={PEELI} strokeWidth="2.400" /><circle cx="25" cy="-155" r="6" fill={PEELI} strokeWidth="2.400" />
          <Shape d="M0 -76C-13 -76 -31 -94 -31 -112C-31 -130 -15 -138 0 -138S31 -130 31 -112C31 -94 13 -76 0 -76Z" c={["#86b052", "#9cc566"]} s={6} w={44} />
          <path d="M-4 -98C-8 -110 -20 -118 -27 -114C-26 -102 -15 -94 -4 -98ZM4 -98C8 -110 20 -118 27 -114C26 -102 15 -94 4 -98Z" fill={KAALI} strokeWidth="2" /><path d="M-20 -110l4 3M20 -110l-4 3" stroke="#fff" strokeWidth="3" /><path d="M-5 -85q5 3 10 0" fill="none" strokeWidth="2.600" /></g>
        <g stroke={KAALI} strokeWidth="2.400" strokeLinejoin="round"><path d="M12 -34H38L34 -2H16Z" fill={PEELI} /><path d="M17 -34Q25 -46 33 -34" fill="none" /><path d="M17 -34Q14 -48 20 -54Q26 -46 23 -34Z" fill={HARA} /><path d="M29 -34L38 -52" stroke="#5a2f6b" strokeWidth="7" strokeLinecap="round" /><rect x="-46" y="-31" width="34" height="27" rx="3" fill="#7a3d1c" /><path d="M-35 -31v-6h12v6M-46 -18h34" fill="none" /></g>
      </P>
      <Say x={283} y={92} w={112} h={31} size={17.5} tail="M368 121L403 134L384 118Z">Bachelor ho?</Say>
      <Me x={146} y={58} to="M184 64Q196 70 198 84M188 75L199 87L207 74" size={30} />
    </g>
  ),
  relatives: (
    <g><Bg c={PEELI} /><Rings x={104} y={140} c={[PEELI, "#dd9a28"]} /><Foot y={236} />
      <g transform="translate(94 244)">
        <path d="M-44 0V-104Q-44 -122 -26 -122H26Q44 -122 44 -104V0" fill={GERU} stroke={KAALI} strokeWidth="3.400" />
        <P x={0} y={12} s={1.36} fit="saree" hair="bun" grey specs bindi top={[DUDHI, HARA]} arms="hold" mood="laugh" look={[2, 0]} skin={0} />
        <Shape d="M-50 -50Q0 -68 50 -50L56 0Q0 8 -56 0Z" c={[NEEL, DUDHI]} s={6} w={60} /><path d="M-54 -58V2M54 -58V2" stroke={KAALI} strokeWidth="9" strokeLinecap="round" />
      </g>
      {crowd.map((p) => <P key={p.x} s={1.02} {...p} />)}
      <P x={330} y={250} s={1.3} fit="saree" hair="bun" bindi top={[GERU, PEELI]} arms="hold" mood="laugh" look={[-2, 0]} skin={2}><Mithai /></P>
      <P x={404} y={252} s={1.28} tache fit="kurta" top={[DUDHI, KAALI]} arms="strike" mood="laugh" look={[-2, 0]} skin={1} />
      <P x={282} y={256} s={1.12} kid hair="tails" top={[PEELI, KAALI]} low={GERU} arms="up" mood="laugh" skin={0} />
      <P x={218} y={254} s={1.42} {...YOU} arms="wide" mood="laugh" look={[-2, 0]} />
      <Say x={250} y={12} w={218} tail="M352 44L340 84L374 44Z">Kitne patle ho gaye!</Say>
      <Me x={158} y={56} to="M196 62Q212 68 212 90M202 82L212 92L221 80" size={30} />
    </g>
  ),
  batman: (
    <g><Bg c={NEEL} /><Rings x={356} y={92} c={[NEEL, "#33456b"]} s={26} />
      {[[40, 34], [96, 20], [150, 52], [214, 26], [456, 28], [24, 92], [250, 74]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.400" fill={DUDHI} />)}
      <circle cx="356" cy="92" r="66" fill={PEELI} stroke={KAALI} strokeWidth="4" /><Band d="M356 92v.01" w={124} c={[PEELI, "#f3c566"]} s={14} />
      {[1, -1].map((k) => <path key={k} transform={`translate(356 96) scale(${k * 1.02} 1.02)`} d="M-.6 16C4 7 8 5 13 9C18 0 25 0 30 7C36 -2 44 0 53 9C51 -13 37 -24 18 -26C20 -15 14 -11 7 -12L5 -22L1.500 -14H-.6Z" fill={KAALI} />)}
      {[[0, 150, 54], [58, 172, 46], [262, 178, 50], [316, 160, 44], [364, 186, 54], [422, 166, 58]].map(([x, y, w]) => <g key={x}><path d={`M${x} ${y}h${w}V270h${-w}z`} fill="#1c2640" />{[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => (r * 5 + c * 3 + x) % 4 < 2 && <rect key={`${r}${c}`} x={x + 9 + c * 14} y={y + 12 + r * 19} width="7" height="9" fill={PEELI} />))}</g>)}
      <path d="M0 232H480V270H0Z" fill={KAALI} /><path d="M0 232H480M0 244H480M0 256H480" stroke={DUDHI} strokeWidth="2.600" /><path d="M0 250h480" stroke={GERU} strokeWidth="2.600" strokeDasharray="26 12" />
      <g transform="translate(70 232)"><path d="M-36 0V-76H36V0Z" fill="#aab2bd" stroke={KAALI} strokeWidth="3.400" /><path d="M-36 -76L-26 -90H46L36 -76M36 -76L46 -90V-14L36 0" fill="#8b94a1" stroke={KAALI} strokeWidth="3.400" strokeLinejoin="round" /><path d="M-12 -83h30" stroke={KAALI} strokeWidth="5" strokeLinecap="round" /><path d="M-2 -84l5 -22l17 4l-5 19z" fill="#fff" stroke={KAALI} strokeWidth="2.400" strokeLinejoin="round" /><Ink x={0} y={-42} size={15.500}>SHIKAYAT</Ink><Ink x={0} y={-24} size={15.500}>BOX</Ink></g>
      <P x={196} y={234} s={1.82} {...YOU} top={["#3d4657", KAALI]} mask arms="hips" mood="flat" edge={DUDHI}
        behind={<Shape d="M-13 -78Q0 -72 13 -78Q26 -66 40 -40Q58 -20 70 -26Q60 -6 36 -4Q30 -10 22 -3Q14 -10 6 -3Q-2 -10 -10 -3Q-18 -10 -26 -3Q-30 -44 -13 -78Z" c={[KAALI, GERU]} s={6.5} w={60} edge={DUDHI} />} />
      <g transform="translate(262 232)"><path d="M-22 0V-24H22V0Z" fill={GERU} stroke={KAALI} strokeWidth="3" /><path d="M-9 -24v-9h18v9M-22 -13h44" fill="none" stroke={KAALI} strokeWidth="3" /><path d="M-4 -34l16 -18l6 6l-15 18z" fill="#aab2bd" stroke={KAALI} strokeWidth="2.200" /></g>
      <Me x={84} y={52} to="M124 44Q140 38 154 46M143 35L156 47L141 55" size={30} />
    </g>
  ),
  grooms: (
    <g><Bg c="#8c2d1a" /><path d="M26 74H454V270H26Z" fill="#641e10" /><path d="M26 74V270M454 74V270" stroke={KAALI} strokeWidth="5" />
      {[[106, "₹15 LAKH"], [240, "₹40 LAKH"], [374, "FREE"]].map(([x, t], i) => (
        <g key={t}><path d={`M${+x - 50} 224h100v46h-100z`} fill={DUDHI} stroke={KAALI} strokeWidth="3" /><path d={`M${+x - 50} 235h100M${+x - 50} 246h100`} stroke={GERU} strokeWidth="3" />
          {i === 2 && <><circle cx={+x} cy={118} r="38" fill="none" stroke={KAALI} strokeWidth="13" /><circle cx={+x} cy={118} r="38" fill="none" stroke="#fff" strokeWidth="8" /></>}
          {i === 0 && <P x={+x} y={226} s={1.12} fit="kurta" top={[DUDHI, KAALI]} safa={[PEELI, GERU]} specs mood="smile" skin={2} />}
          {i === 1 && <P x={+x} y={226} s={1.12} fit="kurta" top={[PEELI, GERU]} safa={[GERU, PEELI]} tache mood="flat" skin={1} />}
          {i === 2 && <P x={+x} y={226} s={1.12} {...YOU} fit="kurta" top={[NEEL, DUDHI]} mood="laugh" arms="hips" />}
          <g transform={`rotate(${[-4, 3, -3][i]} ${x} 168)`}><path d={`M${+x - 14} 146L${x} 156L${+x + 14} 146`} stroke={KAALI} strokeWidth="2.400" fill="none" /><rect x={+x - 42} y="156" width="84" height="28" rx="4" fill="#fff" stroke={KAALI} strokeWidth="3" /><Ink x={+x} y={176.500} size={18}>{t}</Ink></g>
        </g>
      ))}
      <path d="M14 50H466L454 84H26Z" fill={DUDHI} stroke={KAALI} strokeWidth="3.400" strokeLinejoin="round" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${14 + i * 75.300} 50h37.700l${1 - i * 0.4} 34h${-35.600}z`} fill={PEELI} stroke={KAALI} strokeWidth="2.400" />)}
      <rect x="112" y="8" width="256" height="50" rx="7" fill={KAALI} stroke={DUDHI} strokeWidth="3.400" /><Ink x={240} y={45} size={33} fill={PEELI} dev>दूल्हा स्टोर</Ink>
      <Heads list={[[46, 236, 1.3, "bun"], [172, 242, 1.34], [306, 242, 1.34, "bun"], [440, 238, 1.3]]} />
      <Me x={414} y={128} to="M448 134Q452 150 428 156M438 146L426 157L441 165" size={28} />
    </g>
  ),
  festival: (
    <g><Bg c={PEELI} /><Rings x={240} y={150} c={[PEELI, "#dd9a28"]} /><Foot y={244} />
      <g transform="translate(240 135) rotate(-3)"><rect x="-80" y="-129" width="160" height="258" rx="20" fill={KAALI} /><clipPath id="greeting"><rect x="-71" y="-115" width="142" height="230" rx="9" /></clipPath>
        <g clipPath="url(#greeting)"><rect x="-71" y="-115" width="142" height="230" fill="#fff3d6" /><Band d="M0 62v.01" w={250} c={["#fff3d6", "#f6cf86"]} s={26} /><Band d="M0 62v.01" w={88} c={[GERU, PEELI]} s={11} /><path d="M-71 66Q-30 52 0 66T71 62V115H-71Z" fill={HARA} stroke={KAALI} strokeWidth="2.600" />
          <Marigolds from={[-72, -106]} to={[72, -106]} sag={15} n={13} />
          <g stroke="#fff3d6" strokeWidth="7" strokeLinejoin="round" style={{ paintOrder: "stroke" }}><text y="-50" textAnchor="middle" fontSize="30" fontWeight="800" fontFamily="var(--f-anek-dev)" fill={GERU}>मामा दिवस</text><text y="-26" textAnchor="middle" fontSize="19" fontWeight="700" fontFamily="var(--f-anek-dev)" fill={KAALI}>की हार्दिक</text><text y="-4" textAnchor="middle" fontSize="19" fontWeight="700" fontFamily="var(--f-anek-dev)" fill={KAALI}>शुभकामनाएँ</text></g>
          {[-36, 36].map((x) => <g key={x} transform={`translate(${x} 92)`} stroke={KAALI} strokeWidth="2.200" strokeLinejoin="round"><path d="M-17 -2H17Q14 12 0 12T-17 -2Z" fill={GERU} /><path d="M0 -3Q-7 -11 0 -22Q7 -11 0 -3Z" fill={PEELI} /></g>)}</g></g>
      <P x={82} y={258} s={1.66} fit="kurta" tache garland top={[DUDHI, KAALI]} arms="hold" mood="laugh" look={[2, 0]} skin={1}><g transform="translate(0 -50)" stroke={KAALI} strokeWidth="2"><ellipse rx="24" ry="6" fill="#aab2bd" />{[[-12, -6], [0, -7], [12, -6], [-6, -15], [6, -15], [0, -23]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="6.200" fill={PEELI} />)}</g></P>
      <P x={394} y={258} s={1.66} {...YOU} mood="smile" look={[-2, 0]}><g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 -69L29 -57L9 -76" stroke={KAALI} strokeWidth="11.400" /><path d="M18 -69L29 -57L9 -76" stroke="#a15a34" strokeWidth="7.600" /><path d="M7 -78L3 -89" stroke={KAALI} strokeWidth="7" /><path d="M7 -78L3 -89" stroke="#a15a34" strokeWidth="4" /></g></P>
      <g transform="translate(152 44) rotate(-12)"><Star x={0} y={0} r={43} fill={GERU} /><Ink x={0} y={7} size={17} fill="#fff">NAYA</Ink></g>
      <Me x={404} y={52} to="M412 60Q408 68 400 74M412 72L399 75L399 62" size={30} />
    </g>
  ),
  "dhoni-contest": (
    <g><Bg c={NEEL} /><Rings x={240} y={20} c={[NEEL, "#33456b"]} s={24} />
      {[34, 446].map((x) => <g key={x}><path d={`M${x} 40V190`} stroke={KAALI} strokeWidth="8" /><rect x={x - 26} y="16" width="52" height="30" rx="3" fill={KAALI} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={x - 16 + (i % 3) * 16} cy={24 + Math.floor(i / 3) * 14} r="5" fill="#fff" />)}</g>)}
      <path d="M0 176Q240 158 480 176V270H0Z" fill={HARA} stroke={KAALI} strokeWidth="3" /><path d="M0 214Q240 198 480 214M0 244Q240 230 480 244" stroke="#4c6b39" strokeWidth="6" fill="none" />
      <g transform="translate(240 38) rotate(-1.500)"><rect x="-146" y="-30" width="292" height="60" fill="#fff" stroke={KAALI} strokeWidth="3" /><Ink x={0} y={-4} size={23}>DHONI JAISE DIKHTE HO?</Ink><Ink x={0} y={19} size={17} fill={GERU}>Sunday, 7:07 pm. Inaam ₹777</Ink></g>
      {([
        { x: 50, y: 256, s: 1.26, hair: "long", dye: "#8a4a22", mood: "laugh" },
        { x: 124, y: 260, s: 1.3, hair: "short", mood: "smile", skin: 1 },
        { x: 200, y: 263, s: 1.32, hair: "shaved", mood: "laugh", skin: 2 },
        { x: 350, y: 260, s: 1.3, flip: true, hair: "short", beard: "#d8cfc2", mood: "flat", skin: 1 },
      ] as Look[]).map((d) => <P key={d.x} {...d} top={[PEELI, "#f3c566"]} low={NEEL} arms="strike"><g transform="translate(33 -104) rotate(30)"><path d="M0 8V-12" stroke={KAALI} strokeWidth="6.500" strokeLinecap="round" /><path d="M-6 -11H6L7 -46Q0 -51 -7 -46Z" fill="#e2c08a" stroke={KAALI} strokeWidth="2.400" strokeLinejoin="round" /></g><g transform={d.flip ? "scale(-1 1)" : undefined}><Ink x={0} y={-47} size={22}>7</Ink></g></P>)}
      <P x={270} y={265} s={1.34} kid hair="long" dye="#8a4a22" top={[PEELI, "#f3c566"]} low={NEEL} arms="up" mood="laugh"><Ink x={0} y={-47} size={22}>7</Ink></P>
      <P x={432} y={263} s={1.38} {...YOU} arms="hold" mood="open" look={[-2, 0]}><g transform="translate(0 -52) rotate(-6)"><rect x="-15" y="-15" width="30" height="34" rx="2" fill="#fff" stroke={KAALI} strokeWidth="2.400" /><path d="M-8 -5H8M-8 2H8M-8 9H3" stroke={KAALI} strokeWidth="2" /></g></P>
      <Me x={384} y={92} to="M424 90Q434 92 434 102M424 97L435 105L444 95" size={27} />
    </g>
  ),
  wedding: (
    <g><Bg c={DUDHI} /><Rings x={240} y={150} c={[DUDHI, "#ecdcc0"]} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 41 - 4} 0h40l-20 26z`} fill={[GERU, PEELI, HARA][i % 3]} stroke={KAALI} strokeWidth="2.200" strokeLinejoin="round" />)}
      <path d="M126 250V34M354 250V34" stroke={KAALI} strokeWidth="13" /><path d="M126 250V34M354 250V34" stroke={GERU} strokeWidth="8" />
      <Marigolds from={[126, 38]} to={[354, 38]} sag={34} n={21} /><Marigolds from={[126, 42]} to={[126, 168]} sag={0} n={12} /><Marigolds from={[354, 42]} to={[354, 168]} sag={0} n={12} />
      <Foot y={242} />
      <P x={40} y={256} s={1.24} kid top={[NEEL, DUDHI]} arms="up" mood="laugh" skin={1} /><P x={92} y={260} s={1.24} kid hair="tails" top={[PEELI, GERU]} low={GERU} arms="up" mood="laugh" skin={2} />
      <P x={204} y={256} s={1.62} fit="saree" hair="bun" grey specs bindi garland top={[GERU, PEELI]} arms="down" mood="smile" look={[2, 0]} skin={0} />
      <P x={284} y={256} s={1.62} fit="kurta" grey tache garland safa={[PEELI, GERU]} top={[DUDHI, KAALI]} arms="down" mood="smile" look={[-2, 0]} skin={1}><path d="M23 -38V-3" stroke={KAALI} strokeWidth="6" strokeLinecap="round" /><path d="M23 -38q-7 -8 -11 -1" stroke={KAALI} strokeWidth="5" fill="none" strokeLinecap="round" /></P>
      <P x={416} y={256} s={1.44} {...YOU} top={[HARA, DUDHI]} arms="hold" mood="laugh" look={[-2, 0]}><g transform="translate(0 -46) rotate(-10)"><path d="M-23 -13Q0 -21 23 -13V13Q0 21 -23 13Z" fill={GERU} stroke={KAALI} strokeWidth="2.600" /><path d="M-23 -13L-8 17L6 -18L20 14" stroke={DUDHI} strokeWidth="2.200" fill="none" /><ellipse cx="-23" cy="0" rx="6" ry="13" fill={DUDHI} stroke={KAALI} strokeWidth="2.400" /><ellipse cx="23" cy="0" rx="6" ry="13" fill={DUDHI} stroke={KAALI} strokeWidth="2.400" /></g></P>
      <Me x={420} y={66} to="M438 72Q444 82 436 94M448 88L435 96L431 82" size={28} />
    </g>
  ),
  "kids-film": (
    <g><Bg c={KAALI} /><path d="M92 14H388V166H92Z" fill="#fff3d6" stroke={DUDHI} strokeWidth="5" />
      <Band d="M136 46v.01" w={44} c={[PEELI, "#fff3d6"]} s={7} /><path d="M94 150Q170 138 240 148T386 144V164H94Z" fill={HARA} /><path d="M94 156Q170 146 240 155T386 152" stroke={KAALI} strokeWidth="2" fill="none" />
      <P x={206} y={158} s={1.18} kid top={[NEEL, DUDHI]} arms="strike" mood="angry" look={[2, 0]} skin={1}><path d="M33 -106L60 -146M26 -112L42 -102" stroke={KAALI} strokeWidth="9" strokeLinecap="round" /><path d="M33 -106L60 -146M26 -112L42 -102" stroke="#c99a5b" strokeWidth="5" strokeLinecap="round" /></P><Goat x={312} y={158} s={1.06} />
      {[0, 1].map((k) => <g key={k} transform={k ? "translate(480 0) scale(-1 1)" : undefined}><path d="M0 0H86Q74 90 92 190H0Z" fill={GERU} stroke={KAALI} strokeWidth="3" />{[14, 32, 50, 68].map((x) => <path key={x} d={`M${x} 0Q${x - 6} 90 ${x + 5} 190`} stroke="#8c2d1a" strokeWidth="6" fill="none" />)}</g>)}
      <path d="M0 0H480V12Q440 26 400 12Q360 26 320 12Q280 26 240 12Q200 26 160 12Q120 26 80 12Q40 26 0 12Z" fill={GERU} stroke={PEELI} strokeWidth="3" />
      <path d="M0 186H480V270H0Z" fill={KAALI} /><path d="M0 186H480" stroke={DUDHI} strokeWidth="3" />
      <P x={54} y={206} s={1.56} kid hair="tails" specs top={[PEELI, KAALI]} low={GERU} arms="raise" mood="open" edge={DUDHI} skin={2}><g transform="translate(30 -118) rotate(8)"><path d="M-22 -20H22V8H-22Z" fill={KAALI} stroke={DUDHI} strokeWidth="2.600" /><path d="M-22 -22L20 -32L22 -24L-20 -14Z" fill={DUDHI} stroke={KAALI} strokeWidth="2" /><path d="M-10 -24l5 7M4 -28l5 7" stroke={KAALI} strokeWidth="4" /></g></P>
      <Heads list={[[124, 216, 1], [168, 218, 1, "bun"], [212, 216, 1], [256, 218, 1, "tails"], [388, 216, 1, "bun"], [430, 218, 1]]} />
      <Heads list={[[96, 250, 1.3, "bun"], [160, 252, 1.3], [226, 250, 1.3, "tails"], [396, 252, 1.3], [456, 250, 1.3, "bun"]]} /><Heads list={[[316, 236, 1.7, "curls"]]} />
      <g transform="translate(366 236)"><path d="M-15 -14H15L11 24H-11Z" fill="#fff" stroke={KAALI} strokeWidth="2.600" /><path d="M-7 -14L-5 24M7 -14L5 24" stroke={GERU} strokeWidth="5" /><path d="M-17 -14a7 7 0 0 1 9 -8a8 8 0 0 1 15 0a7 7 0 0 1 9 8z" fill={PEELI} stroke={KAALI} strokeWidth="2.400" /></g>
      <Me x={262} y={214} to="M294 208Q304 206 308 212" size={28} />
    </g>
  ),
  "33": (
    <g><Bg c={HARA} /><Rings x={240} y={90} c={[HARA, "#67904e"]} /><path d="M132 150V270M348 150V270" stroke={KAALI} strokeWidth="13" /><path d="M132 150V270M348 150V270" stroke="#aab2bd" strokeWidth="7" />
      <rect x="44" y="14" width="392" height="156" fill={GERU} stroke={KAALI} strokeWidth="5" /><clipPath id="board"><rect x="50" y="20" width="380" height="144" /></clipPath>
      <g clipPath="url(#board)"><Rings x={134} y={96} c={[GERU, "#a63a22"]} s={18} w={520} /><P x={134} y={236} s={1.58} top={[DUDHI, KAALI]} garland mood="laugh" skin={1} /></g>
      <rect x="51" y="21" width="378" height="142" fill="none" stroke={PEELI} strokeWidth="4" strokeDasharray="1 11" strokeLinecap="round" />
      <Word x={310} y={66} size={33} anchor="middle" dev>बधाई हो!</Word><Word x={310} y={150} size={92} fill={PEELI} anchor="middle">33%</Word>
      <path d="M0 244Q240 232 480 244V270H0Z" fill={PEELI} stroke={KAALI} strokeWidth="3" />
      <P x={214} y={266} s={0.94} back top={[DUDHI, KAALI]} skin={1} arms="hips" /><P x={268} y={266} s={1} {...YOU} arms="raise" mood="laugh" look={[-2, -1]} />
      <Me x={316} y={222} to="M312 214Q300 206 288 206M297 198L286 206L297 214" size={28} />
    </g>
  ),
  blind: (
    <g><Bg c={PEELI} /><Rings x={300} y={86} c={[PEELI, "#dd9a28"]} s={20} /><path d="M0 226H480V270H0Z" fill={KAALI} />{[-10, 74, 158, 242, 326, 410].map((x) => <path key={x} d={`M${x} 262L${x + 14} 234h40l-6 28z`} fill={DUDHI} />)}<path d="M0 226H480" stroke={DUDHI} strokeWidth="3" />
      <Band d="M70 58C94 40 110 72 86 80C58 88 40 52 66 32C102 6 146 50 122 86" w={9} c={[KAALI, GERU]} s={5} />
      {[14, 28, 42].map((r) => <path key={r} d={`M${420 - r} ${60 - r * 0.7}A${r * 1.3} ${r * 1.3} 0 0 0 ${420 - r} ${60 + r * 0.7}`} fill="none" stroke={KAALI} strokeWidth="5" strokeLinecap="round" />)}<path d="M424 48h12l16 -12v48l-16 -12h-12z" fill={GERU} stroke={KAALI} strokeWidth="3" strokeLinejoin="round" />
      <P x={302} y={252} s={1.8} fit="kurta" grey shades top={[DUDHI, KAALI]} arms="point" mood="laugh" skin={1}><path d="M53 -76L82 -2" stroke={KAALI} strokeWidth="6.400" strokeLinecap="round" /><path d="M53 -76L82 -2" stroke="#fff" strokeWidth="3.400" strokeLinecap="round" /><path d="M78 -12L82 -2" stroke={GERU} strokeWidth="3.600" strokeLinecap="round" /></P>
      <P x={186} y={252} s={1.8} {...YOU} blindfold arms="reach" mood="open" tilt={-5} />
      <Me x={96} y={132} to="M136 126Q148 122 156 108M144 110L157 106L160 119" size={30} />
    </g>
  ),
  "hotel-maa": (
    <g><Bg c={GERU} />{Array.from({ length: 6 }, (_, r) => Array.from({ length: 13 }, (_, c) => (r + c) % 2 === 0 && <rect key={`${r}${c}`} x={c * 40 - 20} y={r * 40} width="40" height="40" fill="#a63a22" />))}
      <rect x="120" y="8" width="240" height="46" rx="6" fill={DUDHI} stroke={KAALI} strokeWidth="4" /><Ink x={240} y={42} size={32} fill={GERU} dev>होटल माँ</Ink>
      <P x={240} y={256} s={1.44} {...YOU} top={[PEELI, KAALI]} arms="up" mood="open" look={[0, 1]} />
      <P x={112} y={254} s={1.72} flip fit="saree" hair="bun" bindi top={[HARA, PEELI]} arms="strike" mood="angry" look={[-2, 0]} skin={2}><path d="M33 -104L40 -134" stroke={KAALI} strokeWidth="7" strokeLinecap="round" /><path d="M33 -104L40 -134" stroke="#aab2bd" strokeWidth="3.600" strokeLinecap="round" /><path d="M33 -133a10 8 0 0 0 19 5z" fill="#aab2bd" stroke={KAALI} strokeWidth="2.400" /></P>
      <P x={368} y={254} s={1.72} fit="saree" hair="bun" grey specs bindi top={[NEEL, DUDHI]} arms="strike" mood="angry" look={[-2, 0]} skin={0}><g transform="translate(33 -106) rotate(24)"><path d="M0 14V-34" stroke={KAALI} strokeWidth="6" strokeLinecap="round" /><rect x="-7" y="-26" width="14" height="32" rx="6" fill="#c99a5b" stroke={KAALI} strokeWidth="2.600" /></g></P>
      <path d="M0 218H480V270H0Z" fill="#c98a3a" stroke={KAALI} strokeWidth="4" /><path d="M0 232H480M0 246H480M0 260H480" stroke="#a86d28" strokeWidth="2.600" />
      <ellipse cx="240" cy="226" rx="92" ry="15" fill="#aab2bd" stroke={KAALI} strokeWidth="3.400" /><path d="M186 224Q196 172 228 170T270 224Z" fill="#fff" stroke={KAALI} strokeWidth="3" /><path d="M200 208q6 -4 12 0M222 196q6 -4 12 0M236 212q6 -4 12 0M214 218q6 -4 12 0" stroke={KAALI} strokeWidth="2" fill="none" />{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={292} cy={222 - i * 8} rx="29" ry="8" fill={PEELI} stroke={KAALI} strokeWidth="2.400" />)}
      <g transform="translate(420 246)"><path d="M-40 -26H40L32 14H-32Z" fill="#c99a5b" stroke={KAALI} strokeWidth="3" /><path d="M-38 -14H38M-35 -2H35" stroke={KAALI} strokeWidth="2" />{[-22, -4, 14].map((x, i) => <rect key={x} x={x} y={-48} width="16" height="28" rx="3" fill={KAALI} stroke="#fff" strokeWidth="2" transform={`rotate(${[-9, 3, 12][i]} ${x} -30)`} />)}</g>
      <Me x={160} y={84} to="M198 82Q210 82 216 94M204 91L217 96L222 83" size={28} />
    </g>
  ),
  handpump: (
    <g><Bg c={HARA} /><Rings x={222} y={120} c={[HARA, "#67904e"]} /><path d="M0 208Q240 196 480 208V270H0Z" fill="#c98a3a" stroke={KAALI} strokeWidth="3" />
      <g transform="translate(222 220)" stroke={KAALI} strokeLinejoin="round" strokeLinecap="round"><path d="M-52 0Q0 -14 52 0L60 12H-60Z" fill={DUDHI} strokeWidth="3.400" /><path d="M10 -128Q60 -150 92 -92" fill="none" strokeWidth="15" /><path d="M10 -128Q60 -150 92 -92" fill="none" stroke="#7c8896" strokeWidth="8" />
        <Shape d="M-15 0V-92H15V0Z" c={["#7c8896", KAALI]} s={5} w={30} /><path d="M-15 -66H-46Q-56 -66 -56 -56V-44H-42V-52H-15Z" fill="#7c8896" strokeWidth="3.400" /><path d="M-24 -92H24V-118Q24 -140 0 -140T-24 -118Z" fill={GERU} strokeWidth="3.400" /><path d="M-49 -36v5" stroke="#9fd0e6" strokeWidth="6" />
        <path d="M-9 -118v5M9 -118v5M-7 -103q7 -6 14 0" stroke={DUDHI} strokeWidth="3.400" fill="none" /></g>
      {[[-6, 70, 118, 112, GERU], [-6, 132, 128, 134, PEELI], [-6, 190, 138, 158, NEEL], [66, -8, 146, 82, NEEL], [334, -8, 280, 76, PEELI], [250, -8, 226, 56, GERU]].map(([a, b, c, d, f]) => (
        <g key={`${a}${b}`} strokeLinecap="round"><path d={`M${a} ${b}L${c} ${d}`} stroke={KAALI} strokeWidth="19" /><path d={`M${a} ${b}L${+a + (+c - +a) * 0.72} ${+b + (+d - +b) * 0.72}`} stroke="#a15a34" strokeWidth="13" /><path d={`M${+a + (+c - +a) * 0.74} ${+b + (+d - +b) * 0.74}L${c} ${d}`} stroke="#2a221e" strokeWidth="11" /><circle cx={+c} cy={+d} r="12.500" fill={f as string} stroke={KAALI} strokeWidth="3" /></g>
      ))}
      <P x={398} y={262} s={1.62} flip {...YOU} arms="point" mood="flat" look={[2, 0]}><g transform="translate(54 -77)"><path d="M0 0L14 -4" stroke={KAALI} strokeWidth="9" strokeLinecap="round" /><circle cx="19" cy="-5.500" r="8" fill={PEELI} stroke={KAALI} strokeWidth="2.400" /></g></P>
      <Flash x={40} y={36} r={26} /><Flash x={168} y={26} r={17} /><Flash x={454} y={58} r={24} /><Flash x={72} y={206} r={14} />
      <g><path d="M0 230H480V270H0Z" fill="#fff" stroke={KAALI} strokeWidth="3.400" /><path d="M0 230H92V270H0Z" fill={GERU} stroke={KAALI} strokeWidth="3.400" /><Ink x={46} y={259} size={26} fill="#fff">LIVE</Ink><Ink x={286} y={258} size={23.500}>HANDPUMP NE KUCH NAHI KAHA</Ink></g>
      <Me x={330} y={34} to="M366 38Q382 44 384 60M374 52L385 63L394 51" size={30} />
    </g>
  ),
  school: (
    <g><Bg c="#c98a3a" /><rect x="16" y="12" width="448" height="156" fill="#2f4a3c" stroke={KAALI} strokeWidth="9" /><rect x="16" y="12" width="448" height="156" fill="none" stroke="#a86d28" strokeWidth="4" />
      <g fill="#fff" fontFamily="var(--f-hand)" fontWeight="700" fontSize="25"><text x="170" y="48">Period 1: UPI</text><text x="170" y="77">Period 2: Instagram</text></g><path d="M170 85h232" stroke={PEELI} strokeWidth="2.600" strokeDasharray="7 4" />
      <Foot y={236} />
      <path d="M52 250L60 208H124L132 250" fill="none" stroke={KAALI} strokeWidth="8" strokeLinecap="round" /><path d="M46 200H138V212H46Z" fill={DUDHI} stroke={KAALI} strokeWidth="3" />
      <P x={92} y={202} s={1.76} kid hair="tails" specs top={["#fff", NEEL]} low={NEEL} arms="point" mood="angry" look={[2, 0]} tie={GERU} skin={2}><path d="M52 -77L92 -96" stroke={KAALI} strokeWidth="6.500" strokeLinecap="round" /><path d="M52 -77L92 -96" stroke="#c99a5b" strokeWidth="3" strokeLinecap="round" /></P>
      <P x={252} y={256} s={1.44} tache top={["#fff", NEEL]} low={NEEL} tie={GERU} arms="ears" mood="flat" look={[-2, 1]} skin={1} />
      <P x={332} y={256} s={1.4} fit="saree" hair="bun" bindi top={["#fff", NEEL]} tie={GERU} arms="raise" mood="laugh" look={[-2, 0]} skin={0} />
      <P x={406} y={258} s={1.34} {...YOU} arms="strike" mood="laugh" look={[-2, 0]}><path d="M33 -104v-12" stroke={KAALI} strokeWidth="6" strokeLinecap="round" /><path d="M19 -116Q22 -136 33 -138Q44 -136 47 -116Z" fill={PEELI} stroke={KAALI} strokeWidth="2.600" strokeLinejoin="round" /><circle cx="33" cy="-112" r="3.600" fill={KAALI} /></P>
      <Me x={366} y={112} to="M398 112Q404 114 404 118" size={24} />
    </g>
  ),
  england: (
    <g><Bg c="#cfdac6" /><path d="M0 120Q90 74 190 108T360 92T480 104V270H0Z" fill="#a9bd9a" /><path d="M0 176Q120 150 250 170T480 162V270H0Z" fill={HARA} />
      <g stroke={KAALI} strokeWidth="3.400" strokeLinejoin="round"><path d="M150 60V26H172V76" fill={GERU} /><Shape d="M20 118L108 34L196 118Z" c={[GERU, "#8c2d1a"]} s={9} w={70} /><path d="M34 118H182V212H34Z" fill={DUDHI} />{[50, 128].map((x) => <g key={x}><rect x={x} y="134" width="38" height="42" fill={PEELI} /><path d={`M${x + 19} 134v42M${x} 155h38`} strokeWidth="2.600" /></g>)}<path d="M94 212V160Q94 146 108 146T122 160V212Z" fill={NEEL} /><circle cx="108" cy="92" r="12" fill={DUDHI} /><path d="M108 80v24M96 92h24" strokeWidth="2.400" /></g>
      <path d="M176 20Q300 78 480 16" stroke={KAALI} strokeWidth="2.600" fill="none" />{Array.from({ length: 9 }, (_, i) => { const k = 0.07 + i * 0.107, x = 176 + 304 * k, y = (1 - k) ** 2 * 20 + 2 * (1 - k) * k * 78 + k * k * 16; return <path key={i} d={`M${x - 13} ${y - 1}h26l-13 24z`} fill={[GERU, "#fff", NEEL][i % 3]} stroke={KAALI} strokeWidth="2.200" strokeLinejoin="round" />; })}
      <P x={216} y={256} s={1.36} grey tache hair="bald" top={[NEEL, DUDHI]} bow={GERU} arms="hold" mood="laugh" look={[2, 0]} skin={2}><path d="M-22 -106Q0 -114 22 -106M-13 -108V-122Q0 -127 13 -122V-108" fill={KAALI} stroke={KAALI} strokeWidth="4" strokeLinejoin="round" /></P>
      <P x={286} y={256} s={1.36} fit="saree" grey hair="bun" specs top={["#fff", GERU]} arms="hold" mood="laugh" look={[2, 0]} skin={2}><path d="M-27 -103Q0 -114 27 -103Q0 -98 -27 -103Z" fill={PEELI} stroke={KAALI} strokeWidth="2.600" /><path d="M-13 -106Q-12 -123 0 -123T13 -106Q0 -111 -13 -106Z" fill={PEELI} stroke={KAALI} strokeWidth="2.600" /><circle cx="11" cy="-110" r="5" fill={GERU} stroke={KAALI} strokeWidth="1.800" /></P>
      <P x={432} y={254} s={1.52} flip {...YOU} arms="raise" mood="laugh" look={[2, 1]} bow={PEELI}><g transform="translate(33 -116) rotate(24)"><path d="M-14 12Q-17 -10 0 -11T16 12Z" fill={DUDHI} stroke={KAALI} strokeWidth="2.600" /><path d="M15 2q10 -2 12 -11" fill="none" stroke={KAALI} strokeWidth="5" strokeLinecap="round" /><path d="M-13 -1q-10 3 -4 11" fill="none" stroke={KAALI} strokeWidth="3" /><circle cy="-13" r="3" fill={KAALI} /></g></P>
      <path d="M352 84Q345 150 345 196" stroke={KAALI} strokeWidth="7" fill="none" /><path d="M352 84Q345 150 345 196" stroke="#9a5a2a" strokeWidth="4" fill="none" />
      <path d="M178 212H474L484 270H168Z" fill="#fff" stroke={KAALI} strokeWidth="3.400" strokeLinejoin="round" /><path d="M174 232Q190 246 206 232T238 232T270 232T302 232T334 232T366 232T398 232T430 232T462 232T480 236" fill="none" stroke={GERU} strokeWidth="3" />
      {[196, 262, 345, 452].map((x) => <g key={x} stroke={KAALI} strokeWidth="2.400"><path d={`M${x - 13} 196h26q-1 16 -13 16t-13 -16z`} fill={PEELI} /><path d={`M${x + 13} 199q9 1 1 9`} fill="none" /></g>)}<g stroke={KAALI} strokeWidth="2.600"><g transform="translate(20 0)"><path d="M362 212V182H406V212Z" fill="#c98a3a" /><path d="M362 190q7 9 14.500 0t14.500 0t15 0V180H362Z" fill="#fff" /><circle cx="384" cy="175" r="5" fill={GERU} /></g></g>
      <Me x={422} y={50} to="M446 57Q452 70 444 82M455 76L442 84L438 70" size={25} />
    </g>
  ),
  "one-star": (
    <g><Bg c={NEEL} /><Rings x={148} y={84} c={[NEEL, "#33456b"]} s={24} />
      <Star x={56} y={76} r={46} fill={PEELI} /><Star x={148} y={76} r={46} fill={PEELI} />{[240, 332, 424].map((x) => <Star key={x} x={x} y={76} r={42} fill="#222e4b" edge={DUDHI} dash="9 8" />)}<path d="M240 34V118L214 111L219 84L200 65L227 61Z" fill={PEELI} />
      <path d="M0 236H480V270H0Z" fill="#c98a3a" stroke={KAALI} strokeWidth="3" />
      <g stroke={KAALI} strokeWidth="3.400" strokeLinejoin="round"><path d="M24 240V170H160V240Z" fill={DUDHI} /><path d="M12 172L30 142H154L172 172Z" fill={GERU} /><path d="M46 142L36 172M74 142L70 172M102 142L104 172M130 142L138 172" strokeWidth="2.400" /><path d="M40 240V194H74V240Z" fill={KAALI} /><path d="M30 238L58 214" strokeWidth="6" /><g transform="rotate(9 118 200)"><rect x="86" y="186" width="66" height="26" fill="#fff" /><Ink x={119} y={205} size={17}>DHABA</Ink></g></g>
      <path d="M212 248L236 118M264 248L262 118M217 224h47M221 202h43M225 180h38M229 158h34M233 138h29" stroke={KAALI} strokeWidth="9" strokeLinecap="round" /><path d="M212 248L236 118M264 248L262 118M217 224h47M221 202h43M225 180h38M229 158h34M233 138h29" stroke="#c99a5b" strokeWidth="4.600" strokeLinecap="round" />
      <P x={272} y={226} s={1.36} flip {...YOU} arms="raise" mood="laugh" look={[2, -1]} edge={KAALI}><path d="M29 -110L25 -126" stroke={KAALI} strokeWidth="6.500" strokeLinecap="round" /><path d="M18 -126h14l1 -13h-16z" fill={PEELI} stroke={KAALI} strokeWidth="2.400" strokeLinejoin="round" /></P>
      <P x={408} y={254} s={1.66} tache specs top={[DUDHI, KAALI]} arms="cross" mood="flat" look={[-2, -1]} skin={1} />
      <Me x={316} y={168} to="M322 146Q316 132 298 126M308 119L296 125L304 136" size={28} />
    </g>
  ),
};
