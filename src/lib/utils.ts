import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Deterministic id generator — avoids hydration mismatch from Math.random(). */
let idCounter = 0;
export function nextId(prefix = "id"): string {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Formats a phone number for tel: links. */
export function telHref(phone: string): string {
  return `tel:+1${phone.replace(/\D/g, "")}`;
}

export function titleCase(value: string): string {
  return value.replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Parses inch-style diameters out of free text.
 * Handles 12 1/4", 12-1/4 in, 12.25", 17½, 8 3/4 inch, 24"
 */
export function parseDiameterInches(text: string): number | null {
  const normalized = text
    .replace(/½/g, " 1/2")
    .replace(/¼/g, " 1/4")
    .replace(/¾/g, " 3/4")
    .replace(/⅛/g, " 1/8")
    .replace(/⅜/g, " 3/8")
    .replace(/⅝/g, " 5/8")
    .replace(/⅞/g, " 7/8")
    .replace(/[-–]/g, " ");

  const mixed = normalized.match(
    /(\d{1,2})\s+(\d{1,2})\s*\/\s*(\d{1,2})\s*(?:"|''|in\b|inch|inches)?/i,
  );
  if (mixed) {
    const whole = Number(mixed[1]);
    const num = Number(mixed[2]);
    const den = Number(mixed[3]);
    if (den > 0) return whole + num / den;
  }

  const decimal = normalized.match(
    /(\d{1,2}(?:\.\d{1,3})?)\s*(?:"|''|in\b|inch|inches)/i,
  );
  if (decimal) return Number(decimal[1]);

  const bare = normalized.match(/\b(\d{1,2}(?:\.\d{1,3})?)\s*(?:hole|bore)\b/i);
  if (bare) return Number(bare[1]);

  return null;
}

/** Renders a decimal diameter back into shop-floor notation (12.25 -> 12-1/4"). */
export function formatInches(value: number): string {
  const whole = Math.floor(value);
  const frac = value - whole;
  const eighths = Math.round(frac * 16);
  if (eighths === 0) return `${whole}"`;
  if (eighths === 16) return `${whole + 1}"`;
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const d = gcd(eighths, 16);
  return `${whole}-${eighths / d}/${16 / d}"`;
}
