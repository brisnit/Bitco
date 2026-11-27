import { ArrowRight, Check, Phone, Sparkles, TriangleAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as React from "react";
import { ProductPlate } from "@/components/art/product-plate";
import { familyPhoto } from "@/lib/media";
import { ProductCard } from "@/components/cards/product-card";
import { PageHero } from "@/components/layout/page-hero";
import { AnchorButton, ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { SpecTable } from "@/components/ui/spec-table";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { applicationBySlug } from "@/lib/data/applications";
import { formationLabels } from "@/lib/data/labels";
import { productFamilies } from "@/lib/data/families";
import { serviceBySlug } from "@/lib/data/services";
import { inventoryProvider, knowledgeProvider } from "@/lib/providers";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { formatInches } from "@/lib/utils";

export function generateStaticParams() {
  return productFamilies.map((f) => ({ family: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ family: string }>;
}): Promise<Metadata> {
  const { family: slug } = await params;
  const family = await knowledgeProvider.getFamily(slug);
  if (!family) return {};
  return pageMetadata({
    title: family.name,
    description: `${family.summary} Available through Bitco in ${site.address.city}, ${site.address.regionName}. Specifications and availability confirmed by a drilling specialist.`,
    path: `/products/${family.slug}`,
    keywords: [
      family.name.toLowerCase(),
      `${family.shortName.toLowerCase()} drill bits`,
      "West Coast drill bit supplier",
    ],
  });
}

export default async function FamilyPage({
  params,
}: {
  params: Promise<{ family: string }>;
}) {
  const { family: slug } = await params;
  const family = await knowledgeProvider.getFamily(slug);
  if (!family) notFound();

  const items = await inventoryProvider.listByFamily(family.slug);
  const related = productFamilies.filter((f) => f.slug !== family.slug).slice(0, 4);

  const familyFaq = [
    {
      question: `What sizes of ${family.name.toLowerCase()} does Bitco carry?`,
      answer: `${family.name} are typically quoted between ${formatInches(family.typicalDiameterRange[0])} and ${formatInches(family.typicalDiameterRange[1])}. Exact sizes and conditions must be confirmed with a Bitco specialist.`,
    },
    {
      question: `What does Bitco need to know before quoting ${family.name.toLowerCase()}?`,
      answer: family.keySpecFields.join(", ") + ".",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Product family"
        title={family.name}
        lede={family.summary}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: family.name, path: `/products/${family.slug}` },
        ]}
        actions={
          <>
            <ButtonLink
              href={`/find-your-bit?topic=${encodeURIComponent(family.name)}`}
              variant="primary"
              size="lg"
            >
              <Sparkles aria-hidden className="h-4 w-4" />
              Ask Bitco AI about this family
            </ButtonLink>
            <ButtonLink href="/quote" variant="outline-light" size="lg">
              Request availability
            </ButtonLink>
          </>
        }
        aside={
          <ProductPlate
            photo={familyPhoto[family.slug]}
            art={family.art}
            seed={family.name.length}
            sizes="18rem"
            preload
            className="hidden h-64 w-60 border border-white/12 lg:block xl:h-72 xl:w-68"
            inset={familyPhoto[family.slug] ? "px-8 pb-7 pt-8" : "p-8"}
          />
        }
      />

      {/* Overview */}
      <Section surface="warm" className="py-14 md:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <h2 className="display-3">What this family is for</h2>
                <p className="text-lg leading-relaxed text-navy/78">
                  {family.longDescription}
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-md border border-navy/12 bg-white p-6">
                  <h3 className="mb-3 flex items-center gap-2 font-display text-base font-bold">
                    <Check aria-hidden className="h-4 w-4 text-success" />
                    Where it performs
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {family.strengths.map((s) => (
                      <li
                        key={s}
                        className="flex gap-2.5 text-[0.875rem] leading-relaxed text-navy/75"
                      >
                        <span
                          aria-hidden
                          className="mt-2 h-1 w-3 shrink-0 bg-success"
                        />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-md border border-navy/12 bg-white p-6">
                  <h3 className="mb-3 flex items-center gap-2 font-display text-base font-bold">
                    <TriangleAlert aria-hidden className="h-4 w-4 text-warning" />
                    What to watch
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {family.watchOuts.map((s) => (
                      <li
                        key={s}
                        className="flex gap-2.5 text-[0.875rem] leading-relaxed text-navy/75"
                      >
                        <span
                          aria-hidden
                          className="mt-2 h-1 w-3 shrink-0 bg-warning"
                        />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="mb-3 font-display text-base font-bold">
                  Typical applications
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {family.typicalApplications.map((slugKey) => {
                    const app = applicationBySlug.get(slugKey);
                    if (!app) return null;
                    return (
                      <li key={slugKey}>
                        <Link
                          href={`/applications/${app.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-sm border-2 border-navy/16 bg-white px-3 py-2 text-[0.875rem] font-medium text-navy/80 transition-colors hover:border-orange hover:text-navy"
                        >
                          {app.shortName}
                          <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Sticky spec panel */}
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <div className="rounded-md border border-navy/12 bg-white p-6 shadow-plate">
                <h2 className="font-display text-lg font-bold">
                  What decides the selection
                </h2>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-navy/72">
                  Have these ready and a specialist can move immediately.
                </p>
                <ul className="mt-4 flex flex-col gap-2">
                  {family.keySpecFields.map((field) => (
                    <li
                      key={field}
                      className="flex items-center gap-2.5 border-b border-navy/10 pb-2 text-[0.875rem] text-navy/80 last:border-b-0"
                    >
                      <span aria-hidden className="h-1.5 w-1.5 bg-orange" />
                      {field}
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <SpecTable
                    caption="Family reference"
                    dense
                    rows={[
                      {
                        label: "Typical diameters",
                        value: `${formatInches(family.typicalDiameterRange[0])} – ${formatInches(family.typicalDiameterRange[1])}`,
                      },
                      {
                        label: "Formation range",
                        value: family.formationFit
                          .map((f) => formationLabels[f])
                          .join(", "),
                      },
                      {
                        label: "Records shown",
                        value: `${items.length} demonstration records`,
                      },
                    ]}
                  />
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <ButtonLink href="/quote" variant="primary" block size="lg">
                    Request availability
                  </ButtonLink>
                  <AnchorButton
                    href={`tel:${site.phoneRaw}`}
                    variant="outline"
                    block
                    size="lg"
                  >
                    <Phone aria-hidden className="h-4 w-4" />
                    {site.phone}
                  </AnchorButton>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* Records */}
      <Section surface="cream" className="py-14 md:py-16">
        <Container>
          <SectionHeading
            eyebrow="In this family"
            title={`${family.shortName} records in the demonstration catalog`}
            actions={
              <ButtonLink href="/products#catalog" variant="outline" size="lg">
                Filter the full catalog
              </ButtonLink>
            }
          />
          <div data-reveal-stagger className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Notice kind="demo" className="mt-8">
            Records are illustrative. Sizes, conditions and availability in this
            family must be confirmed by Bitco before they appear on a live site.
          </Notice>
        </Container>
      </Section>

      {/* Related */}
      <Section surface="warm" className="py-14 md:py-16">
        <Container>
          <SectionHeading
            eyebrow="Adjacent families"
            title="Sometimes the answer sits next door."
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((f) => (
              <li key={f.slug}>
                <Link
                  href={`/products/${f.slug}`}
                  className="group flex h-full flex-col gap-2 rounded-md border border-navy/12 bg-white p-5 transition-colors hover:border-orange"
                >
                  <span className="font-display text-base font-bold text-navy">
                    {f.name}
                  </span>
                  <span className="text-[0.8125rem] leading-relaxed text-navy/72">
                    {f.summary.split(".")[0]}.
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-display text-[0.8125rem] font-bold text-navy/72 group-hover:text-orange-700">
                    Explore
                    <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-md border border-navy/12 bg-white p-6">
            <h3 className="font-display text-lg font-bold">
              Services that pair with this family
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {["tool-sourcing", "product-identification", "application-review", "rebuild"].map(
                (s) => {
                  const service = serviceBySlug.get(s);
                  if (!service) return null;
                  return (
                    <li key={s}>
                      <Link
                        href={`/services#${service.slug}`}
                        className="inline-flex rounded-sm border-2 border-navy/16 px-3 py-2 text-[0.875rem] font-medium text-navy/80 transition-colors hover:border-orange hover:text-navy"
                      >
                        {service.name}
                      </Link>
                    </li>
                  );
                },
              )}
            </ul>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: family.name, path: `/products/${family.slug}` },
          ]),
          faqJsonLd(familyFaq),
        ]}
      />
    </>
  );
}
