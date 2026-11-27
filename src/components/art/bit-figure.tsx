import * as React from "react";
import type { FamilyArtKey } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Technical figures for each tool family.
 *
 * These are original schematic drawings rather than photography. They keep
 * the prototype free of licensed imagery and read as engineering linework,
 * which suits the brand better than generic stock photos. Replace with real
 * macro product photography once Bitco supplies it — the component API
 * (kind + seed) can stay the same.
 */

export interface BitFigureProps {
  kind: FamilyArtKey;
  seed?: number;
  className?: string;
  /** Renders for a dark plate (default) or a light card. */
  tone?: "dark" | "light";
  title?: string;
}

const SIZE = 240;
const C = SIZE / 2;

/** Trig results can differ in the last bit between Node and the browser,
 *  which shows up as a hydration mismatch. Round every computed coordinate. */
const q = (n: number) => Math.round(n * 1000) / 1000;

function ring(i: number, count: number, radius: number, offset = 0) {
  const angle = (i / count) * Math.PI * 2 + offset;
  return {
    x: q(C + Math.cos(angle) * radius),
    y: q(C + Math.sin(angle) * radius),
  };
}

function Tricone({ seed = 0 }: { seed?: number }) {
  const rot = (seed % 6) * 8;
  return (
    <g transform={`rotate(${rot} ${C} ${C})`}>
      <circle cx={C} cy={C} r={98} className="body" />
      <circle cx={C} cy={C} r={88} className="hair" />
      {[0, 1, 2].map((i) => {
        const p = ring(i, 3, 46, -Math.PI / 2);
        return (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={40} className="cone" />
            <circle cx={p.x} cy={p.y} r={27} className="hair" />
            <circle cx={p.x} cy={p.y} r={14} className="hair" />
            {Array.from({ length: 14 }).map((_, t) => {
              const a = (t / 14) * Math.PI * 2;
              const x1 = q(p.x + Math.cos(a) * 33);
              const y1 = q(p.y + Math.sin(a) * 33);
              const x2 = q(p.x + Math.cos(a) * 40);
              const y2 = q(p.y + Math.sin(a) * 40);
              return (
                <line
                  key={t}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  className={t % 4 === 0 ? "tooth-accent" : "tooth"}
                />
              );
            })}
          </g>
        );
      })}
      <circle cx={C} cy={C} r={11} className="hub" />
    </g>
  );
}

function Pdc({ seed = 0 }: { seed?: number }) {
  const blades = 5 + (seed % 2);
  return (
    <g>
      <circle cx={C} cy={C} r={98} className="body" />
      <circle cx={C} cy={C} r={86} className="hair" />
      {Array.from({ length: blades }).map((_, b) => {
        const start = (b / blades) * Math.PI * 2;
        const pts: string[] = [];
        for (let t = 0; t <= 10; t += 1) {
          const r = 12 + (t / 10) * 74;
          const a = start + (t / 10) * 0.95;
          pts.push(`${q(C + Math.cos(a) * r)},${q(C + Math.sin(a) * r)}`);
        }
        return (
          <g key={b}>
            <polyline points={pts.join(" ")} className="blade" />
            {Array.from({ length: 6 }).map((_, k) => {
              const t = 2 + k * 1.5;
              const r = 12 + (t / 10) * 74;
              const a = start + (t / 10) * 0.95;
              return (
                <circle
                  key={k}
                  cx={q(C + Math.cos(a) * r)}
                  cy={q(C + Math.sin(a) * r)}
                  r={6.5}
                  className={k === 5 ? "cutter-accent" : "cutter"}
                />
              );
            })}
          </g>
        );
      })}
      <circle cx={C} cy={C} r={12} className="hub" />
    </g>
  );
}

function Drag({ seed = 0 }: { seed?: number }) {
  const rot = (seed % 4) * 12;
  return (
    <g transform={`rotate(${rot} ${C} ${C})`}>
      <circle cx={C} cy={C} r={98} className="body" />
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2;
        const x = q(Math.cos(a));
        const y = q(Math.sin(a));
        return (
          <g key={i}>
            <path
              d={`M ${C} ${C} L ${q(C + x * 92)} ${q(C + y * 92)} L ${q(C + x * 92 - y * 26)} ${q(C + y * 92 + x * 26)} L ${q(C - y * 12)} ${q(C + x * 12)} Z`}
              className="plate"
            />
            {Array.from({ length: 5 }).map((_, k) => {
              const r = 26 + k * 15;
              return (
                <rect
                  key={k}
                  x={q(C + x * r - 5)}
                  y={q(C + y * r - 5)}
                  width={10}
                  height={10}
                  transform={`rotate(${q((a * 180) / Math.PI + 45)} ${q(C + x * r)} ${q(C + y * r)})`}
                  className={k === 4 ? "cutter-accent" : "cutter"}
                />
              );
            })}
          </g>
        );
      })}
      <circle cx={C} cy={C} r={13} className="hub" />
    </g>
  );
}

