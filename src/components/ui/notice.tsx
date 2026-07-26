import { FileWarning, Info, ShieldAlert } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";

type NoticeKind = "info" | "verification" | "demo";

const kindConfig: Record<
  NoticeKind,
  { icon: React.ReactNode; label: string; light: string; dark: string }
> = {
  info: {
    icon: <Info aria-hidden className="h-4 w-4" />,
    label: "Note",
    light: "border-info/30 bg-info/[0.06] text-navy/80",
    dark: "border-cyan/30 bg-cyan/[0.08] text-warm-white/80",
  },
  verification: {
    icon: <ShieldAlert aria-hidden className="h-4 w-4" />,
    label: "Requires confirmation",
    light: "border-warning/40 bg-warning/[0.09] text-navy/85",
    dark: "border-amber/35 bg-amber/[0.1] text-warm-white/88",
  },
  demo: {
    icon: <FileWarning aria-hidden className="h-4 w-4" />,
    label: "Demonstration data",
    light: "border-navy/18 bg-navy/[0.04] text-navy/78",
    dark: "border-white/18 bg-white/[0.05] text-warm-white/78",
  },
};

/**
 * Used wherever the prototype shows content that Bitco has not verified, or
 * where the AI output must not be read as a confirmed specification.
 */
export function Notice({
  kind = "info",
  onDark = false,
  title,
  children,
  className,
}: {
  kind?: NoticeKind;
  onDark?: boolean;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const config = kindConfig[kind];
  return (
    <div
      className={cn(
        "flex gap-3 rounded-sm border px-4 py-3 text-sm leading-relaxed",
        onDark ? config.dark : config.light,
        className,
      )}
    >
      <span className="mt-0.5 shrink-0" aria-hidden>
        {config.icon}
      </span>
      <div>
        <span className="sr-only">{title ?? config.label}: </span>
        {title ? (
          <span className="mr-1.5 font-display text-[0.6875rem] font-bold uppercase tracking-[0.09em]">
            {title}
          </span>
        ) : null}
        {children}
      </div>
    </div>
  );
}
