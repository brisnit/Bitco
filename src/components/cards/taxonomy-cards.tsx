import {
  ArrowRight,
  CircleDot,
  Clock,
  Flame,
  Package,
  Scan,
  Search,
  Settings,
  Sparkles,
  Wrench,
  ClipboardCheck,
} from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { BitFigure } from "@/components/art/bit-figure";
import { Badge } from "@/components/ui/badge";
import { TrackedLink } from "@/components/ui/tracked-link";
import { applicationBySlug } from "@/lib/data/applications";
import type {
  ApplicationProfile,
  ProductFamily,
  ResourceArticle,
  ServiceOffering,
} from "@/lib/types";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Product family                                                      */
/* ------------------------------------------------------------------ */

export function FamilyCard({
  family,
  className,
}: {
  family: ProductFamily;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-md border border-navy/12 bg-white shadow-plate",
        "transition-shadow duration-200 hover:shadow-raised",
        className,
      )}
    >
      <div className="relative aspect-16/10 overflow-hidden bg-navy">
        <div className="absolute inset-0 texture-steel" />
        <div className="absolute inset-0 bg-[radial-gradient(600px_300px_at_25%_0%,rgba(41,108,142,0.4),transparent_62%)]" />
        <div className="absolute inset-0 p-8">
          <BitFigure kind={family.art} seed={family.name.length} tone="dark" />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl">{family.name}</h3>
          <p className="text-sm leading-relaxed text-navy/75">{family.summary}</p>
        </div>

        <div className="flex flex-col gap-3 text-[0.8125rem]">
          <div>
            <p className="eyebrow mb-1.5 text-navy/65">Typical applications</p>
            <p className="text-navy/75">
              {family.typicalApplications
                .slice(0, 4)
                .map((a) => applicationBySlug.get(a)?.shortName ?? a)
                .join(" · ")}
            </p>
          </div>
          <div>
            <p className="eyebrow mb-1.5 text-navy/65">Key specifications</p>
            <p className="text-navy/75">
              {family.keySpecFields.slice(0, 4).join(" · ")}
            </p>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-navy/10 pt-4">
          <Link
            href={`/products/${family.slug}`}
            className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-navy px-3.5 font-display text-[0.8125rem] font-bold text-warm-white transition-colors hover:bg-deep"
          >
            Explore
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
          <Link
            href={`/find-your-bit?topic=${encodeURIComponent(family.name)}`}
            className="inline-flex h-10 items-center gap-1.5 rounded-sm border-2 border-navy/20 px-3.5 font-display text-[0.8125rem] font-bold text-navy transition-colors hover:border-orange hover:text-orange-700"
          >
            <Sparkles aria-hidden className="h-4 w-4" />
            Ask Bitco AI
            <span className="sr-only"> about {family.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Application                                                         */
/* ------------------------------------------------------------------ */

export function ApplicationCard({
  application,
  className,
}: {
  application: ApplicationProfile;
  className?: string;
}) {
  return (
    <Link
      href={`/applications/${application.slug}`}
      className={cn(
        "group relative flex min-h-52 flex-col justify-between overflow-hidden rounded-md",
        "border border-white/10 bg-deep p-6 text-warm-white transition-colors duration-200",
        "hover:border-orange/60 hover:bg-[#0a3454]",
        className,
      )}
    >
      <div aria-hidden className="absolute inset-0 texture-steel opacity-70" />
      <div
        aria-hidden
        className="absolute -bottom-12 -right-12 h-40 w-40 opacity-15 transition-opacity duration-300 group-hover:opacity-28"
      >
        <BitFigure
          kind={
            application.relevantFamilies[0] === "hammer-bits"
              ? "hammer"
              : application.relevantFamilies[0] === "reamers-and-backreamers"
                ? "reamer"
                : application.relevantFamilies[0] === "reverse-circulation-bits"
                  ? "rc"
                  : application.relevantFamilies[0] === "drag-bits"
                    ? "drag"
                    : "tricone"
          }
          seed={application.name.length}
          tone="dark"
        />
      </div>

      <div className="relative flex flex-col gap-2">
        <h3 className="text-xl text-warm-white">{application.name}</h3>
        <p className="max-w-md text-sm leading-relaxed text-warm-white/72">
          {application.summary}
        </p>
      </div>

      <span className="relative mt-5 inline-flex items-center gap-2 font-display text-[0.8125rem] font-bold text-amber">
        Start with the job
        <ArrowRight
          aria-hidden
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Service                                                             */
/* ------------------------------------------------------------------ */

const serviceIcons: Record<string, React.ReactNode> = {
  search: <Search aria-hidden className="h-5 w-5" />,
  scan: <Scan aria-hidden className="h-5 w-5" />,
  "clipboard-check": <ClipboardCheck aria-hidden className="h-5 w-5" />,
  wrench: <Wrench aria-hidden className="h-5 w-5" />,
  flame: <Flame aria-hidden className="h-5 w-5" />,
  settings: <Settings aria-hidden className="h-5 w-5" />,
  "circle-dot": <CircleDot aria-hidden className="h-5 w-5" />,
  package: <Package aria-hidden className="h-5 w-5" />,
};

export function ServiceCard({
  service,
  className,
  showPendingFlag = true,
}: {
  service: ServiceOffering;
  className?: string;
  showPendingFlag?: boolean;
}) {
  return (
    <article
      className={cn(
        "flex flex-col gap-4 rounded-md border border-navy/12 bg-white p-6 shadow-plate",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-navy text-amber">
          {serviceIcons[service.icon] ?? <Wrench aria-hidden className="h-5 w-5" />}
        </span>
        {showPendingFlag && service.pendingConfirmation ? (
          <Badge tone="caution">Pending confirmation</Badge>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-lg">{service.name}</h3>
        <p className="font-display text-sm font-semibold text-orange-700">
          {service.outcome}
        </p>
        <p className="text-sm leading-relaxed text-navy/75">{service.summary}</p>
      </div>

      <Link
        href={`/services#${service.slug}`}
        className="mt-auto inline-flex items-center gap-1.5 font-display text-sm font-bold text-navy hover:text-orange-700"
      >
        How it works
        <ArrowRight aria-hidden className="h-4 w-4" />
      </Link>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Resource                                                            */
/* ------------------------------------------------------------------ */

export function ResourceCard({
  article,
  className,
}: {
  article: ResourceArticle;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group flex flex-col gap-3 rounded-md border border-navy/12 bg-white p-6 shadow-plate",
        "transition-shadow duration-200 hover:shadow-raised",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <Badge tone="neutral">{article.category}</Badge>
        <span className="flex items-center gap-1.5 text-[0.8125rem] text-navy/65">
          <Clock aria-hidden className="h-3.5 w-3.5" />
          {article.readMinutes} min
        </span>
      </div>

      <h3 className="text-lg leading-snug">
        <TrackedLink
          href={`/resources/${article.slug}`}
          event="resource_opened"
          payload={{ slug: article.slug, category: article.category }}
          className="hover:text-orange-700"
        >
          {article.title}
        </TrackedLink>
      </h3>

      <p className="text-sm leading-relaxed text-navy/75">{article.summary}</p>

      <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-display text-sm font-bold text-navy/75 transition-colors group-hover:text-orange-700">
        Read
        <ArrowRight
          aria-hidden
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      </span>
    </article>
  );
}
