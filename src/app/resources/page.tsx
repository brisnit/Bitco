import { Sparkles } from "lucide-react";
import * as React from "react";
import { ResourceCard } from "@/components/cards/taxonomy-cards";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { knowledgeProvider } from "@/lib/providers";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Resources",
  description:
    "Practical reading on drill bit selection, tricone versus PDC, mill tooth and TCI cutting structures, reading bit wear, hole openers, and what to collect before requesting a quote.",
  path: "/resources",
  keywords: [
    "how to choose a drill bit",
    "tricone vs PDC",
    "drill bit wear patterns",
    "mill tooth vs TCI",
  ],
});

const categories = ["Selection", "Diagnostics", "Procurement", "Field Practice"];

export default async function ResourcesPage() {
  const resources = await knowledgeProvider.listResources();

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="The right bit starts with the right questions."
        lede="Short, practical writing for the decisions that come up before a purchase order does. Conservative by design — nothing here is an engineering guarantee."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ]}
        actions={
          <ButtonLink href="/find-your-bit" variant="primary" size="lg">
            <Sparkles aria-hidden className="h-4 w-4" />
            Skip ahead — ask Bitco AI
          </ButtonLink>
        }
      />

      {categories.map((category, index) => {
        const items = resources.filter((r) => r.category === category);
        if (!items.length) return null;
        return (
          <Section
            key={category}
            surface={index % 2 === 0 ? "warm" : "cream"}
            className="py-12 md:py-14"
          >
            <Container>
              <SectionHeading eyebrow={category} title={sectionTitle(category)} />
              <div data-reveal-stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((article) => (
                  <ResourceCard key={article.slug} article={article} />
                ))}
              </div>
            </Container>
          </Section>
        );
      })}

      <Section surface="navy" className="py-14 md:py-16">
        <Container>
          <Notice kind="verification" onDark>
            Article content is prototype copy written from general industry
            practice. Bitco should review it for accuracy and voice before
            publication.
          </Notice>
        </Container>
      </Section>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ])}
      />
    </>
  );
}

function sectionTitle(category: string): string {
  switch (category) {
    case "Selection":
      return "Choosing the tool";
    case "Diagnostics":
      return "Reading what came out of the hole";
    case "Procurement":
      return "Getting the request right the first time";
    default:
      return "At the rig";
  }
}