function Hammer({ seed = 0 }: { seed?: number }) {
  const rot = (seed % 5) * 7;
  return (
    <g transform={`rotate(${rot} ${C} ${C})`}>
      <circle cx={C} cy={C} r={98} className="body" />
      <circle cx={C} cy={C} r={84} className="hair" />
      {Array.from({ length: 10 }).map((_, i) => {
        const p = ring(i, 10, 72);
        return <circle key={`g${i}`} cx={p.x} cy={p.y} r={9} className="cutter" />;
      })}
      {Array.from({ length: 6 }).map((_, i) => {
        const p = ring(i, 6, 44, 0.3);
        return (
          <circle key={`m${i}`} cx={p.x} cy={p.y} r={11} className="cutter" />
        );
      })}
      {Array.from({ length: 3 }).map((_, i) => {
        const p = ring(i, 3, 19, 1.1);
        return (
          <circle
            key={`c${i}`}
            cx={p.x}
            cy={p.y}
            r={10}
            className="cutter-accent"
          />
        );
      })}
      {[0, 1].map((i) => {
        const p = ring(i, 2, 58, 1.9);
        return (
          <circle key={`f${i}`} cx={p.x} cy={p.y} r={7} className="port" />
        );
      })}
    </g>
  );
}

function ReverseCirculation({ seed = 0 }: { seed?: number }) {
  const rot = (seed % 4) * 10;
  return (
    <g transform={`rotate(${rot} ${C} ${C})`}>
      <circle cx={C} cy={C} r={98} className="body" />
      <circle cx={C} cy={C} r={84} className="hair" />
      <circle cx={C} cy={C} r={30} className="port-major" />
      <circle cx={C} cy={C} r={20} className="hair" />
      {Array.from({ length: 12 }).map((_, i) => {
        const p = ring(i, 12, 70);
        return (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={8.5}
            className={i % 3 === 0 ? "cutter-accent" : "cutter"}
          />
        );
      })}
      {Array.from({ length: 4 }).map((_, i) => {
        const p = ring(i, 4, 48, 0.8);
        return <circle key={`s${i}`} cx={p.x} cy={p.y} r={10} className="cutter" />;
      })}
      {Array.from({ length: 2 }).map((_, i) => {
        const a = (i / 2) * Math.PI * 2 + 0.4;
        return (
          <line
            key={`a${i}`}
            x1={q(C + Math.cos(a) * 30)}
            y1={q(C + Math.sin(a) * 30)}
            x2={q(C + Math.cos(a) * 84)}
            y2={q(C + Math.sin(a) * 84)}
            className="tooth-accent"
          />
        );
      })}
    </g>
  );
}

function HoleOpener({ seed = 0 }: { seed?: number }) {
  const rot = (seed % 3) * 14;
  return (
    <g transform={`rotate(${rot} ${C} ${C})`}>
      <circle cx={C} cy={C} r={104} className="body" />
      <circle cx={C} cy={C} r={44} className="pilot" />
      <circle cx={C} cy={C} r={30} className="hair" />
      {[0, 1, 2].map((i) => {
        const p = ring(i, 3, 72, -Math.PI / 2);
        return (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={28} className="cone" />
            <circle cx={p.x} cy={p.y} r={16} className="hair" />
            {Array.from({ length: 10 }).map((_, t) => {
              const a = (t / 10) * Math.PI * 2;
              return (
                <line
                  key={t}
                  x1={q(p.x + Math.cos(a) * 22)}
                  y1={q(p.y + Math.sin(a) * 22)}
                  x2={q(p.x + Math.cos(a) * 28)}
                  y2={q(p.y + Math.sin(a) * 28)}
                  className="tooth"
                />
              );
            })}
          </g>
        );
      })}
      <line x1={C} y1={C - 104} x2={C} y2={C - 44} className="dimension" />
      <line x1={C - 6} y1={C - 44} x2={C + 6} y2={C - 44} className="dimension" />
      <line x1={C - 6} y1={C - 104} x2={C + 6} y2={C - 104} className="dimension" />
    </g>
  );
}

