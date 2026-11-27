import { ArrowRight, Download, Phone, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as React from "react";
import { ProductCard } from "@/components/cards/product-card";
import { PageHero } from "@/components/layout/page-hero";
import { ProductGallery } from "@/components/products/product-gallery";
import { AvailabilityBadge, Badge } from "@/components/ui/badge";
import { AnchorButton, ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { SpecTable } from "@/components/ui/spec-table";
import { applicationBySlug } from "@/lib/data/applications";
import { familyBySlug } from "@/lib/data/families";
import {
  availabilityDescriptions,
  bearingLabels,
  conditionLabels,
  cuttingStructureLabels,
  formationLabels,
} from "@/lib/data/labels";
import { products } from "@/lib/data/products";
import { serviceBySlug } from "@/lib/data/services";
import { inventoryProvider } from "@/lib/providers";
import {
  JsonLd,
  breadcrumbJsonLd,
  pageMetadata,
  productJsonLd,
} from "@/lib/seo";
import { productPhotos } from "@/lib/media";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ family: p.family, product: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ family: string; product: string }>;
}): Promise<Metadata> {
  const { product: slug } = await params;
  const product = await inventoryProvider.getBySlug(slug);
  if (!product) return {};
  return pageMetadata({
    title: product.name,
    description: `${product.shortDescription} Diameter ${product.diameter.label}. Availability and specifications confirmed by a Bitco drilling specialist in ${site.address.city}, ${site.address.regionName}.`,
    path: `/products/${product.family}/${product.slug}`,
    keywords: product.tags,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ family: string; product: string }>;
}) {
  const { family: familySlug, product: slug } = await params;
  const product = await inventoryProvider.getBySlug(slug);
  if (!product || product.family !== familySlug) notFound();

  const family = familyBySlug.get(product.family);
  const related = await inventoryProvider.getRelated(product.id);

  const baseRows = [
    { label: "Record ID", value: product.id },
    { label: "Product family", value: family?.name ?? product.family },
    { label: "Diameter range", value: product.diameter.label },
    {
      label: "Formation suitability",
      value: product.formation.map((f) => formationLabels[f]).join(", "),
    },
    {
      label: "Cutting structure",
      value: product.cuttingStructure
        .map((c) => cuttingStructureLabels[c])
        .join(", "),
    },
    { label: "Bearing", value: bearingLabels[product.bearing] },
    { label: "Connection options", value: product.connection.join(" · ") },
    {
      label: "Condition options",
      value: product.condition.map((c) => conditionLabels[c]).join(", "),
    },
  ];

  // Record-level specs can restate a base row (cutting structure, bearing).
  // Keep the more specific record value and drop the duplicate label.
  const baseLabels = new Set(baseRows.map((r) => r.label.toLowerCase()));
  const specRows = [
    ...baseRows.map((row) => {
      const override = product.specs.find(
        (s) => s.label.toLowerCase() === row.label.toLowerCase(),
      );
      return override ?? row;
    }),
    ...product.specs.filter((s) => !baseLabels.has(s.label.toLowerCase())),
  ];

  return (
    <>
      <PageHero
        eyebrow={family?.name ?? "Product"}
        title={product.name}
        lede={product.shortDescription}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          {
            name: family?.name ?? product.family,
            path: `/products/${product.family}`,
          },
          {
            name: product.name,
            path: `/products/${product.family}/${product.slug}`,
          },
        ]}
      />

      <Section surface="warm" className="py-12 md:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_20rem] xl:gap-12">
            {/* Gallery */}
            <div>
              <ProductGallery
                art={product.art}
                seed={product.artSeed}
                name={product.name}
                photos={productPhotos[product.slug]}
              />
            </div>

            {/* Detail */}
            <div className="flex min-w-0 flex-col gap-8">
              <div className="flex flex-wrap items-center gap-2">
                <AvailabilityBadge status={product.availability} />
                <Badge tone="neutral">{product.diameter.label}</Badge>
                <Badge tone="neutral">
                  {product.condition.map((c) => conditionLabels[c]).join(" / ")}
                </Badge>
              </div>

              <div>
                <h2 className="display-3">Where it is used</h2>
                <p className="mt-3 text-lg leading-relaxed text-navy/78">
                  {product.useCase}
                </p>
              </div>

              <div>
                <h2 className="mb-4 font-display text-lg font-bold">
                  Specifications
                </h2>
                <div className="overflow-x-auto rounded-md border border-navy/12 bg-white px-5">
                  <SpecTable rows={specRows} />
                </div>
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-navy/72">
                  {product.disclaimer}
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="eyebrow mb-3 text-navy/72">
                    Typical applications
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {product.applications.map((a) => {
                      const app = applicationBySlug.get(a);
                      if (!app) return null;
                      return (
                        <li key={a}>
                          <Link
                            href={`/applications/${app.slug}`}
                            className="inline-flex rounded-sm border-2 border-navy/16 bg-white px-3 py-1.5 text-[0.8125rem] font-medium text-navy/80 transition-colors hover:border-orange hover:text-navy"
                          >
                            {app.shortName}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div>
                  <h3 className="eyebrow mb-3 text-navy/72">
                    Compatible services
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {product.compatibleServices.map((s) => {
                      const service = serviceBySlug.get(s);
                      if (!service) return null;
                      return (
                        <li key={s}>
                          <Link
                            href={`/services#${service.slug}`}
                            className="inline-flex rounded-sm border-2 border-navy/16 bg-white px-3 py-1.5 text-[0.8125rem] font-medium text-navy/80 transition-colors hover:border-orange hover:text-navy"
                          >
                            {service.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="eyebrow mb-3 text-navy/72">Tags</h3>
                <p className="text-[0.875rem] text-navy/72">
                  {product.tags.join(" · ")}
                </p>
              </div>
            </div>

            {/* Sticky quote panel */}
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <div className="rounded-md border border-navy/12 bg-white p-6 shadow-raised">
                <p className="eyebrow text-orange-700">Availability</p>
                <h2 className="mt-2 font-display text-lg font-bold">
                  {product.diameter.label}
                </h2>
                <div className="mt-3">
                  <AvailabilityBadge status={product.availability} />
                </div>
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-navy/72">
                  {availabilityDescriptions[product.availability]}
                </p>

                <div className="mt-5 flex flex-col gap-2.5">
                  <ButtonLink
                    href={`/quote?product=${encodeURIComponent(product.id)}`}
                    variant="primary"
                    size="lg"
                    block
                  >
                    Request availability
                  </ButtonLink>
                  <ButtonLink
                    href={`/find-your-bit?topic=${encodeURIComponent(product.name)}`}
                    variant="outline"
                    size="lg"
                    block
                  >
                    <Sparkles aria-hidden className="h-4 w-4" />
                    Ask Bitco AI about this
                  </ButtonLink>
                  <AnchorButton
                    href={`tel:${site.phoneRaw}`}
                    variant="ghost"
                    size="lg"
                    block
                  >
                    <Phone aria-hidden className="h-4 w-4" />
                    Talk to a specialist
                  </AnchorButton>
                </div>

                <div className="mt-6 border-t border-navy/10 pt-5">
                  <h3 className="font-display text-sm font-bold text-navy">
                    Specification sheet
                  </h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-navy/72">
                    Downloadable data sheets are not part of this prototype.
                    Request one and a specialist will send the current
                    documentation for the exact size and condition.
                  </p>
                  <ButtonLink
                    href={`/quote?product=${encodeURIComponent(product.id)}&doc=1`}
                    variant="outline"
                    size="md"
                    block
                    className="mt-3"
                  >
                    <Download aria-hidden className="h-4 w-4" />
                    Request a spec sheet
                  </ButtonLink>
                </div>
              </div>

              <Notice kind="demo" className="mt-4">
                Demonstration record. Not a live stock position.
              </Notice>
            </aside>
          </div>
        </Container>
      </Section>

      {related.length ? (
        <Section surface="cream" className="py-14 md:py-16">
          <Container>
            <SectionHeading
              eyebrow="Related records"
              title="Others worth comparing"
              actions={
                <ButtonLink
                  href={`/products/${product.family}`}
                  variant="outline"
                  size="lg"
                >
                  All {family?.shortName ?? "records"}
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </ButtonLink>
              }
            />
            <div data-reveal-stagger className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            {
              name: family?.name ?? product.family,
              path: `/products/${product.family}`,
            },
            {
              name: product.name,
              path: `/products/${product.family}/${product.slug}`,
            },
          ]),
          productJsonLd({
            name: product.name,
            description: product.shortDescription,
            category: family?.name ?? product.family,
            sku: product.id,
            path: `/products/${product.family}/${product.slug}`,
          }),
        ]}
      />
    </>
  );
}
