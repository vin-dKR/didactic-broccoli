import type { ReactNode } from "react";
import { Big, Bubble, Bus, Ground, INK, Man, Me, RED, SUN, Shed, Sign, Sun } from "./sketch";

const BLUE = "#4d8fc4";
const GREEN = "#5fa36b";
const GREY = "#9a93a3";
const NP = ["NOT", "POLICE"];

const Car = ({ x, y, c = BLUE, flip }: { x: number; y: number; c?: string; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} stroke={INK} strokeWidth="2.4" strokeLinejoin="round">
    <path d="M0 -8V-20Q1 -25 8 -26L18 -38H46L58 -26L68 -23V-8Z" fill={c} />
    <path d="M14 -26L21 -34H31V-26ZM35 -34H44L51 -26H35Z" fill="#fff" strokeWidth="1.8" />
    <circle cx="16" cy="-7" r="7" fill={INK} /><circle cx="53" cy="-7" r="7" fill={INK} />
  </g>
);
const Dummy = ({ x, y, s = 1, crown }: { x: number; y: number; s?: number; crown?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M0 -25V-3M-13 0Q0 -7 13 0" />
    <path d="M-11 -54Q0 -59 11 -54L13 -25H-13Z" fill="#fff" />
    <path d="M-10 -52L-17 -38L-14 -26M10 -52L17 -38L14 -26" />
    <ellipse cx="0" cy="-68" rx="9" ry="11" fill="#e6c9a2" />
    <text textAnchor="middle" fontSize="6.4" fontWeight="800" fill={INK} stroke="none" fontFamily="var(--f-anek)"><tspan x="0" y="-44">NOT</tspan><tspan x="0" y="-36.500">POLICE</tspan></text>
    {crown && <path d="M-9 -80l-1 -11 6 5 4 -8 4 8 6 -5 -1 11z" fill={SUN} />}
  </g>
);
const Desk = ({ x, y, w = 90 }: { x: number; y: number; w?: number }) => (
  <path d={`M${x} ${y - 32}h${w}v7h${-w}zM${x + 7} ${y - 25}V${y}M${x + w - 7} ${y - 25}V${y}`} fill="#c99a5b" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
);
const Note = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={INK} strokeWidth="1.8"><rect x="-15" y="-8" width="30" height="16" fill="#c9d8a8" /><text textAnchor="middle" y="4" fontSize="9" fontWeight="800" fill={INK} stroke="none" fontFamily="var(--f-anek)">₹500</text></g>
);
const Heads = ({ y, n = 9, from = 14, gap = 36 }: { y: number; n?: number; from?: number; gap?: number }) => (
  <g fill={INK}>{Array.from({ length: n }, (_, i) => <path key={i} d={`M${from + i * gap - 13} ${y + 22}q0 -13 9 -15a9.500 10 0 1 1 8 0q9 2 9 15z`} transform={`translate(0 ${(i % 3) * 3})`} />)}</g>
);
const Speed = ({ x, y }: { x: number; y: number }) => <path d={`M${x} ${y}h-34M${x - 6} ${y + 14}h-46M${x} ${y + 28}h-30`} stroke={INK} strokeWidth="2.6" strokeLinecap="round" />;