function Stabilizer({ seed = 0 }: { seed?: number }) {
  const blades = 3 + (seed % 2);
  return (
    <g>
      <rect x={C - 34} y={16} width={68} height={208} rx={4} className="body" />
      <line x1={C - 34} y1={62} x2={C + 34} y2={62} className="hair" />
      <line x1={C - 34} y1={178} x2={C + 34} y2={178} className="hair" />
      {Array.from({ length: blades }).map((_, i) => {
        const offset = (i - (blades - 1) / 2) * 26;
        return (
          <path
            key={i}
            d={`M ${C + offset - 10} 70 C ${C + offset + 22} 100, ${C + offset - 22} 140, ${C + offset + 10} 172 L ${C + offset + 22} 172 C ${C + offset - 10} 140, ${C + offset + 34} 100, ${C + offset + 2} 70 Z`}
            className="plate"
          />
        );
      })}
      {[0, 1, 2, 3].map((i) => (
        <line
          key={`t${i}`}
          x1={C - 34}
          y1={24 + i * 8}
          x2={C + 34}
          y2={24 + i * 8}
          className="tooth"
        />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <line
          key={`b${i}`}
          x1={C - 34}
          y1={192 + i * 8}
          x2={C + 34}
          y2={192 + i * 8}
          className="tooth"
        />
      ))}
      <line x1={C - 52} y1={70} x2={C - 52} y2={172} className="dimension" />
    </g>
  );
}

function Reamer({ seed = 0 }: { seed?: number }) {
  const rows = 4 + (seed % 2);
  return (
    <g>
      <path
        d={`M ${C - 16} 24 L ${C + 16} 24 L ${C + 16} 60 L ${C + 78} 96 L ${C + 78} 168 L ${C + 16} 200 L ${C + 16} 220 L ${C - 16} 220 L ${C - 16} 200 L ${C - 78} 168 L ${C - 78} 96 L ${C - 16} 60 Z`}
        className="body"
      />
      {Array.from({ length: rows }).map((_, i) => {
        const y = 104 + i * (56 / rows);
        return (
          <g key={i}>
            <line x1={C - 76} y1={y} x2={C + 76} y2={y} className="hair" />
            {[-58, -30, 0, 30, 58].map((dx, k) => (
              <circle
                key={k}
                cx={C + dx}
                cy={y}
                r={6}
                className={k === 0 ? "cutter-accent" : "cutter"}
              />
            ))}
          </g>
        );
      })}
      <line x1={C - 78} y1={232} x2={C + 78} y2={232} className="dimension" />
      <path
        d={`M ${C - 4} 236 L ${C + 4} 232 L ${C - 4} 228`}
        className="dimension"
      />
    </g>
  );
}

function CustomTool({ seed = 0 }: { seed?: number }) {
  const notch = 18 + (seed % 3) * 6;
  return (
    <g>
      <rect x={C - 56} y={40} width={112} height={160} rx={3} className="body" />
      <rect x={C - 34} y={62} width={68} height={116} rx={2} className="hair" />
      <path
        d={`M ${C - 56} ${120 - notch} L ${C - 84} ${120 - notch} M ${C - 56} ${120 + notch} L ${C - 84} ${120 + notch}`}
        className="dimension"
      />
      <line
        x1={C - 78}
        y1={120 - notch}
        x2={C - 78}
        y2={120 + notch}
        className="dimension"
      />
      <line x1={C - 56} y1={30} x2={C + 56} y2={30} className="dimension" />
      <line x1={C - 56} y1={24} x2={C - 56} y2={36} className="dimension" />
      <line x1={C + 56} y1={24} x2={C + 56} y2={36} className="dimension" />
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1={C - 56}
          y1={46 + i * 7}
          x2={C + 56}
          y2={46 + i * 7}
          className="tooth"
        />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <line
          key={`b${i}`}
          x1={C - 56}
          y1={172 + i * 7}
          x2={C + 56}
          y2={172 + i * 7}
          className="tooth"
        />
      ))}
      <circle cx={C} cy={120} r={14} className="cutter-accent" />
    </g>
  );
}

