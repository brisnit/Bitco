import { Sparkles } from "lucide-react";
import * as React from "react";
import { ApplicationCard } from "@/components/cards/taxonomy-cards";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { knowledgeProvider } from "@/lib/providers";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Applications",
  description:
    "Water well, oil and gas, mining, mineral exploration, construction, HDD, geothermal and environmental drilling. Start from the job you are doing rather than the product name.",
  path: "/applications",
  keywords: [
    "water well drill bits",
    "mining drill bits",
    "HDD reamers",
    "geothermal drill bits",
    "environmental drilling tools",
  ],
});

export default async function ApplicationsPage() {
  const applications = await knowledgeProvider.listApplications();

  return (
    <>
      <PageHero
        eyebrow="Applications"
        title="Start with the job, not the part number."
        lede="Every industry describes the same hole differently. Pick the work you do and the questions change to match your vocabulary."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Applications", path: "/applications" },
        ]}
        actions={
          <ButtonLink href="/find-your-bit" variant="primary" size="lg">
            <Sparkles aria-hidden className="h-4 w-4" />
            Describe your job
          </ButtonLink>
        }
      />

      <Section surface="navy" className="py-14 md:py-16">
        <Container>
          <SectionHeading
            onDark
            eyebrow="Eight markets"
            title="Built for the formation, rig, and work ahead."
            lede="Each page covers what matters in that application, the conditions that come up, the tool families in play, and exactly what Bitco needs from you to help."
          />
          <div data-reveal-stagger="4" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {applications.map((application) => (
              <ApplicationCard key={application.slug} application={application} />
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="warm" className="py-14 md:py-16">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="display-3">Working across more than one of these?</h2>
            <p className="mt-4 text-lg leading-relaxed text-navy/75">
              Most contractors do. Tell Bitco AI about the specific hole rather
              than the category, and it will organize the requirement from the
              details that actually decide the tool.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/find-your-bit" variant="primary" size="lg">
                Ask Bitco AI
              </ButtonLink>
              <ButtonLink href="/products" variant="outline" size="lg">
                Browse products
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Applications", path: "/applications" },
        ])}
      />
    </>
  );
}