/** four frames for each idea, in story order */
export const FRAMES: Record<string, [ReactNode, ReactNode, ReactNode, ReactNode]> = {
  "not-police": [
    <g key="1"><Ground /><Man x={62} y={172} s={1.3} curly shirt="#fff" text={NP} pose="point" />
      <Man x={138} y={172} shirt={BLUE} /><Man x={172} y={172} shirt={SUN} bun /><Man x={206} y={172} shirt={GREY} cap={RED} /><Man x={240} y={172} shirt={GREEN} face="smile" /><Man x={274} y={172} shirt={RED} bun />
      <Bubble x={92} y={16} w={136} tail={[82, 82]}>Line mein lag jaiye.</Bubble></g>,
    <g key="2"><Ground /><Car x={14} y={170} c={RED} /><Car x={306} y={170} c={GREEN} flip /><Car x={196} y={112} c={SUN} /><Car x={92} y={106} c={GREY} flip />
      <Man x={158} y={176} s={1.35} curly shirt="#fff" text={NP} pose="stop" face="open" /><path d="M190 56l12 -9M194 66l15 -2M186 48l5 -13" stroke={RED} strokeWidth="3.4" strokeLinecap="round" /></g>,
    <g key="3"><Ground /><Man x={42} y={172} s={1.25} curly shirt="#fff" text={NP} pose="point" flip />
      <Man x={118} y={172} pose="up" face="smile" shirt={SUN} cap={RED} /><Man x={158} y={172} pose="up" face="smile" shirt={GREEN} /><Man x={202} y={172} s={1.12} shirt="#f4e3b2" cap={RED} garland face="flat" /><Man x={246} y={172} pose="up" face="smile" shirt={RED} bun /><Man x={286} y={172} pose="up" face="open" shirt={BLUE} />
      <path d="M236 42H96M112 28L94 42L112 56" stroke={RED} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" /><text x="246" y="48" fontSize="17" fontWeight="700" fontFamily="var(--f-hand)" fill={INK}>1 step</text></g>,
    <g key="4"><Ground /><Dummy x={76} y={172} s={1.45} crown />
      <Man x={136} y={172} pose="stop" shirt={BLUE} flip /><Man x={168} y={172} pose="stop" shirt={SUN} flip bun /><Man x={200} y={172} pose="stop" shirt={GREEN} flip />
      <Man x={272} y={172} s={1.15} curly pose="shrug" face="sad" shirt={GREY} /><Bubble x={200} y={14} w={104} tail={[266, 82]}>Yaar, seriously?</Bubble></g>,
  ],
  "bus-stop": [
    <g key="1"><Ground /><Sun x={262} y={42} r={19} /><path d="M150 168L118 200M178 168L226 200" stroke={INK} strokeWidth="2" /><Man x={76} y={172} s={1.1} bun face="sad" shirt={RED} pose="hold" /><path d="M94 172L90 122" stroke={INK} strokeWidth="3" strokeLinecap="round" /><Man x={122} y={172} face="flat" shirt={GREY} pose="hips" />
      <Man x={218} y={172} s={1.1} curly shirt={SUN} pose="point" flip /><Bubble x={26} y={14} w={94} tail={[76, 84]}>Das saal se.</Bubble></g>,
    <g key="2"><Ground /><Shed x={28} y={172} s={1.12} label="BUS STOP" /><Man x={164} y={172} s={1.15} curly pose="stop" shirt={SUN} face="smile" /><path d="M186 82h14v8h-14z" fill={GREY} stroke={INK} strokeWidth="2.4" />
      <Sign x={214} y={48} w={94} h={76} posts={46} size={13} lines={["BUS", "jab aayegi,", "tab aayegi"]} fill={SUN} /></g>,
    <g key="3"><Ground /><Shed x={12} y={172} s={1.05} /><Man x={34} y={166} pose="sit" face="sad" curly shirt={SUN} s={0.9} /><Man x={66} y={166} pose="sit" face="sad" shirt={GREY} bun s={0.9} />
      <Bus x={186} y={172} s={0.92} /><Speed x={176} y={122} /><text x="196" y="66" fontSize="24" fontWeight="700" fontFamily="var(--f-hand)" fill={INK}>zoooom</text></g>,
    <g key="4"><Ground /><Shed x={8} y={172} s={1.02} /><Bus x={300} y={172} s={1.18} flip />
      <Man x={36} y={172} s={0.95} curly pose="up" face="open" shirt={SUN} /><Man x={74} y={172} s={0.9} bun pose="up" face="smile" shirt={RED} /><Man x={106} y={172} s={0.9} pose="up" face="smile" shirt={GREY} /><Bubble x={150} y={16} w={104} tail={[168, 96]}>Ye kab bana?</Bubble></g>,
  ],
  jamtara: [
    <g key="1"><Sign x={34} y={10} w={252} h={38} size={13} lines={["JAMTARA'S FIRST", "HONEST CALL CENTRE"]} fill={SUN} /><Ground /><Man x={92} y={172} s={1.25} curly headset shirt="#fff" face="smile" pose="hold" /><Desk x={52} y={174} w={86} /><Man x={258} y={172} s={0.95} headset shirt={BLUE} pose="hold" /><Desk x={228} y={174} w={62} />
      <Bubble x={122} y={58} w={148} h={24} tail={[108, 98]}>Jamtara se bol raha hoon.</Bubble></g>,
    <g key="2"><path d="M160 6V194" stroke={INK} strokeWidth="2.4" strokeDasharray="7 7" /><Man x={74} y={182} s={1.5} pose="phone" face="angry" shirt={RED} /><Man x={252} y={182} s={1.3} curly headset face="sad" shirt="#fff" pose="shrug" /><Bubble x={12} y={14} w={128} h={34} tail={[82, 74]} dark>#@%&!! ₹%#!</Bubble></g>,
    <g key="3"><Sign x={56} y={14} w={208} h={78} size={31} lines={["63 calls", "0 winners"]} /><Ground /><Desk x={98} y={174} w={128} /><Man x={162} y={174} s={1.05} curly headset face="sad" shirt="#fff" pose="hold" /><Desk x={98} y={174} w={128} /><Note x={122} y={134} r={-5} /><Note x={126} y={127} r={6} /><Note x={206} y={134} r={3} /></g>,
    <g key="4"><Ground /><Man x={104} y={176} s={1.55} bun pose="phone" face="smile" shirt="#e9a3b4" /><path d="M94 74h22" stroke={INK} strokeWidth="2" /><Bubble x={146} y={22} w={154} h={34} tail={[132, 72]}>Beta, khana khaya?</Bubble><Man x={266} y={176} s={0.95} curly headset face="open" shirt="#fff" /></g>,
  ],
  "chief-guest": [
    <g key="1"><Ground /><path d="M206 172V60H306V172" fill="#f3d9a4" stroke={INK} strokeWidth="2.4" /><Sign x={200} y={44} w={112} h={24} lines={["NEW MOBILE SHOP"]} size={11} fill={RED} color="#fff" /><path d="M206 128q25 9 50 0t50 0" stroke={RED} strokeWidth="6" fill="none" />
      <Man x={88} y={172} s={1.3} curly shades garland shirt="#fff" pose="hips" /><Man x={172} y={172} shirt={BLUE} face="open" pose="hold" /><Bubble x={128} y={18} w={60} tail={[168, 90]}>Aap…?</Bubble><Bubble x={12} y={14} w={66} tail={[78, 72]}>Rajeev.</Bubble></g>,
    <g key="2"><Ground /><path d="M10 116q60 16 124 4M182 120q60 12 128 -4" stroke={RED} strokeWidth="9" fill="none" /><Man x={158} y={178} s={1.45} curly shades garland shirt="#fff" pose="hold" face="smile" /><path d="M140 112l34 14M140 126l34 -14" stroke={INK} strokeWidth="4" strokeLinecap="round" /><circle cx="135" cy="109" r="6" fill="none" stroke={INK} strokeWidth="3" /><circle cx="135" cy="129" r="6" fill="none" stroke={INK} strokeWidth="3" />
      <Man x={48} y={172} pose="clap" shirt={SUN} face="smile" /><Man x={266} y={172} pose="clap" shirt={GREEN} face="smile" bun /></g>,
    <g key="3"><path d="M30 126H290V172H30Z" fill="#c99a5b" stroke={INK} strokeWidth="2.4" /><Man x={160} y={126} s={1.15} curly shades garland shirt="#fff" pose="point" face="open" /><path d="M136 126V74M136 74l8 -5" stroke={INK} strokeWidth="3" strokeLinecap="round" /><circle cx="146" cy="67" r="5" fill={INK} /><Bubble x={196} y={16} w={104} h={30} tail={[176, 56]}>Discipline!</Bubble><Heads y={168} /></g>,
    <g key="4"><Ground /><path d="M122 172V92Q122 80 134 80H188Q200 80 200 92V172M114 132H208V148H114Z" fill={RED} stroke={INK} strokeWidth="2.6" /><path d="M134 80h54v14h-54z" fill="#fff" stroke={INK} strokeWidth="2" /><Man x={154} y={176} s={1.12} pose="sit" face="smile" garland shirt={GREY} cap={BLUE} /><Man x={60} y={172} s={1.15} curly pose="clap" face="smile" shirt="#fff" /><Man x={258} y={172} pose="clap" face="smile" shirt={SUN} bun /><Man x={292} y={172} pose="clap" face="smile" shirt={GREEN} /></g>,
  ],
  dhoni: [
    <g key="1"><Ground /><path d="M176 172V112H300V172" fill="#c99a5b" stroke={INK} strokeWidth="2.4" /><path d="M170 66L182 48H296L308 66Z" fill={RED} stroke={INK} strokeWidth="2.4" /><path d="M178 66V112M300 66V112" stroke={INK} strokeWidth="3" /><Man x={246} y={150} s={1.02} shirt={SUN} face="smile" pose="hips" /><path d="M176 112H300V122H176Z" fill="#8f6431" stroke={INK} strokeWidth="2" /><path d="M192 111v-13h14v13zM206 107h5v-6h-5" fill="#fff" stroke={INK} strokeWidth="2" />
      <Man x={88} y={172} s={1.25} curly pose="write" shirt={BLUE} /><rect x="92" y="116" width="19" height="15" fill="#fff" stroke={INK} strokeWidth="2" /><Bubble x={76} y={12} w={150} tail={[232, 82]}>Mere saath khelta tha.</Bubble></g>,
    <g key="2"><rect x="14" y="10" width="292" height="150" fill="#c99a5b" stroke={INK} strokeWidth="3" />{["PAKKA", "SHAYAD", "JHOOTH"].map((t, i) => <Sign key={t} x={26 + i * 94} y={18} w={80} h={22} lines={[t]} size={12} fill={[GREEN, SUN, RED][i]} color={i === 1 ? INK : "#fff"} />)}
      <path d="M62 70L150 90L252 66L236 126L148 134L160 92" stroke={RED} strokeWidth="2.6" fill="none" />{[[46, 56], [134, 74], [236, 52], [220, 110], [132, 118], [262, 92]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width="32" height="30" fill="#fff" stroke={INK} strokeWidth="2" /><circle cx={x + 16} cy={y + 12} r="5" fill={INK} /><path d={`M${x + 7} ${y + 27}q9 -13 18 0z`} fill={INK} /></g>)}<Man x={56} y={196} s={0.95} curly pose="stop" shirt={BLUE} /></g>,
    <g key="3"><Ground /><Man x={72} y={172} s={1.3} face="sad" shirt={GREY} cap={INK} pose="stand" />{[172, 208, 244, 280].map((x, i) => <Man key={x} x={x} y={172} pose="point" flip face="open" shirt={[SUN, RED, GREEN, BLUE][i]} bun={i === 1} />)}<text x="196" y="52" fontSize="25" fontWeight="700" fontFamily="var(--f-hand)" fill={INK}>ha ha ha</text></g>,
    <g key="4"><rect x="70" y="14" width="150" height="112" fill="#fff" stroke={INK} strokeWidth="3" transform="rotate(-4 145 70)" /><g transform="rotate(-4 145 70)"><rect x="80" y="24" width="130" height="80" fill="#e4d6b4" /><Man x={122} y={102} s={0.86} shirt="#fff" face="smile" /><Man x={170} y={102} s={0.86} shirt="#fff" face="smile" /><path d="M190 100l9 -34 6 2 -9 34z" fill="#c99a5b" stroke={INK} strokeWidth="1.800" /></g>
      <path d="M56 200q-8 -46 22 -70l16 10q-18 16 -6 60zM246 200q12 -46 -20 -76l-15 10q18 22 8 66z" fill="#c98d5e" stroke={INK} strokeWidth="2.6" /><text x="236" y="58" fontSize="34" fontWeight="700" fontFamily="var(--f-hand)" fill={RED}>!!!</text></g>,
  ],
  "sarkari-office": [
    <g key="1"><Ground /><path d="M10 74L90 26L170 74V172M10 74V172" fill="none" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" /><path d="M10 74L90 26L170 74Z" fill={GREEN} stroke={INK} strokeWidth="2.6" /><Man x={90} y={172} s={1.08} curly shirt="#fff" face="open" pose="point" /><Desk x={44} y={174} w={92} />
      <Sign x={200} y={40} w={106} h={76} posts={56} size={24} lines={["कल आइए", "आज ही"]} strike={0} fill={SUN} /><Bubble x={122} y={8} w={128} h={24} tail={[104, 92]}>Token number one!</Bubble></g>,
    <g key="2"><Ground /><path d="M46 172V84Q46 74 56 74H106Q116 74 116 84V172M38 128H124V144H38Z" fill={BLUE} stroke={INK} strokeWidth="2.6" /><Man x={76} y={176} s={1.12} pose="sit" face="smile" shirt={SUN} bun /><path d="M104 132h11v-11h-11zM115 129h4v-5h-4" fill="#fff" stroke={INK} strokeWidth="2" /><Man x={214} y={172} s={1.3} curly shirt="#fff" pose="hold" face="flat" /><rect x="200" y="108" width="32" height="22" fill="#cba66b" stroke={INK} strokeWidth="2.2" /><Bubble x={232} y={18} w={74} tail={[222, 72]}>Ji, sir.</Bubble></g>,
    <g key="3"><Ground /><circle cx="84" cy="80" r="50" fill={RED} stroke={INK} strokeWidth="3" /><text x="84" y="102" textAnchor="middle" fontSize="62" fontWeight="800" fill="#fff" fontFamily="var(--f-anek)">17</text><path d="M20 172q14 -20 34 -10q16 -14 36 0q22 -12 34 10z" fill={INK} />
      {[182, 218, 254, 290].map((x, i) => <Man key={x} x={x} y={172} s={i ? 0.95 : 1.15} curly={!i} pose="shrug" face="sad" shirt={["#fff", SUN, GREEN, GREY][i]} />)}</g>,
    <g key="4"><path d="M0 0H320V112H0Z" fill="#f6b56a" /><circle cx="258" cy="112" r="36" fill={RED} /><path d="M0 112H320V200H0Z" fill="#fffdf8" /><Ground y={174} /><Sign x={92} y={16} w={136} h={70} size={46} lines={["22/25"]} />{[52, 104, 160, 216, 268].map((x, i) => <Man key={x} x={x} y={174} pose="up" face="smile" shirt={[SUN, BLUE, "#fff", GREEN, RED][i]} curly={i === 2} bun={i % 3 === 1} />)}</g>,
  ],
};

