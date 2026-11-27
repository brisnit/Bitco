/**
 * Approved product photography — single source of truth.
 *
 * Every image here is a web derivative of an asset approved for the BITCO
 * v7.7.3 trade show backdrop, built by `tools/build_web_brand_assets.py`.
 * Geometry is untouched (trim + resample only).
 *
 * RULES
 * - A photo is only mapped to the family it actually depicts. Families with no
 *   approved photo (drag, hammer, RC, stabilizers, reamers, custom) keep their
 *   technical schematics.
 * - Product-level photos are FAMILY-REPRESENTATIVE: they show the right kind
 *   of tool, not the exact size, blade count or connection of that record.
 *   Pages say so in a caption.
 * - Products whose design differs visibly from the photo (e.g. fixed-blade
 *   hole opener vs. the roller-cone opener photographed) get no photo.
 */
import type { FamilySlug } from "@/lib/types";

export interface ProductPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
}

const photo = (
  slug: string,
  width: number,
  height: number,
  alt: string,
): ProductPhoto => ({ src: `/products/${slug}.webp`, width, height, alt });

export const photos = {
  pdc: photo("pdc-bit", 925, 1415, "PDC drill bit with fixed blades and polycrystalline diamond cutters, threaded pin connection"),
  holeOpener: photo("hole-opener", 660, 1498, "Roller cone hole opener with three cutter assemblies around a pilot body"),
  tci: photo("tci-tricone", 1105, 1600, "Tungsten carbide insert (TCI) tricone bit showing carbide buttons on three cones"),
  millTooth: photo("milltooth-tricone", 1152, 1600, "Mill tooth tricone bit showing milled steel teeth on three cones"),
  bitBreaker: photo("bit-breaker", 1241, 778, "Hinged bit breaker with latch and safety chain"),
  liftingBail: photo("lifting-bail", 1600, 555, "Lifting bail with threaded pin connection"),
} as const;

/** Hero image for a family card / family page. Undefined → use schematic. */
export const familyPhoto: Partial<Record<FamilySlug, ProductPhoto>> = {
  "tricone-bits": photos.tci,
  "pdc-bits": photos.pdc,
  "hole-openers": photos.holeOpener,
  "drilling-accessories": photos.liftingBail,
};

/** Product slug → representative photos (first is primary). */
export const productPhotos: Record<string, ProductPhoto[]> = {
  "mill-tooth-tricone-soft-formation": [photos.millTooth],
  "mill-tooth-tricone-medium-formation": [photos.millTooth],
  "tci-tricone-hard-abrasive": [photos.tci],
  "tci-tricone-air-package": [photos.tci],
  "large-diameter-tricone": [photos.millTooth, photos.tci],
  "matrix-body-pdc-five-blade": [photos.pdc],
  "steel-body-pdc-six-blade": [photos.pdc],
  "compact-pdc-small-diameter": [photos.pdc],
  "roller-cone-hole-opener": [photos.holeOpener],
  "bit-breaker-and-handling": [photos.bitBreaker, photos.liftingBail],
};

export const REPRESENTATIVE_CAPTION =
  "Representative product photography. Size, cutting structure, blade count and connection vary by product — confirm the exact configuration with a Bitco specialist.";
