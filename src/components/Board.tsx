import { LADDERS, ROWS, SNAKES, STEPS } from "@/content/roadmap";

/** centre of square n on a 1000 by 1000 board, snaking up from the bottom left */
export function spot(n: number): [number, number] {
  const row = Math.floor((n - 1) / 10);
  const k = (n - 1) % 10;
  return [(row % 2 ? 9 - k : k) * 100 + 50, (9 - row) * 100 + 50];
}

function snakePath(from: number, to: number) {
  const [x1, y1] = spot(from);
  const [x2, y2] = spot(to);
  const len = Math.hypot(x2 - x1, y2 - y1);
  const nx = -(y2 - y1) / len;
  const ny = (x2 - x1) / len;
  const waves = Math.max(2, Math.round(len / 130));
  const pts = Array.from({ length: waves * 2 + 1 }, (_, i) => {
    const t = i / (waves * 2);
    const a = i === 0 || i === waves * 2 ? 0 : (i % 2 ? 1 : -1) * 21;
    return [x1 + (x2 - x1) * t + nx * a, y1 + (y2 - y1) * t + ny * a] as const;
  });
  return pts.reduce((d, [x, y], i) => {
    if (!i) return `M${x.toFixed(1)} ${y.toFixed(1)}`;
    const p = pts[i - 1];
    const a = pts[i - 2] ?? p;
    const b = pts[i + 1] ?? [x, y];
    const k = 1 / 5;
    return `${d}C${(p[0] + (x - a[0]) * k).toFixed(1)} ${(p[1] + (y - a[1]) * k).toFixed(1)} ${(x - (b[0] - p[0]) * k).toFixed(1)} ${(y - (b[1] - p[1]) * k).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }, "");
}

const SKIN = ["#2f6b3f", "#7a2a68", "#1f4f86", "#a8361f", "#3a3a3a", "#8a5a12", "#176a6a"];

export type Focus = "all" | "ladders" | "snakes";

export function Board({ token, done = [], selected, onPick, focus = "all", className = "" }: { token?: number; done?: number[]; selected?: number; onPick?: (n: number) => void; focus?: Focus; className?: string }) {
  const [tx, ty] = spot(token ?? 1);
  return (
    <div className={`relative aspect-square [container-type:inline-size] ${className}`}>
      <div className="absolute inset-0 grid grid-cols-10 grid-rows-10 overflow-hidden rounded-[6px]">
        {Array.from({ length: 100 }, (_, i) => {
          const row = 9 - Math.floor(i / 10);
          const col = i % 10;
          const n = row * 10 + (row % 2 ? 10 - col : col + 1);
          const boss = n % 10 === 0;
          const ticked = done.includes(n);
          const Tag = onPick ? "button" : "div";
          return (
            <Tag
              key={n}
              {...(onPick && { onClick: () => onPick(n), "aria-label": `${n}. ${STEPS[n - 1][0]}${ticked ? ", done" : ""}`, "aria-pressed": selected === n })}
              className={`relative flex items-start p-[.7cqw] text-[2.7cqw] leading-none font-bold text-[#1a1216] tabular-nums ${onPick ? "hover:brightness-110 focus-visible:z-10" : ""} ${selected === n ? "z-10 outline-[.7cqw] outline-solid outline-white" : ""}`}
              style={{ background: ROWS[row].c, filter: (row + col) % 2 ? "brightness(1.13)" : undefined }}
            >
              {n}
              {boss && <svg viewBox="0 0 24 24" className="absolute right-[.7cqw] bottom-[.7cqw] w-[3.4cqw]" fill="#1a1216" aria-hidden><path d="M12 2l3 7 7 .600-5.300 4.700 1.600 7.200L12 17.700 5.700 21.500l1.600-7.200L2 9.600 9 9z" /></svg>}
              {ticked && <svg viewBox="0 0 24 24" className="absolute inset-0 m-auto w-[7cqw]" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 13l6 6L20 6" stroke="#1a1216" strokeWidth="8" /><path d="M4 13l6 6L20 6" /></svg>}
            </Tag>
          );
        })}
      </div>
      <svg viewBox="0 0 1000 1000" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
        <g className="transition-opacity duration-500" opacity={focus === "snakes" ? 0.12 : 1}>
          {LADDERS.map(([a, b]) => {
            const [x1, y1] = spot(a);
            const [x2, y2] = spot(b);
            const len = Math.hypot(x2 - x1, y2 - y1);
            const deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
            const rungs = Math.max(2, Math.floor(len / 34));
            return (
              <g key={a} transform={`translate(${x1} ${y1}) rotate(${deg.toFixed(2)})`} strokeLinecap="round">
                {[["#1a1216", 15, 13], ["#fff3cf", 8, 7]].map(([c, w, r]) => (
                  <g key={String(c)} stroke={String(c)}>
                    <path d={`M0 -17H${len.toFixed(0)}M0 17H${len.toFixed(0)}`} strokeWidth={w} />
                    <path d={Array.from({ length: rungs - 1 }, (_, i) => `M${(((i + 1) * len) / rungs).toFixed(0)} -17v34`).join("")} strokeWidth={r} />
                  </g>
                ))}
              </g>
            );
          })}
        </g>
        <g className="transition-opacity duration-500" opacity={focus === "ladders" ? 0.12 : 1}>
          {SNAKES.map(([a, b], i) => {
            const d = snakePath(a, b);
            const [x, y] = spot(a);
            const [ex, ey] = spot(b);
            const away = (Math.atan2(y - ey, x - ex) * 180) / Math.PI;
            return (
              <g key={a} fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d={d} stroke="#1a1216" strokeWidth="31" />
                <path d={d} stroke={SKIN[i % SKIN.length]} strokeWidth="23" />
                <path d={d} stroke="#ffe9b0" strokeWidth="9" strokeDasharray="2 27" />
                <g transform={`translate(${x} ${y}) rotate(${away.toFixed(1)})`}>
                  <path d="M26 0h20l9 -7M46 0l9 7" stroke="#d8281c" strokeWidth="5" />
                  <ellipse cx="6" rx="27" ry="21" fill={SKIN[i % SKIN.length]} stroke="#1a1216" strokeWidth="5" />
                  <circle cx="12" cy="-9" r="6" fill="#fff" /><circle cx="12" cy="9" r="6" fill="#fff" /><circle cx="14" cy="-9" r="2.800" fill="#1a1216" /><circle cx="14" cy="9" r="2.800" fill="#1a1216" />
                </g>
              </g>
            );
          })}
        </g>
        {token !== undefined && (
          <g style={{ transform: `translate(${tx}px, ${ty}px)`, transition: "transform 160ms ease-out" }}>
            <ellipse cy="30" rx="30" ry="10" fill="#000" opacity=".35" />
            <path d="M-24 30Q-24 6 -11 -4A20 20 0 1 1 11 -4Q24 6 24 30Q0 40 -24 30Z" fill="#fff" stroke="#1a1216" strokeWidth="7" strokeLinejoin="round" />
          </g>
        )}
      </svg>
    </div>
  );
}
