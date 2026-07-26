import { ArrowRight, Phone, Ruler, Sparkles } from "lucide-react";
import * as React from "react";
import { BitFigure } from "@/components/art/bit-figure";
import { PageHero } from "@/components/layout/page-hero";
import { AnchorButton, ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { SpecTable } from "@/components/ui/spec-table";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Custom Tools",
  description:
    "Purpose-built downhole tooling for unusual diameters, legacy connections, tight clearances and one-off field problems. Scoped, drawn and approved before anything is built.",
  path: "/custom-tools",
  keywords: [
    "custom drilling tools",
    "custom downhole tools",
    "custom drill bit machining",
    "legacy drill pipe connection adapter",
  ],
});

const situations = [
  {
    title: "The size does not exist",
    body: "An engineered hole diameter that sits between the sizes everyone lists, or a finished bore larger than anything a single pass will reach.",
  },
  {
    title: "The connection is orphaned",
    body: "Mixed-vintage strings, imported equipment, or a rig that has outlived the tooling it was bought with.",
  },
  {
    title: "The site sets the limits",
    body: "Low headroom, restricted access, limited torque, or clearance constraints that rule out the obvious answer.",
  },
  {
    title: "The formation broke the plan",
    body: "Ground that chews through what worked last season, or a zone nobody expected to hit.",
  },
  {
    title: "Something has to come back out",
    body: "Recovery and remediation work where the tool has to be built around what is actually stuck downhole.",
  },
  {
    title: "The rig and the tooling do not speak",
    body: "Drive adapters and interface hardware between a rig and tooling that were never designed to meet.",
  },
];

const process = [
  {
    step: "01",
    title: "Describe the requirement",
    body: "What the tool has to do downhole, what the rig delivers at surface, and where the constraints are. Sketches, photos and field measurements all help.",
  },
  {
    step: "02",
    title: "Specialist review",
    body: "A specialist works through dimensions, connection, torque and pull, formation and depth — and says plainly if a catalog tool would do the job better.",
  },
  {
    step: "03",
    title: "Scope and drawing",
    body: "You get a defined scope, a drawing and a lead time. Nothing is fabricated before you approve it.",
  },
  {
    step: "04",
    title: "Build and delivery",
    body: "Fabrication against the approved drawing, with the delivery date confirmed at the point of approval rather than estimated at the start.",
  },
];

const customFaq = [
  {
    question: "What information does Bitco need to scope a custom downhole tool?",
    answer:
      "Required outside and inside diameter, connection and thread form on both ends, torque and pull requirements, formation and depth, plus any clearance limits and your delivery date.",
  },
  {
    question: "How long does a custom drilling tool take?",
    answer:
      "Lead time depends on scope, material availability and machine time. A specialist confirms it as part of the scope and drawing step, before fabrication begins.",
  },
  {
    question: "Can Bitco work from a photo or a field measurement?",
    answer:
      "Photos and field measurements are a normal starting point. Measurements are verified before anything is fabricated.",
  },
];

export default function CustomToolsPage() {
  return (
    <>
      <PageHero
        eyebrow="Custom tools"
        title="When the catalog does not fit the job."
        lede="Some holes do not have a catalog answer. Custom work starts as a conversation about what the tool has to do downhole and ends with a drawing, a scope and a confirmed lead time."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Custom Tools", path: "/custom-tools" },
        ]}
        actions={
          <>
            <ButtonLink
              href="/find-your-bit?mode=custom-solution"
              variant="primary"
              size="lg"
            >
              <Sparkles aria-hidden className="h-4 w-4" />
              Describe the requirement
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
        aside={
          <div className="hidden h-48 w-48 rounded-md border border-white/12 bg-white/[0.04] p-4 lg:block">
            <BitFigure kind="custom" seed={2} tone="dark" />
          </div>
        }
      />

      <Section surface="warm" className="py-14 md:py-16">
        <Container>
          <SectionHeading
            eyebrow="When custom makes sense"
            title="Six situations that come up regularly."
            lede="If one of these describes your job, it is worth a conversation rather than a catalog search."
          />
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {situations.map((s) => (
              <article
                key={s.title}
                className="flex flex-col gap-3 rounded-md border border-navy/12 bg-white p-6 shadow-plate"
              >
                <h3 className="text-lg">{s.title}</h3>
                <p className="leading-relaxed text-navy/75">{s.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="ink" className="py-14 md:py-16">
        <Container>
          <SectionHeading
            onDark
            eyebrow="How custom work runs"
            title="Nothing gets built before you approve it."
          />
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li
                key={p.step}
                className="flex flex-col gap-3 border-t-2 border-orange bg-white/[0.04] p-6"
              >
                <span aria-hidden className="font-display text-3xl font-extrabold tracking-tight text-warm-white/45">
                  {p.step}
                </span>
                <h3 className="text-lg text-warm-white">{p.title}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-warm-white/72">
                  {p.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section surface="cream" className="py-14 md:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="display-3">What to have ready</h2>
              <p className="mt-3 text-lg leading-relaxed text-navy/75">
                You do not need all of it to start. The more you have, the
                faster the scope comes together.
              </p>
              <div className="mt-6 rounded-md border border-navy/12 bg-white px-5">
                <SpecTable
                  rows={[
                    {
                      label: "Dimensions",
                      value: "Required OD, ID and overall length",
                    },
                    {
                      label: "Connection",
                      value: "Thread form on both ends — confirmed, not assumed",
                    },
                    {
                      label: "Loads",
                      value: "Torque and pull the tool has to survive",
                    },
                    {
                      label: "Ground",
                      value: "Formation, depth and what has failed before",
                    },
                    {
                      label: "Constraints",
                      value: "Access, headroom, clearance, rig limits",
                    },
                    {
                      label: "Schedule",
                      value: "The date it has to be on location",
                    },
                    {
                      label: "Reference",
                      value: "Drawing, photo, or the existing tool itself",
                    },
                  ]}
                />
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="rounded-md border border-navy/12 bg-white p-7 shadow-plate">
                <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-navy text-amber">
                  <Ruler aria-hidden className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-xl">
                  Field measurements get verified
                </h3>
                <p className="mt-3 leading-relaxed text-navy/75">
                  A number taken off a worn tool with a tape measure is a
                  starting point, not a specification. Every dimension is
                  confirmed before material is cut — that verification step is
                  what keeps a custom tool from becoming an expensive
                  paperweight.
                </p>
              </div>

              <Notice kind="verification">
                Custom machining scope, capabilities and lead times shown across
                this prototype are placeholder content. Bitco must confirm what
                it performs in house versus coordinates through partners before
                launch.
              </Notice>

              <div className="flex flex-wrap gap-3">
                <ButtonLink
                  href="/find-your-bit?mode=custom-solution"
                  variant="primary"
                  size="lg"
                >
                  Start with Bitco AI
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href="/quote" variant="outline" size="lg">
                  Submit a written request
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Custom Tools", path: "/custom-tools" },
          ]),
          faqJsonLd(customFaq),
        ]}
      />
    </>
  );
}
