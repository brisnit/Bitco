import { ArrowUpRight, Ruler } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { ProductPlate } from "@/components/art/product-plate";
import { AvailabilityBadge } from "@/components/ui/badge";
import { familyBySlug } from "@/lib/data/families";
import { productPhotos } from "@/lib/media";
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
  const photo = productPhotos[product.slug]?.[0];

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden border border-navy/12 bg-white",
        "transition-[border-color,box-shadow] duration-300 hover:border-navy/30 hover:shadow-raised",
        "focus-within:shadow-raised",
        className,
      )}
    >
      <ProductPlate
        photo={photo}
        art={product.art}
        seed={product.artSeed}
        className="aspect-4/3"
        inset={photo ? "px-9 pb-8 pt-11" : "p-10"}
      >
        <span className="absolute left-3 top-3 bg-ink/70 px-2 py-1 font-mono text-[0.6875rem] font-medium tracking-wide text-cyan">
          {product.id}
        </span>
      </ProductPlate>
      <span
        aria-hidden
        className="h-0.5 w-full origin-left scale-x-[0.14] bg-orange transition-transform duration-500 ease-[var(--ease-industrial)] group-hover:scale-x-100"
      />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="eyebrow text-orange-700">{family?.shortName ?? product.family}</p>

        <h3 className="text-xl leading-tight [font-stretch:86%]">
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
            <Ruler aria-hidden className="h-4 w-4 text-navy/72" />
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
