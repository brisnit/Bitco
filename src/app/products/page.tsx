import { ArrowRight, Sparkles } from "lucide-react";
import * as React from "react";
import { FamilyCard } from "@/components/cards/taxonomy-cards";
import { PageHero } from "@/components/layout/page-hero";
import { ProductExplorer } from "@/components/products/product-explorer";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { inventoryProvider, knowledgeProvider } from "@/lib/providers";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Drill Bits & Downhole Tools",
  description:
    "Browse tricone bits, PDC bits, drag bits, hammer bits, reverse circulation bits, hole openers, stabilizers, reamers and drilling accessories — or describe the job and let Bitco AI narrow it.",
  path: "/products",
  keywords: [
    "tricone drill bits",
    "PDC drill bits",
    "hammer bits",
    "hole openers",
    "West Coast drill bit supplier",
    "downhole drilling tools",
  ],
});

export default async function ProductsPage() {
  const [families, result] = await Promise.all([
    knowledgeProvider.listFamilies(),
    inventoryProvider.search({}),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Two ways in: browse the families, or describe the job."
        lede="If you know the family and the size, filter for it. If you know the hole and the ground but not the terminology, start a conversation instead — you will get there faster."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ]}
        actions={
          <>
            <ButtonLink href="/find-your-bit" variant="primary" size="lg">
              <Sparkles aria-hidden className="h-4 w-4" />
              Describe the job instead
            </ButtonLink>
            <ButtonLink href="/quote" variant="outline-light" size="lg">
              Request a quote
            </ButtonLink>
          </>
        }
      />

      <Section surface="warm" className="py-14 md:py-16">
        <Container>
          <SectionHeading
            eyebrow="Browse by product family"
            title="Nine catalog families, plus custom work."
            lede="Each family page carries the specifications that drive selection and the questions a specialist will ask."
          />
          <div data-reveal-stagger className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {families.map((family, i) => (
              <FamilyCard key={family.slug} family={family} index={i} />
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="cream" className="py-14 md:py-16" id="catalog">
        <Container>
          <SectionHeading
            eyebrow="Filter the catalog"
            title="Filter by size, formation, cutting structure and availability."
            lede="Demonstration records only. Filters mirror the fields a real inventory feed would expose."
          />
          <div className="mt-9">
            <ProductExplorer
              products={result.items}
              notice={result.notice}
            />
          </div>
        </Container>
      </Section>

      <Section surface="navy" className="py-14 md:py-16">
        <Container>
          <div className="flex flex-col items-start gap-5">
            <h2 className="display-3 max-w-2xl text-warm-white">
              Cannot find the size you need in the list?
            </h2>
            <p className="max-w-2xl leading-relaxed text-warm-white/74">
              This catalog is a demonstration set. Real availability lives with
              the specialists — tell them the hole, the formation and the
              connection and they will tell you what can be on a truck.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/find-your-bit" variant="primary" size="lg">
                Ask Bitco AI
                <ArrowRight aria-hidden className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline-light" size="lg">
                Contact a specialist
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />
    </>
  );
}
