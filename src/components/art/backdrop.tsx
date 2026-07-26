import * as React from "react";
import { cn } from "@/lib/utils";

/** Fine engineering grid, faded at the edges. Decorative only. */
export function GridBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 grid-rule opacity-70",
        "[mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_78%)]",
        className,
      )}
    />
  );
}

/** Subtle machined texture + vignette for dark plates. */
export function SteelBackdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      <div className="absolute inset-0 texture-steel" />
      <div className="absolute inset-0 bg-[radial-gradient(1100px_520px_at_20%_-10%,rgba(41,108,142,0.35),transparent_62%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(760px_420px_at_92%_18%,rgba(255,97,0,0.13),transparent_60%)]" />
    </div>
  );
}

/**
 * Hero composition — a large schematic tricone face with dimension callouts.
 * Original linework; no licensed photography required.
 */
export function HeroComposition({ className }: { className?: string }) {
  const C = 300;
  const cones = [0, 1, 2];
  // Rounded so server and client serialize identical coordinates.
  const r = (n: number) => Math.round(n * 1000) / 1000;

  return (
    <svg
      viewBox="0 0 600 600"
      aria-hidden
      className={cn("h-full w-full", className)}
    >
      <defs>
        <radialGradient id="hero-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#296c8e" stopOpacity="0.4" />
          <stop offset="70%" stopColor="#0c4a73" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#032641" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#296c8e" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#0c4a73" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#062338" stopOpacity="0.3" />
        </linearGradient>
      </defs>

      <circle cx={C} cy={C} r={280} fill="url(#hero-glow)" />

      {/* outer gauge rings */}
      <circle
        cx={C}
        cy={C}
        r={252}
        fill="none"
        stroke="#62b9d7"
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      <circle
        cx={C}
        cy={C}
        r={236}
        fill="url(#hero-steel)"
        stroke="#62b9d7"
        strokeOpacity="0.45"
        strokeWidth="2"
      />
      {Array.from({ length: 72 }).map((_, i) => {
        const a = (i / 72) * Math.PI * 2;
        const major = i % 6 === 0;
        const r1 = major ? 240 : 246;
        return (
          <line
            key={`tick-${i}`}
            x1={r(C + Math.cos(a) * r1)}
            y1={r(C + Math.sin(a) * r1)}
            x2={r(C + Math.cos(a) * 252)}
            y2={r(C + Math.sin(a) * 252)}
            stroke={major ? "#f7a323" : "#62b9d7"}
            strokeOpacity={major ? 0.75 : 0.32}
            strokeWidth={major ? 1.75 : 1}
          />
        );
      })}

      {/* three cones */}
      {cones.map((i) => {
        const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
        const cx = r(C + Math.cos(a) * 112);
        const cy = r(C + Math.sin(a) * 112);
        return (
          <g key={`cone-${i}`}>
            <circle
              cx={cx}
              cy={cy}
              r={98}
              fill="#0c4a73"
              fillOpacity="0.3"
              stroke="#62b9d7"
              strokeOpacity="0.6"
              strokeWidth="2"
            />
            <circle
              cx={cx}
              cy={cy}
              r={70}
              fill="none"
              stroke="#62b9d7"
              strokeOpacity="0.32"
              strokeWidth="1.25"
            />
            <circle
              cx={cx}
              cy={cy}
              r={40}
              fill="none"
              stroke="#62b9d7"
              strokeOpacity="0.28"
              strokeWidth="1.25"
            />
            <circle
              cx={cx}
              cy={cy}
              r={14}
              fill="#f7a323"
              fillOpacity="0.22"
              stroke="#f7a323"
              strokeOpacity="0.8"
              strokeWidth="1.5"
            />
            {Array.from({ length: 20 }).map((_, t) => {
              const ta = (t / 20) * Math.PI * 2;
              const accent = t % 5 === 0;
              return (
                <line
                  key={`t-${i}-${t}`}
                  x1={r(cx + Math.cos(ta) * 80)}
                  y1={r(cy + Math.sin(ta) * 80)}
                  x2={r(cx + Math.cos(ta) * 98)}
                  y2={r(cy + Math.sin(ta) * 98)}
                  stroke={accent ? "#f7a323" : "#62b9d7"}
                  strokeOpacity={accent ? 0.85 : 0.5}
                  strokeWidth={accent ? 2.5 : 1.75}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        );
      })}

      <circle
        cx={C}
        cy={C}
        r={26}
        fill="#032641"
        stroke="#ff6100"
        strokeOpacity="0.9"
        strokeWidth="2.5"
      />

      {/* dimension callout */}
      <line
        x1={C - 236}
        y1={C + 296}
        x2={C + 236}
        y2={C + 296}
        stroke="#ff6100"
        strokeOpacity="0.7"
        strokeWidth="1.5"
      />
      <line
        x1={C - 236}
        y1={C + 288}
        x2={C - 236}
        y2={C + 304}
        stroke="#ff6100"
        strokeOpacity="0.7"
        strokeWidth="1.5"
      />
      <line
        x1={C + 236}
        y1={C + 288}
        x2={C + 236}
        y2={C + 304}
        stroke="#ff6100"
        strokeOpacity="0.7"
        strokeWidth="1.5"
      />
    </svg>
  );
}
