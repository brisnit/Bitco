"use client";

import { Phone, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import { track } from "@/lib/analytics";
import { site } from "@/lib/site";

/**
 * Persistent field-user actions on small screens: call a person, or open
 * Bitco AI. Hidden on the AI page itself, where the composer occupies the
 * same space.
 */
export function MobileActionBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/find-your-bit")) return null;

  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy/97 backdrop-blur-md lg:hidden on-dark">
      <div className="grid grid-cols-2 gap-2 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
        <a
          href={`tel:${site.phoneRaw}`}
          onClick={() => track("phone_clicked", { location: "mobile-action-bar" })}
          className="flex h-13 items-center justify-center gap-2 rounded-sm border-2 border-white/25 font-display text-sm font-bold text-warm-white"
        >
          <Phone aria-hidden className="h-5 w-5" />
          Call Bitco
        </a>
        <Link
          href="/find-your-bit"
          onClick={() =>
            track("ai_conversation_started", { location: "mobile-action-bar" })
          }
          className="flex h-13 items-center justify-center gap-2 rounded-sm bg-orange font-display text-sm font-bold text-ink"
        >
          <Sparkles aria-hidden className="h-5 w-5" />
          Ask Bitco AI
        </Link>
      </div>
    </div>
  );
}
