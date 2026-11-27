import Image from "next/image";
import * as React from "react";
import { BitFigure } from "@/components/art/bit-figure";
import type { ProductPhoto } from "@/lib/media";
import type { FamilyArtKey } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Product display plate — dark steel, warm floor glow, cool key light.
 * Shows approved photography when it exists; otherwise the technical
 * schematic for the family, on the same plate so the catalog stays coherent.
 */
export function ProductPlate({
  photo,
  art,
  seed = 0,
  title,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  preload = false,
  className,
  inset = "p-8",
  children,
}: {
  photo?: ProductPhoto;
  art: FamilyArtKey;
  seed?: number;
  title?: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
  /** Padding around the product inside the plate. */
  inset?: string;
  children?: React.ReactNode;
}) {
  const wide = photo ? photo.width / photo.height > 1.3 : false;
  return (
    <div className={cn("relative overflow-hidden plate-product", className)}>
      <div aria-hidden className="absolute inset-0 texture-steel opacity-60" />
      {/* Floor line + contact shadow */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[26%] bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_40%)] border-t border-white/[0.06]"
      />
      <div
        aria-hidden
        className="absolute bottom-[9%] left-1/2 h-[7%] w-[62%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-xl"
      />

      <div className={cn("absolute inset-0", inset)}>
        {photo ? (
          <div className="relative h-full w-full">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={sizes}
              preload={preload}
              className={cn(
                "object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-[var(--ease-industrial)]",
                wide ? "object-center" : "object-bottom",
                "group-hover:scale-[1.035]",
              )}
            />
          </div>
        ) : (
          <div className="h-full w-full opacity-90">
            <BitFigure kind={art} seed={seed} tone="dark" title={title} />
          </div>
        )}
      </div>
      {children}
    </div>
  );
}
