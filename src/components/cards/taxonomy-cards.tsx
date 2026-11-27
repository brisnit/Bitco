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
import { ProductPlate } from "@/components/art/product-plate";
import { Badge } from "@/components/ui/badge";
import { TrackedLink } from "@/components/ui/tracked-link";
import { applicationBySlug } from "@/lib/data/applications";
import { familyPhoto } from "@/lib/media";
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
  index,
}: {
  family: ProductFamily;
  className?: string;
  /** Catalog position, shown as a technical index (01, 02 …). */
  index?: number;
}) {
  const photo = familyPhoto[family.slug];
  return (
    <article
      className={cn(
        "group relative flex flex-col border border-navy/12 bg-white",
        "transition-[border-color,box-shadow] duration-300 hover:border-navy/30 hover:shadow-raised",
        className,
      )}
    >
      <ProductPlate
        photo={photo}
        art={family.art}
        seed={family.name.length}
        className="aspect-4/3"
        inset={photo ? "px-10 pb-9 pt-12" : "p-12"}
      >
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-cyan/85">
            {family.shortName}
          </span>
          {index !== undefined ? (
            <span aria-hidden className="figure-num text-2xl text-white/50">
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : null}
        </div>
      </ProductPlate>
      <span
        aria-hidden
        className="h-0.5 w-full origin-left scale-x-[0.18] bg-orange transition-transform duration-500 ease-[var(--ease-industrial)] group-hover:scale-x-100"
      />

      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="flex flex-col gap-2.5">
          <h3 className="text-[1.625rem] leading-none [font-stretch:82%]">
            {family.name}
          </h3>
          <p className="text-sm leading-relaxed text-navy/75">{family.summary}</p>
        </div>

        <dl className="flex flex-col text-[0.8125rem]">
          <div className="grid grid-cols-[7.5rem_1fr] gap-3 border-t border-navy/10 py-2.5">
            <dt className="eyebrow pt-0.5 text-[0.625rem] text-navy/72">Applications</dt>
            <dd className="text-navy/80">
              {family.typicalApplications
                .slice(0, 4)
                .map((a) => applicationBySlug.get(a)?.shortName ?? a)
                .join(" · ")}
            </dd>
          </div>
          <div className="grid grid-cols-[7.5rem_1fr] gap-3 border-y border-navy/10 py-2.5">
            <dt className="eyebrow pt-0.5 text-[0.625rem] text-navy/72">Key specs</dt>
            <dd className="text-navy/80">
              {family.keySpecFields.slice(0, 4).join(" · ")}
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
          <Link
            href={`/products/${family.slug}`}
            className="inline-flex h-11 items-center gap-1.5 rounded-sm bg-navy px-4 font-display text-[0.8125rem] font-bold text-warm-white transition-colors hover:bg-ink"
          >
            Explore
            <span className="sr-only"> {family.name}</span>
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
          <Link
            href={`/find-your-bit?topic=${encodeURIComponent(family.name)}`}
            className="inline-flex h-11 items-center gap-1.5 rounded-sm border border-navy/25 px-4 font-display text-[0.8125rem] font-bold text-navy transition-colors hover:border-orange hover:text-orange-700"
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
        "group relative flex min-h-60 flex-col justify-between overflow-hidden",
        "border border-white/10 bg-charcoal/80 p-6 text-warm-white transition-colors duration-300",
        "before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:origin-left before:scale-x-0 before:bg-orange before:transition-transform before:duration-500 hover:before:scale-x-100",
        "hover:border-white/25 hover:bg-[#222b38]",
        className,
      )}
    >
      <div aria-hidden className="absolute inset-0 texture-steel opacity-70" />
      <div
        aria-hidden
        className="absolute -bottom-10 -right-10 h-44 w-44 opacity-[0.12] transition-[opacity,transform] duration-500 group-hover:-translate-x-2 group-hover:opacity-25"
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
        <h3 className="text-2xl leading-none text-white [font-stretch:84%]">{application.name}</h3>
        <p className="max-w-md text-sm leading-relaxed text-warm-white/72">
          {application.summary}
        </p>
      </div>

      <span className="relative mt-6 inline-flex items-center gap-2 font-display text-[0.8125rem] font-bold text-amber">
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
        "flex flex-col gap-4 border-t-2 border-navy bg-white p-6 transition-colors hover:border-orange",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-amber">
          {serviceIcons[service.icon] ?? <Wrench aria-hidden className="h-5 w-5" />}
        </span>
        {showPendingFlag && service.pendingConfirmation ? (
          <Badge tone="caution">Pending confirmation</Badge>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-xl leading-tight [font-stretch:86%]">{service.name}</h3>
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
        "group relative flex flex-col gap-3 border-t border-navy/20 bg-transparent py-6 pr-4",
        "before:absolute before:left-0 before:top-[-1px] before:h-0.5 before:w-10 before:bg-orange before:transition-[width] before:duration-500 hover:before:w-full",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <Badge tone="neutral">{article.category}</Badge>
        <span className="flex items-center gap-1.5 text-[0.8125rem] text-navy/72">
          <Clock aria-hidden className="h-3.5 w-3.5" />
          {article.readMinutes} min
        </span>
      </div>

      <h3 className="text-xl leading-tight [font-stretch:86%]">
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
