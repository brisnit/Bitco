"use client";

import { useRouter } from "next/navigation";
import * as React from "react";
import { ModeSelector } from "@/components/ai/modes";
import { track } from "@/lib/analytics";

const MODE_TO_PARAM: Record<string, string> = {
  "find-a-bit": "find-a-bit",
  "replace-a-tool": "replace-a-tool",
  diagnose: "diagnose",
  "custom-solution": "custom-solution",
  upload: "upload",
};

/** Routes a chosen conversation mode into the full Bitco AI experience. */
export function HomeModePicker({ onDark = false }: { onDark?: boolean }) {
  const router = useRouter();
  return (
    <ModeSelector
      columns={3}
      onDark={onDark}
      onSelect={(mode, starter) => {
        track("ai_conversation_started", { location: "home-modes", mode });
        const params = new URLSearchParams({ mode: MODE_TO_PARAM[mode] ?? mode });
        if (starter) params.set("q", starter);
        router.push(`/find-your-bit?${params.toString()}`);
      }}
    />
  );
}
