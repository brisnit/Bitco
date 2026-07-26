import { ArrowUpRight, Ruler } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { BitFigure } from "@/components/art/bit-figure";
import { AvailabilityBadge } from "@/components/ui/badge";
import { familyBySlug } from "@/lib/data/families";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const family = familyBySlug.get(product.family);

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-md border border-navy/12 bg-white",
        "shadow-plate transition-shadow duration-200 hover:shadow-raised",
        "focus-within:shadow-raised",
        className,
      )}
    >
      <div className="relative aspect-4/3 overflow-hidden bg-navy">
        <div className="absolute inset-0 texture-steel" />
        <div className="absolute inset-0 bg-[radial-gradient(520px_260px_at_30%_0%,rgba(41,108,142,0.42),transparent_65%)]" />
        <div className="absolute inset-0 p-7">
          <BitFigure kind={product.art} seed={product.artSeed} tone="dark" />
        </div>
        <span className="absolute left-3 top-3 rounded-xs bg-ink/70 px-2 py-1 font-mono text-[0.6875rem] font-medium tracking-wide text-cyan">
          {product.id}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="eyebrow text-orange-700">{family?.shortName ?? product.family}</p>

        <h3 className="text-lg leading-snug">
          <Link
            href={`/products/${product.family}/${product.slug}`}
            className="after:absolute after:inset-0 hover:text-orange-700"
          >
            {product.name}
          </Link>
        </h3>

        <p className="text-sm leading-relaxed text-navy/75">
          {product.shortDescription}
        </p>

        <dl className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-[0.8125rem] text-navy/75">
          <div className="flex items-center gap-1.5">
            <Ruler aria-hidden className="h-4 w-4 text-navy/62" />
            <dt className="sr-only">Diameter range</dt>
            <dd className="tabular font-medium">{product.diameter.label}</dd>
          </div>
        </dl>

        <div className="flex items-center justify-between gap-3 border-t border-navy/10 pt-3">
          <AvailabilityBadge status={product.availability} />
          <ArrowUpRight
            aria-hidden
            className="h-5 w-5 text-navy/30 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange"
          />
        </div>
      </div>
    </article>
  );
}
