"use client";

import Image from "next/image";
import * as React from "react";
import { BitFigure } from "@/components/art/bit-figure";
import { ProductPlate } from "@/components/art/product-plate";
import { REPRESENTATIVE_CAPTION, type ProductPhoto } from "@/lib/media";
import type { FamilyArtKey } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Product gallery.
 *
 * Approved BITCO product photography leads where it exists for the family
 * (see `lib/media.ts`), followed by technical schematic views. Photography
 * is family-representative and captioned as such.
 */
type View =
  | { key: string; label: string; kind: "photo"; photo: ProductPhoto }
  | { key: string; label: string; kind: "schematic"; seed: number };

export function ProductGallery({
  art,
  seed,
  name,
  photos = [],
}: {
  art: FamilyArtKey;
  seed: number;
  name: string;
  photos?: ProductPhoto[];
}) {
  const views = React.useMemo<View[]>(
    () => [
      ...photos.map((photo, i) => ({
        key: `photo-${i}`,
        label: photos.length > 1 ? `Photograph ${i + 1}` : "Photograph",
        kind: "photo" as const,
        photo,
      })),
      { key: "face", label: "Cutting face", kind: "schematic", seed },
      { key: "gauge", label: "Gauge detail", kind: "schematic", seed: seed + 3 },
      { key: "profile", label: "Body profile", kind: "schematic", seed: seed + 7 },
    ],
    [photos, seed],
  );
  const [active, setActive] = React.useState(0);
  const view = views[active];
  const hasPhoto = photos.length > 0;

  return (
    <div className="flex flex-col gap-3">
      <ProductPlate
        art={art}
        seed={view.kind === "schematic" ? view.seed : seed}
        photo={view.kind === "photo" ? view.photo : undefined}
        title={`${name} — ${view.label} schematic`}
        sizes="(min-width: 1024px) 45vw, 100vw"
        preload
        className="aspect-square border border-navy/12"
        inset={view.kind === "photo" ? "px-12 pb-12 pt-14 md:px-16" : "p-12 md:p-16"}
      >
        <p className="absolute bottom-3 left-4 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-cyan/80">
          {view.kind === "photo"
            ? `Representative ${view.label.toLowerCase()}`
            : `Schematic · ${view.label}`}
        </p>
      </ProductPlate>

      <div
        role="tablist"
        aria-label="Product views"
        className={cn(
          "grid gap-2",
          views.length > 4 ? "grid-cols-5" : views.length === 4 ? "grid-cols-4" : "grid-cols-3",
        )}
      >
        {views.map((v, i) => (
          <button
            key={v.key}
            role="tab"
            type="button"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={cn(
              "relative aspect-4/3 overflow-hidden border-2 plate-product p-2.5 transition-colors",
              active === i ? "border-orange" : "border-transparent hover:border-navy/35",
            )}
          >
            {v.kind === "photo" ? (
              <span className="relative block h-full w-full">
                <Image
                  src={v.photo.src}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-contain"
                />
              </span>
            ) : (
              <BitFigure kind={art} seed={v.seed} tone="dark" />
            )}
            <span className="sr-only">{v.label}</span>
          </button>
        ))}
      </div>

      <p className="text-[0.75rem] leading-relaxed text-navy/72">
        {hasPhoto ? `${REPRESENTATIVE_CAPTION} ` : null}
        Schematic views are technical illustration, not product photography.
        Actual tooling appearance varies by manufacturer, size and condition.
      </p>
    </div>
  );
}
