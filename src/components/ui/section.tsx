import * as React from "react";
import { cn } from "@/lib/utils";

type Surface = "warm" | "cream" | "navy" | "ink" | "white";

const surfaceClasses: Record<Surface, string> = {
  warm: "bg-warm-white text-navy",
  cream: "bg-cream text-navy",
  white: "bg-white text-navy",
  navy: "bg-navy text-warm-white on-dark",
  ink: "bg-ink text-warm-white on-dark",
};

export function Section({
  surface = "warm",
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement> & { surface?: Surface }) {
  return (
    <section
      className={cn(
        "py-16 md:py-24",
        surfaceClasses[surface],
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}

export function Container({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("container-shell", className)} {...props}>
      {children}
    </div>
  );
}

export function Eyebrow({
  className,
  children,
  onDark = false,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement> & { onDark?: boolean }) {
  return (
    <p
      className={cn(
        "eyebrow flex items-center gap-2.5",
        onDark ? "text-cyan" : "text-orange-700",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "inline-block h-px w-6",
          onDark ? "bg-cyan/60" : "bg-orange/60",
        )}
      />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  onDark = false,
  align = "left",
  className,
  actions,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  onDark?: boolean;
  align?: "left" | "center";
  className?: string;
  actions?: React.ReactNode;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        actions && "md:flex-row md:items-end md:justify-between md:gap-10",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-4",
          align === "center" ? "max-w-3xl items-center" : "max-w-3xl",
        )}
      >
        {eyebrow ? <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow> : null}
        <Tag className={cn("display-2", onDark ? "text-warm-white" : "text-navy")}>
          {title}
        </Tag>
        {lede ? (
          <p
            className={cn(
              "text-lg leading-relaxed",
              onDark ? "text-warm-white/75" : "text-navy/75",
            )}
          >
            {lede}
          </p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 gap-3">{actions}</div> : null}
    </div>
  );
}

/** Thin rule with a short orange leader — used between major blocks. */
export function RuledDivider({
  onDark = false,
  className,
}: {
  onDark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center", className)} aria-hidden>
      <span className="h-0.5 w-10 bg-orange" />
      <span
        className={cn("h-px flex-1", onDark ? "bg-white/12" : "bg-navy/12")}
      />
    </div>
  );
}
