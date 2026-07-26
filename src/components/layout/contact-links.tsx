"use client";

import { Mail, Phone } from "lucide-react";
import * as React from "react";
import { track } from "@/lib/analytics";
import { mailtoHref, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function PhoneLink({
  className,
  location,
  showIcon = true,
  children,
}: {
  className?: string;
  location: string;
  showIcon?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={`tel:${site.phoneRaw}`}
      onClick={() => track("phone_clicked", { location })}
      className={cn("inline-flex items-center gap-2", className)}
    >
      {showIcon ? <Phone aria-hidden className="h-4 w-4" /> : null}
      <span className="sr-only">Call Bitco at </span>
      {children ?? site.phone}
    </a>
  );
}

/**
 * Email CTA.
 *
 * The destination address is never rendered — the link carries an action
 * label instead, so the visible text and the href never contradict each other.
 * Change the destination in one place: `site.inboxEmail`.
 */
export function EmailLink({
  className,
  location,
  showIcon = true,
  subject,
  children,
}: {
  className?: string;
  location: string;
  showIcon?: boolean;
  subject?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={mailtoHref(subject)}
      onClick={() => track("email_clicked", { location })}
      className={cn("inline-flex items-center gap-2", className)}
    >
      {showIcon ? <Mail aria-hidden className="h-4 w-4" /> : null}
      {children ?? "Email a specialist"}
    </a>
  );
}
