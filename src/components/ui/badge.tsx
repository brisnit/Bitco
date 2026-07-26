import {
  AlertTriangle,
  CheckCircle2,
  CircleDashed,
  Info,
  Wrench,
} from "lucide-react";
import * as React from "react";
import {
  availabilityLabels,
  availabilityTone,
  matchLabelText,
} from "@/lib/data/labels";
import type { AvailabilityStatus, MatchLabel } from "@/lib/types";
import { cn } from "@/lib/utils";

type Tone = "positive" | "caution" | "neutral" | "info" | "orange" | "dark";

const toneClasses: Record<Tone, string> = {
  positive: "bg-success/12 text-[#2a6e32] border-success/40",
  caution: "bg-warning/14 text-[#6f4f08] border-warning/50",
  neutral: "bg-navy/[0.06] text-navy/78 border-navy/20",
  info: "bg-info/10 text-ocean border-info/35",
  orange: "bg-orange/12 text-orange-700 border-orange/40",
  dark: "bg-white/8 text-warm-white border-white/25",
};

/** Same semantics, inverted for navy and ink surfaces. */
const darkToneClasses: Record<Tone, string> = {
  positive: "bg-success/16 text-[#8fdd99] border-success/45",
  caution: "bg-warning/16 text-[#f5cf80] border-warning/45",
  neutral: "bg-white/8 text-warm-white/85 border-white/25",
  info: "bg-cyan/12 text-cyan border-cyan/40",
  orange: "bg-orange/16 text-amber border-orange/50",
  dark: "bg-white/8 text-warm-white border-white/25",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  icon?: React.ReactNode;
  onDark?: boolean;
}

export function Badge({
  tone = "neutral",
  icon,
  className,
  children,
  onDark = false,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2 py-1",
        "font-display text-[0.6875rem] font-bold uppercase tracking-[0.09em] leading-none",
        (onDark ? darkToneClasses : toneClasses)[tone],
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </span>
  );
}

/**
 * Availability is never communicated by color alone — each status carries a
 * distinct icon and its full text label.
 */
const availabilityIcons: Record<AvailabilityStatus, React.ReactNode> = {
  available: <CheckCircle2 aria-hidden className="h-3.5 w-3.5" />,
  limited: <AlertTriangle aria-hidden className="h-3.5 w-3.5" />,
  "specialist-confirmation": <Info aria-hidden className="h-3.5 w-3.5" />,
  "sourcing-available": <CircleDashed aria-hidden className="h-3.5 w-3.5" />,
  "custom-inquiry": <Wrench aria-hidden className="h-3.5 w-3.5" />,
};

export function AvailabilityBadge({
  status,
  className,
  onDark = false,
}: {
  status: AvailabilityStatus;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <Badge
      tone={onDark ? "dark" : availabilityTone[status]}
      icon={availabilityIcons[status]}
      className={className}
    >
      {availabilityLabels[status]}
    </Badge>
  );
}

const matchTone: Record<MatchLabel, Tone> = {
  "likely-fit": "positive",
  "potential-match": "info",
  "specialist-review": "caution",
  "inventory-confirmation": "neutral",
  "custom-solution": "orange",
};

const matchIcons: Record<MatchLabel, React.ReactNode> = {
  "likely-fit": <CheckCircle2 aria-hidden className="h-3.5 w-3.5" />,
  "potential-match": <CircleDashed aria-hidden className="h-3.5 w-3.5" />,
  "specialist-review": <AlertTriangle aria-hidden className="h-3.5 w-3.5" />,
  "inventory-confirmation": <Info aria-hidden className="h-3.5 w-3.5" />,
  "custom-solution": <Wrench aria-hidden className="h-3.5 w-3.5" />,
};

export function MatchBadge({
  label,
  className,
  onDark = false,
}: {
  label: MatchLabel;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <Badge
      tone={matchTone[label]}
      icon={matchIcons[label]}
      onDark={onDark}
      className={className}
    >
      {matchLabelText[label]}
    </Badge>
  );
}
