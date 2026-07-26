"use client";

import Link from "next/link";
import * as React from "react";
import { track, type AnalyticsEvent, type AnalyticsPayload } from "@/lib/analytics";

/**
 * A router link that emits an analytics event on activation. Keeps the
 * surrounding card a server component — only the link itself ships JS.
 */
export function TrackedLink({
  event,
  payload,
  onClick,
  ...props
}: React.ComponentProps<typeof Link> & {
  event: AnalyticsEvent;
  payload?: AnalyticsPayload;
}) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        track(event, payload);
        onClick?.(e);
      }}
    />
  );
}