function Accessory({ seed = 0 }: { seed?: number }) {
  const flats = seed % 2 === 0;
  return (
    <g>
      <path
        d={`M ${C - 30} 20 L ${C + 30} 20 L ${C + 30} 78 L ${C + 46} 92 L ${C + 46} 148 L ${C + 30} 162 L ${C + 30} 220 L ${C - 30} 220 L ${C - 30} 162 L ${C - 46} 148 L ${C - 46} 92 L ${C - 30} 78 Z`}
        className="body"
      />
      {Array.from({ length: 7 }).map((_, i) => (
        <line
          key={`p${i}`}
          x1={C - 30}
          y1={26 + i * 7}
          x2={C + 30}
          y2={26 + i * 7}
          className="tooth"
        />
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <line
          key={`x${i}`}
          x1={C - 30}
          y1={168 + i * 7}
          x2={C + 30}
          y2={168 + i * 7}
          className="tooth"
        />
      ))}
      {flats
        ? [0, 1, 2].map((i) => (
            <line
              key={`f${i}`}
              x1={C - 46}
              y1={104 + i * 16}
              x2={C + 46}
              y2={104 + i * 16}
              className="hair"
            />
          ))
        : null}
      <circle cx={C} cy={120} r={16} className="port-major" />
      <line x1={C - 62} y1={92} x2={C - 62} y2={148} className="dimension" />
    </g>
  );
}

const RENDERERS: Record<
  FamilyArtKey,
  (props: { seed?: number }) => React.ReactElement
> = {
  tricone: Tricone,
  pdc: Pdc,
  drag: Drag,
  hammer: Hammer,
  rc: ReverseCirculation,
  "hole-opener": HoleOpener,
  stabilizer: Stabilizer,
  reamer: Reamer,
  custom: CustomTool,
  accessory: Accessory,
};

const FIGURE_TITLES: Record<FamilyArtKey, string> = {
  tricone: "Schematic drawing of a three-cone roller bit face",
  pdc: "Schematic drawing of a fixed cutter PDC bit face",
  drag: "Schematic drawing of a four-blade drag bit face",
  hammer: "Schematic drawing of a down-the-hole hammer bit face",
  rc: "Schematic drawing of a reverse circulation face-sampling bit",
  "hole-opener": "Schematic drawing of a hole opener showing pilot and finished diameter",
  stabilizer: "Schematic drawing of a spiral blade stabilizer",
  reamer: "Schematic drawing of a backreamer body",
  custom: "Schematic drawing of a custom tool with dimension callouts",
  accessory: "Schematic drawing of a threaded crossover sub",
};

export function BitFigure({
  kind,
  seed = 0,
  className,
  tone = "dark",
  title,
}: BitFigureProps) {
  const Renderer = RENDERERS[kind] ?? Tricone;
  const dark = tone === "dark";

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="img"
      aria-label={title ?? FIGURE_TITLES[kind]}
      className={cn("h-full w-full", className)}
      style={
        {
          "--fig-line": dark ? "#a9bbd6" : "#1e3263",
          "--fig-accent": dark ? "#ff8a3d" : "#ff6100",
          "--fig-fill": dark ? "#3b5b8f" : "#d3d2cc",
        } as React.CSSProperties
      }
    >
      <style>{`
        .body { fill: color-mix(in oklab, var(--fig-fill) 22%, transparent); stroke: var(--fig-line); stroke-width: 2; }
        .cone { fill: color-mix(in oklab, var(--fig-fill) 34%, transparent); stroke: var(--fig-line); stroke-width: 1.75; }
        .plate { fill: color-mix(in oklab, var(--fig-fill) 30%, transparent); stroke: var(--fig-line); stroke-width: 1.5; }
        .blade { fill: none; stroke: var(--fig-line); stroke-width: 6; stroke-linecap: round; opacity: 0.45; }
        .hair { fill: none; stroke: var(--fig-line); stroke-width: 1; opacity: 0.5; }
        .tooth { stroke: var(--fig-line); stroke-width: 1.5; opacity: 0.7; }
        .tooth-accent { stroke: var(--fig-accent); stroke-width: 2; }
        .cutter { fill: none; stroke: var(--fig-line); stroke-width: 1.5; opacity: 0.85; }
        .cutter-accent { fill: color-mix(in oklab, var(--fig-accent) 28%, transparent); stroke: var(--fig-accent); stroke-width: 1.75; }
        .hub { fill: color-mix(in oklab, var(--fig-accent) 22%, transparent); stroke: var(--fig-accent); stroke-width: 2; }
        .port { fill: none; stroke: var(--fig-accent); stroke-width: 1.75; }
        .port-major { fill: color-mix(in oklab, var(--fig-accent) 18%, transparent); stroke: var(--fig-accent); stroke-width: 2; }
        .pilot { fill: none; stroke: var(--fig-accent); stroke-width: 2; stroke-dasharray: 7 6; }
        .dimension { fill: none; stroke: var(--fig-accent); stroke-width: 1.25; opacity: 0.9; }
      `}</style>
      <Renderer seed={seed} />
    </svg>
  );
}
