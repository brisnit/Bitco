import * as React from "react";
import { cn } from "@/lib/utils";

type Surface = "warm" | "cream" | "navy" | "ink" | "white" | "steel" | "atmos";

const surfaceClasses: Record<Surface, string> = {
  warm: "bg-warm-white text-navy",
  cream: "bg-cream text-navy",
  white: "bg-white text-navy",
  navy: "bg-navy text-warm-white on-dark",
  ink: "bg-ink text-warm-white on-dark",
  steel: "bg-charcoal text-warm-white on-dark",
  atmos: "surface-atmos text-warm-white on-dark",
};

/** Material layers for dark surfaces — brushed grain plus directional light. */
const surfaceDecor: Partial<Record<Surface, string>> = {
  navy: "bg-[radial-gradient(1000px_520px_at_0%_0%,rgba(59,91,143,0.45),transparent_60%),radial-gradient(900px_500px_at_100%_100%,rgba(16,23,34,0.6),transparent_60%)]",
  ink: "bg-[radial-gradient(900px_480px_at_100%_0%,rgba(149,107,77,0.14),transparent_60%),radial-gradient(900px_480px_at_0%_100%,rgba(36,64,122,0.22),transparent_60%)]",
  steel: "bg-[radial-gradient(1000px_500px_at_15%_0%,rgba(59,91,143,0.22),transparent_60%)]",
};

export function Section({
  surface = "warm",
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement> & { surface?: Surface }) {
  const decor = surfaceDecor[surface];
  return (
    <section
      className={cn(
        "relative isolate py-18 md:py-28",
        surfaceClasses[surface],
        className,
      )}
      {...props}
    >
      {decor ? (
        <>
          <div aria-hidden className="absolute inset-0 -z-10 texture-steel" />
          <div aria-hidden className={cn("absolute inset-0 -z-10", decor)} />
        </>
      ) : null}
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
        "eyebrow flex items-center gap-3",
        onDark ? "text-cyan" : "text-navy/72",
        className,
      )}
      {...props}
    >
      <span aria-hidden className="reveal-rule inline-block h-0.5 w-7 bg-orange" />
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
      data-reveal
      className={cn(
        "flex flex-col gap-6",
        align === "center" && "items-center text-center",
        actions && "md:flex-row md:items-end md:justify-between md:gap-10",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-5",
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
              "max-w-2xl text-lg leading-relaxed",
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
