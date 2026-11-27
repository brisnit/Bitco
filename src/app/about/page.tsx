import { MapPin, Phone, Sparkles } from "lucide-react";
import * as React from "react";
import { PageHero } from "@/components/layout/page-hero";
import { EmailLink, PhoneLink } from "@/components/layout/contact-links";
import { AnchorButton, ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Bitco",
  description:
    "Bitco supplies downhole drilling tools from Bakersfield, California, with one of the largest drill bit inventories on the West Coast and specialists who work from the job rather than the catalog.",
  path: "/about",
  keywords: [
    "Bakersfield drill bit supplier",
    "West Coast drill bit supplier",
    "downhole drilling solutions California",
  ],
});

const principles = [
  {
    title: "Start with the job",
    body: "A part number is a shortcut, not a starting point. The formation, the hole size, the rig and the connection decide the tool — so that is where every conversation begins.",
  },
  {
    title: "Say what is assumed",
    body: "Any recommendation rests on assumptions. Making them visible is what lets a buyer judge whether the answer holds for their hole, rather than taking it on faith.",
  },
  {
    title: "Availability is part of the spec",
    body: "A perfectly matched tool that arrives after the rig stops is the wrong answer. Lead time and location belong in the conversation from the start.",
  },
  {
    title: "Confirm before it ships",
    body: "Software can organize a requirement. It cannot verify a thread form, inspect a dull bit, or take responsibility for what goes downhole. A person does that.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Bitco"
        title="Downhole drilling solutions, run out of Bakersfield."
        lede={site.supportingLine}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
        actions={
          <>
            <ButtonLink href="/find-your-bit" variant="primary" size="lg">
              <Sparkles aria-hidden className="h-4 w-4" />
              Ask Bitco AI
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline-light" size="lg">
              Contact
            </ButtonLink>
          </>
        }
      />

      <Section surface="warm" className="py-14 md:py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <div className="flex flex-col gap-5">
              <h2 className="display-3">What Bitco does</h2>
              <p className="text-lg leading-relaxed text-navy/78">
                Bitco supplies drill bits and downhole tooling to drilling
                contractors across the West Coast — water well, mining,
                construction, mineral exploration, horizontal directional
                drilling, geothermal, environmental work and oil and gas.
              </p>
              <p className="leading-relaxed text-navy/75">
                The work splits into two halves that depend on each other.
                One is inventory: holding the families and sizes that get asked
                for, so a request does not automatically become a lead-time
                problem. The other is knowing which tool actually belongs in a
                given hole — which is a conversation about formation, rig
                capability and what the crew has already tried.
              </p>
              <p className="leading-relaxed text-navy/75">
                This site is built around the second half. Bitco AI takes a
                messy real-world description and turns it into an organized
                requirement. A specialist then does what software cannot:
                confirm the fit, confirm the availability, and stand behind the
                answer.
              </p>
            </div>

            <aside className="rounded-md border border-navy/12 bg-white p-7 shadow-plate lg:self-start">
              <h2 className="font-display text-lg font-bold">Where to find us</h2>
              <address className="mt-4 flex flex-col gap-3 not-italic text-[0.9375rem] text-navy/78">
                <span className="flex items-start gap-2.5">
                  <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                  <span>
                    {site.legalName}
                    <br />
                    {site.address.street}
                    <br />
                    {site.address.city}, {site.address.region}{" "}
                    {site.address.postalCode}
                  </span>
                </span>
                <PhoneLink
                  location="about"
                  className="font-display text-xl font-bold text-navy hover:text-orange-700"
                />
                <EmailLink
                  location="about"
                  className="text-navy/75 hover:text-navy"
                />
              </address>
              <div className="mt-6 flex flex-col gap-2.5">
                <AnchorButton
                  href={`tel:${site.phoneRaw}`}
                  variant="primary"
                  size="lg"
                  block
                >
                  <Phone aria-hidden className="h-4 w-4" />
                  Call a specialist
                </AnchorButton>
                <ButtonLink href="/quote" variant="outline" size="lg" block>
                  Request a quote
                </ButtonLink>
              </div>
              <p className="mt-4 text-[0.75rem] leading-relaxed text-navy/72">
                Business hours are not published on this prototype. Bitco should
                confirm hours, service area and any certifications before
                launch.
              </p>
            </aside>
          </div>
        </Container>
      </Section>

      <Section surface="cream" className="py-14 md:py-16">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="Four things that shape every answer on this site."
          />
          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            {principles.map((p, i) => (
              <article
                key={p.title}
                className="flex flex-col gap-3 border-t-2 border-orange bg-white p-7 shadow-plate"
              >
                <span aria-hidden className="font-display text-2xl font-extrabold text-navy/72">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl">{p.title}</h3>
                <p className="leading-relaxed text-navy/75">{p.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="warm" className="py-14 md:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="A note on this prototype"
              title="What is real here, and what is not."
            />
            <div className="mt-7 flex flex-col gap-4">
              <Notice kind="info" title="Real">
                Company name, address, phone number and email are taken from
                Bitco&rsquo;s existing public information, along with the
                positioning line about West Coast drill bit inventory.
              </Notice>
              <Notice kind="demo" title="Demonstration">
                The product catalog, availability statuses, product families and
                sizes are illustrative records built from general industry
                terminology. None of them reflect Bitco&rsquo;s actual stock.
              </Notice>
              <Notice kind="verification" title="Needs confirmation">
                Service offerings, application coverage, custom machining
                capability, lead times, business hours and any certification
                claims all require Bitco&rsquo;s review before this content goes
                live.
              </Notice>
            </div>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
    </>
  );
}
