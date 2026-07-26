"use client";

import { Mail, Phone } from "lucide-react";
import * as React from "react";
import { track } from "@/lib/analytics";
import { site } from "@/lib/site";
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

export function EmailLink({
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
      href={`mailto:${site.email}`}
      onClick={() => track("email_clicked", { location })}
      className={cn("inline-flex items-center gap-2", className)}
    >
      {showIcon ? <Mail aria-hidden className="h-4 w-4" /> : null}
      <span className="sr-only">Email Bitco at </span>
      {children ?? site.email}
    </a>
  );
}