/** a thumbnail sketch for each idea, 320 by 180 */
export const THUMBS: Record<string, ReactNode> = {
  "not-police": (
    <g><path d="M0 0H320V180H0Z" fill="#63b4e4" /><path d="M0 128H320V180H0Z" fill="#6d6876" />
      {[196, 226, 256, 286, 316].map((x, i) => <Man key={x} x={x} y={166 - i * 5} s={0.98 - i * 0.07} pose="stop" flip shirt={[SUN, RED, GREEN, "#fff", BLUE][i]} bun={i === 1} />)}
      <Man x={98} y={258} s={2.9} curly shirt="#fff" text={NP} pose="hips" /><path d="M116 66l18 5M132 66l7 6l-8 6l-8 -7z" stroke={INK} strokeWidth="3" fill={SUN} />
      <Me x={12} y={46} to="M52 30C66 24 74 30 76 40M66 34L76 42L82 31" /></g>
  ),
  "bus-stop": (
    <g><path d="M0 0H320V180H0Z" fill="#9ed8ee" /><path d="M0 134H320V180H0Z" fill="#c9a062" /><Shed x={12} y={152} s={1.22} /><Bus x={330} y={164} s={1.5} flip /><Man x={76} y={158} s={1.2} curly shirt={SUN} pose="up" face="open" /><Big x={176} y={34} size={26}>REAL BUS</Big><path d="M232 42l6 18M230 52l9 9l6 -12" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" /></g>
  ),
  jamtara: (
    <g><path d="M0 0H320V180H0Z" fill="#1d2c5b" /><circle cx="236" cy="96" r="110" fill="#2f4a8f" /><rect x="184" y="14" width="96" height="156" rx="12" fill="#0f0d14" stroke="#fff" strokeWidth="3" /><text x="232" y="52" textAnchor="middle" fontSize="13" fill="#fff" fontFamily="var(--f-anek)">Incoming call</text><text x="232" y="80" textAnchor="middle" fontSize="19" fontWeight="800" fill={SUN} fontFamily="var(--f-anek)">JAMTARA</text><circle cx="210" cy="136" r="13" fill={RED} /><circle cx="254" cy="136" r="13" fill="#38b35f" />
      <Man x={80} y={244} s={2.7} curly headset shirt="#fff" pose="shrug" face="smile" /><Note x={150} y={40} r={-18} /><Note x={26} y={52} r={14} /><Note x={160} y={104} r={10} /><Note x={298} y={48} r={22} /></g>
  ),
  "chief-guest": (
    <g><path d="M0 0H320V180H0Z" fill="#a3202c" />{[0, 46, 92, 138, 184, 230, 276].map((x) => <path key={x} d={`M${x} 0q14 90 0 180h20q12 -90 0 -180z`} fill="#8a1723" />)}<path d="M74 180V46Q74 26 94 26H200Q220 26 220 46V180Z" fill={SUN} stroke={INK} strokeWidth="3" /><path d="M92 26h110v26H92z" fill="#fff" stroke={INK} strokeWidth="2.6" /><Man x={147} y={256} s={2.6} curly shades garland shirt="#fff" pose="hips" /><Big x={312} y={150} size={20} anchor="end">NOBODY</Big><Big x={312} y={172} size={20} anchor="end">INVITED ME</Big></g>
  ),
  dhoni: (
    <g><path d="M0 0H320V180H0Z" fill="#b98a4e" /><path d="M150 32L262 52L176 98L286 130L160 158" stroke={RED} strokeWidth="4" fill="none" />{[[136, 16], [246, 34], [160, 80], [268, 112], [140, 138]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width="44" height="38" fill="#fff" stroke={INK} strokeWidth="2.4" /><circle cx={x + 22} cy={y + 14} r="7" fill={INK} /><path d={`M${x + 8} ${y + 35}q14 -19 28 0z`} fill={INK} /></g>)}<Man x={62} y={246} s={2.6} curly shirt={BLUE} pose="point" /><Sign x={196} y={70} w={92} h={26} lines={["JHOOTH?"]} size={17} fill={RED} color="#fff" /></g>
  ),
  "sarkari-office": (
    <g><path d="M0 0H320V92H0Z" fill="#ece2cb" /><path d="M0 92H320V180H0Z" fill="#5f8f7e" /><Sign x={186} y={14} w={122} h={64} size={30} lines={["कल आइए"]} strike={0} fill="#fff" /><Man x={96} y={226} s={2.4} curly shirt="#fff" pose="stop" face="smile" /><path d="M0 146H320V180H0Z" fill="#8f6431" stroke={INK} strokeWidth="3" /><Sign x={196} y={122} w={112} h={34} lines={["OFFICER"]} size={20} fill={INK} color="#fff" /><Me x={10} y={40} to="M48 28C62 24 70 30 72 42M62 35L72 44L79 33" /></g>
  ),
};
