"use client";

import * as React from "react";
import { BitFigure } from "@/components/art/bit-figure";
import type { FamilyArtKey } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Product gallery.
 *
 * Renders schematic views rather than photography — the prototype ships no
 * licensed product images. Swap the panel contents for `next/image` once
 * Bitco supplies macro photography; the tab structure can stay.
 */
export function ProductGallery({
  art,
  seed,
  name,
}: {
  art: FamilyArtKey;
  seed: number;
  name: string;
}) {
  const views = React.useMemo(
    () => [
      { key: "face", label: "Cutting face", seed },
      { key: "gauge", label: "Gauge detail", seed: seed + 3 },
      { key: "profile", label: "Body profile", seed: seed + 7 },
    ],
    [seed],
  );
  const [active, setActive] = React.useState(0);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-square overflow-hidden rounded-md border border-navy/12 bg-navy">
        <div aria-hidden className="absolute inset-0 texture-steel" />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(600px_320px_at_30%_0%,rgba(41,108,142,0.45),transparent_66%)]"
        />
        <div className="absolute inset-0 p-10 md:p-14">
          <BitFigure
            kind={art}
            seed={views[active].seed}
            tone="dark"
            title={`${name} — ${views[active].label} schematic`}
          />
        </div>
        <p className="absolute bottom-3 left-4 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-cyan/70">
          Schematic · {views[active].label}
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Product views"
        className="grid grid-cols-3 gap-2"
      >
        {views.map((view, i) => (
          <button
            key={view.key}
            role="tab"
            type="button"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={cn(
              "relative aspect-4/3 overflow-hidden rounded-sm border-2 bg-navy p-3 transition-colors",
              active === i
                ? "border-orange"
                : "border-navy/12 hover:border-navy/35",
            )}
          >
            <BitFigure kind={art} seed={view.seed} tone="dark" />
            <span className="sr-only">{view.label}</span>
          </button>
        ))}
      </div>

      <p className="text-[0.75rem] leading-relaxed text-navy/65">
        Technical illustration, not product photography. Actual tooling
        appearance varies by manufacturer, size and condition.
      </p>
    </div>
  );
}
