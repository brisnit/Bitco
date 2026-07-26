import { ArrowRight, Phone, Sparkles } from "lucide-react";
import * as React from "react";
import { PageHero } from "@/components/layout/page-hero";
import { Badge } from "@/components/ui/badge";
import { AnchorButton, ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { knowledgeProvider } from "@/lib/providers";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Tool sourcing, product identification, application review, rebuild and retip coordination, custom machining, hole-opening support and surplus evaluation from Bitco in Bakersfield, California.",
  path: "/services",
  keywords: [
    "drill bit rebuild",
    "drill bit retipping",
    "custom drilling tools",
    "drill bit identification",
    "downhole tool sourcing",
  ],
});

export default async function ServicesPage() {
  const services = await knowledgeProvider.listServices();

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="From known part numbers to unusual field problems."
        lede="Services here are described by what you get, not by what Bitco owns. Each one starts the same way: tell us what the tool has to do and what the rig can deliver."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
        actions={
          <>
            <ButtonLink href="/find-your-bit" variant="primary" size="lg">
              <Sparkles aria-hidden className="h-4 w-4" />
              Describe what you need
            </ButtonLink>
            <AnchorButton
              href={`tel:${site.phoneRaw}`}
              variant="outline-light"
              size="lg"
            >
              <Phone aria-hidden className="h-4 w-4" />
              {site.phone}
            </AnchorButton>
          </>
        }
      />

      <Section surface="warm" className="py-12 md:py-14">
        <Container>
          <nav aria-label="Services on this page">
            <h2 className="eyebrow mb-4 text-navy/65">On this page</h2>
            <ul className="flex flex-wrap gap-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`#${service.slug}`}
                    className="inline-flex rounded-sm border-2 border-navy/16 bg-white px-3.5 py-2.5 text-[0.875rem] font-medium text-navy/80 transition-colors hover:border-orange hover:text-navy"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <Notice kind="verification" className="mt-8">
            Offerings flagged &ldquo;pending confirmation&rdquo; are placeholder
            content written for this prototype. Bitco must approve scope and
            wording before any of them are published.
          </Notice>
        </Container>
      </Section>

      {services.map((service, index) => (
        <Section
          key={service.slug}
          id={service.slug}
          surface={index % 2 === 0 ? "cream" : "warm"}
          className="scroll-mt-28 py-14 md:py-16"
        >
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-[0.75rem] font-bold uppercase tracking-[0.16em] text-orange-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {service.pendingConfirmation ? (
                    <Badge tone="caution">Pending Bitco confirmation</Badge>
                  ) : null}
                </div>

                <h2 className="display-3">{service.name}</h2>
                <p className="font-display text-lg font-semibold text-orange-700">
                  {service.outcome}
                </p>
                <p className="text-lg leading-relaxed text-navy/75">
                  {service.summary}
                </p>

                <div className="mt-2">
                  <h3 className="eyebrow mb-3 text-navy/65">How it runs</h3>
                  <ol className="flex flex-col gap-3">
                    {service.whatHappens.map((step, i) => (
                      <li key={step} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xs bg-navy font-display text-[0.75rem] font-bold text-amber">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed text-navy/78">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-3 flex flex-wrap gap-3">
                  <ButtonLink href="/quote" variant="navy" size="lg">
                    Start a request
                    <ArrowRight aria-hidden className="h-4 w-4" />
                  </ButtonLink>
                  <ButtonLink
                    href={`/find-your-bit?q=${encodeURIComponent(service.name)}`}
                    variant="outline"
                    size="lg"
                  >
                    Ask Bitco AI
                  </ButtonLink>
                </div>
              </div>

              <aside className="rounded-md border border-navy/12 bg-white p-6 shadow-plate lg:self-start">
                <h3 className="font-display text-base font-bold">
                  What to bring us
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {service.bringUs.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 border-b border-navy/10 pb-2.5 text-[0.9375rem] leading-relaxed text-navy/78 last:border-b-0 last:pb-0"
                    >
                      <span
                        aria-hidden
                        className="mt-2.5 h-1 w-3 shrink-0 bg-orange"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </Container>
        </Section>
      ))}

      <Section surface="navy" className="py-16 md:py-20">
        <Container>
          <SectionHeading
            onDark
            eyebrow="Not sure which one you need?"
            title="Describe the situation. We will point you at the right one."
            lede="Most requests turn out to be a mix — an identification question that becomes a sourcing question, or a wear problem that becomes an application review."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/find-your-bit" variant="primary" size="xl">
              <Sparkles aria-hidden className="h-5 w-5" />
              Ask Bitco AI
            </ButtonLink>
            <AnchorButton
              href={`tel:${site.phoneRaw}`}
              variant="outline-light"
              size="xl"
            >
              <Phone aria-hidden className="h-5 w-5" />
              Call a specialist
            </AnchorButton>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
    </>
  );
}
