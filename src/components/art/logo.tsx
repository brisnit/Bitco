import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Approved BITCO logo (v7.7.3 trade show master), built from the original
 * outlined vector paths by `tools/build_web_brand_assets.py`. Proportions,
 * spacing and the orange rule are exactly those of the approved lockup.
 *
 * - `lockup`   BITCO / DRILLING TOOLS / orange rule — primary.
 * - `wordmark` BITCO only — compact contexts where the lockup's second line
 *              would fall below a legible size (mobile header).
 *
 * `variant="light"` is white artwork for dark surfaces; `"dark"` is navy
 * artwork for light surfaces.
 */
const LOCKUP_RATIO = 3648 / 1702.45;
const WORDMARK_RATIO = 3648 / 816;

export function BitcoLogo({
  variant = "light",
  form = "lockup",
  height = 48,
  className,
  preload = false,
}: {
  variant?: "dark" | "light";
  form?: "lockup" | "wordmark";
  height?: number;
  className?: string;
  preload?: boolean;
}) {
  const ratio = form === "lockup" ? LOCKUP_RATIO : WORDMARK_RATIO;
  const file = form === "lockup" ? "bitco-logo" : "bitco-wordmark";
  return (
    <Image
      src={`/brand/${file}-${variant}.svg`}
      alt=""
      width={Math.round(height * ratio)}
      height={height}
      unoptimized
      preload={preload}
      className={cn("block select-none", className)}
      style={{ height, width: "auto" }}
    />
  );
}

/** Home link carrying the logo — used in header, mobile nav and footer. */
export function LogoLockup({
  variant = "dark",
  className,
  size = 48,
  compact = false,
}: {
  variant?: "dark" | "light";
  className?: string;
  size?: number;
  /** Swap to the wordmark below the `sm` breakpoint. */
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center", className)}
      aria-label={`${site.legalName} — home`}
    >
      {compact ? (
        <>
          <BitcoLogo
            variant={variant}
            form="wordmark"
            height={Math.round(size * 0.46)}
            className="sm:hidden"
            preload
          />
          <BitcoLogo
            variant={variant}
            height={size}
            className="hidden sm:block"
            preload
          />
        </>
      ) : (
        <BitcoLogo variant={variant} height={size} preload />
      )}
    </Link>
  );
}
