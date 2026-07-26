import { ChevronRight } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { GridBackdrop } from "@/components/art/backdrop";
import { Container } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export interface Crumb {
  name: string;
  path: string;
}

/** Interior page masthead: breadcrumb, eyebrow, title, lede, actions. */
export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs = [],
  actions,
  aside,
  className,
}: {
  eyebrow?: string;
  title: string;
  lede?: React.ReactNode;
  crumbs?: Crumb[];
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "on-dark relative overflow-hidden bg-navy text-warm-white",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(160deg,#032641_0%,#0a1c2b_58%,#0b0d10_100%)]"
      />
      <GridBackdrop className="opacity-45" />
      <div aria-hidden className="absolute inset-0 texture-steel" />

      <Container className="relative py-12 md:py-16">
        {crumbs.length ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem] text-warm-white/62">
              {crumbs.map((crumb, i) => (
                <li key={crumb.path} className="flex items-center gap-1.5">
                  {i > 0 ? (
                    <ChevronRight aria-hidden className="h-3.5 w-3.5 opacity-50" />
                  ) : null}
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="text-warm-white/88">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={crumb.path}
                      className="underline-offset-4 hover:text-warm-white hover:underline"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div
          className={cn(
            "flex flex-col gap-8",
            aside && "lg:flex-row lg:items-end lg:justify-between",
          )}
        >
          <div className="max-w-3xl">
            {eyebrow ? (
              <p className="eyebrow flex items-center gap-2.5 text-cyan">
                <span aria-hidden className="inline-block h-px w-8 bg-cyan/60" />
                {eyebrow}
              </p>
            ) : null}
            <h1 className="display-2 mt-4 text-warm-white">{title}</h1>
            {lede ? (
              <div className="mt-4 text-lg leading-relaxed text-warm-white/75">
                {lede}
              </div>
            ) : null}
            {actions ? (
              <div className="mt-7 flex flex-wrap gap-3">{actions}</div>
            ) : null}
          </div>
          {aside ? <div className="shrink-0">{aside}</div> : null}
        </div>
      </Container>
    </section>
  );
}
