"use client";

import {
  Camera,
  Replace,
  Search,
  Stethoscope,
  Wrench,
} from "lucide-react";
import * as React from "react";
import { track } from "@/lib/analytics";
import type { ConversationMode } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface ModeDefinition {
  mode: ConversationMode;
  title: string;
  blurb: string;
  icon: React.ReactNode;
  starter: string;
}

export const conversationModes: ModeDefinition[] = [
  {
    mode: "find-a-bit",
    title: "Find a bit",
    blurb:
      "You know the hole and the ground. Start there and we'll narrow the family.",
    icon: <Search aria-hidden className="h-5 w-5" />,
    starter: "",
  },
  {
    mode: "replace-a-tool",
    title: "Replace an existing tool",
    blurb:
      "Match what you already run — from a part number, a stamping, or a photo.",
    icon: <Replace aria-hidden className="h-5 w-5" />,
    starter: "I need to replace a tool I'm already running.",
  },
  {
    mode: "diagnose",
    title: "Diagnose a performance problem",
    blurb:
      "Short bit life, lost teeth, slow penetration, vibration — describe what you're seeing.",
    icon: <Stethoscope aria-hidden className="h-5 w-5" />,
    starter: "",
  },
  {
    mode: "custom-solution",
    title: "Request a custom solution",
    blurb:
      "Odd diameter, legacy connection, tight clearance, or nothing standard fits.",
    icon: <Wrench aria-hidden className="h-5 w-5" />,
    starter: "I need a custom tool for an unusual application.",
  },
  {
    mode: "upload",
    title: "Upload a photo or spec sheet",
    blurb:
      "Send what you have. It gets attached to the request for a specialist to review.",
    icon: <Camera aria-hidden className="h-5 w-5" />,
    starter: "",
  },
];

export function ModeSelector({
  onSelect,
  active,
  onDark = true,
  className,
  columns = 2,
}: {
  onSelect: (mode: ConversationMode, starter: string) => void;
  active?: ConversationMode;
  onDark?: boolean;
  className?: string;
  columns?: 2 | 3;
}) {
  return (
    <ul
      className={cn(
        "grid gap-3",
        columns === 3
          ? "sm:grid-cols-2 lg:grid-cols-3"
          : "sm:grid-cols-2",
        className,
      )}
    >
      {conversationModes.map((m) => {
        const isActive = active === m.mode;
        return (
          <li key={m.mode}>
            <button
              type="button"
              onClick={() => {
                track("ai_mode_selected", { mode: m.mode });
                onSelect(m.mode, m.starter);
              }}
              aria-pressed={isActive}
              className={cn(
                "flex h-full w-full flex-col gap-2 rounded-md border-2 p-5 text-left transition-colors",
                onDark
                  ? isActive
                    ? "border-orange bg-orange/12 text-warm-white"
                    : "border-white/14 bg-white/[0.04] text-warm-white hover:border-white/35 hover:bg-white/[0.08]"
                  : isActive
                    ? "border-orange bg-orange/[0.07] text-navy"
                    : "border-navy/14 bg-white text-navy hover:border-navy/35",
              )}
            >
              <span
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-sm",
                  onDark ? "bg-white/10 text-amber" : "bg-navy text-amber",
                )}
              >
                {m.icon}
              </span>
              <span className="font-display text-base font-bold leading-tight">
                {m.title}
              </span>
              <span
                className={cn(
                  "text-[0.8125rem] leading-relaxed",
                  onDark ? "text-warm-white/68" : "text-navy/72",
                )}
              >
                {m.blurb}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
