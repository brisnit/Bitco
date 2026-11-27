import * as React from "react";
import { PageHero } from "@/components/layout/page-hero";
import { QuoteForm } from "@/components/quote/quote-form";
import { Container, Section } from "@/components/ui/section";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Request a Quote",
  description:
    "Send Bitco the hole size, formation, connection and timeline. A drilling specialist confirms fit and availability and comes back with options.",
  path: "/quote",
  keywords: [
    "drill bit quote",
    "downhole tool quote",
    "drill bit availability California",
  ],
});

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Request a quote"
        title="Tell us what you need. We'll confirm what fits."
        lede="Four short steps, and you review everything before it goes. If Bitco AI has already organized the job, this arrives prefilled."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Request a Quote", path: "/quote" },
        ]}
      />

      <Section surface="warm" className="py-12 md:py-16">
        <Container>
          <React.Suspense
            fallback={
              <p className="text-navy/72">Loading the request form…</p>
            }
          >
            <QuoteForm />
          </React.Suspense>
        </Container>
      </Section>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Request a Quote", path: "/quote" },
        ])}
      />
    </>
  );
}
