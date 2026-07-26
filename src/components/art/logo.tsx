import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Brand mark supplied by Bitco (tricone over a banner wordmark).
 * Two versions ship: navy for light surfaces, white for dark surfaces.
 */
export function BitcoMark({
  variant = "dark",
  className,
  size = 44,
}: {
  /** `dark` = navy artwork for light backgrounds. */
  variant?: "dark" | "light";
  className?: string;
  size?: number;
}) {
  return (
    <Image
      src={
        variant === "dark"
          ? "/brand/bitco-mark-dark.png"
          : "/brand/bitco-mark-light.png"
      }
      alt=""
      width={size}
      height={Math.round((size * 212) / 202)}
      className={cn("h-auto w-auto select-none", className)}
      priority
    />
  );
}

export function LogoLockup({
  variant = "dark",
  className,
  showTagline = true,
  size = 42,
}: {
  variant?: "dark" | "light";
  className?: string;
  showTagline?: boolean;
  size?: number;
}) {
  const light = variant === "light";
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3", className)}
      aria-label={`${site.legalName} — home`}
    >
      <BitcoMark variant={variant} size={size} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.375rem] font-extrabold tracking-[-0.03em]",
            light ? "text-warm-white" : "text-navy",
          )}
        >
          BITCO
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-1 font-display text-[0.5625rem] font-bold uppercase tracking-[0.19em]",
              light ? "text-cyan" : "text-orange-700",
            )}
          >
            Downhole Drilling
          </span>
        ) : null}
      </span>
    </Link>
  );
}
