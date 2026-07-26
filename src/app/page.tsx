import {
  ArrowRight,
  Boxes,
  ClipboardList,
  Compass,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import * as React from "react";
import {
  ApplicationCard,
  FamilyCard,
  ResourceCard,
  ServiceCard,
} from "@/components/cards/taxonomy-cards";
import { HomeHero } from "@/components/home/hero";
import { HomeModePicker } from "@/components/home/mode-picker";
import { EmailLink, PhoneLink } from "@/components/layout/contact-links";
import { AnchorButton, ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import {
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/ui/section";
import { knowledgeProvider } from "@/lib/providers";
import { JsonLd, faqJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const capabilities = [
  {
    icon: <Boxes aria-hidden className="h-5 w-5" />,
    title: "Extensive West Coast inventory",
    body: "Bit families and sizes held locally, so a request does not automatically become a lead-time problem.",
  },
  {
    icon: <Phone aria-hidden className="h-5 w-5" />,
    title: "Fast specialist response",
    body: "A person who understands drilling picks up the request — not a ticket queue.",
  },
  {
    icon: <Wrench aria-hidden className="h-5 w-5" />,
    title: "New and serviceable options",
    body: "New, rerun, rebuilt and retipped tooling all considered when it makes sense for the job.",
  },
  {
    icon: <Compass aria-hidden className="h-5 w-5" />,
    title: "Application-focused guidance",
    body: "Selection starts from the formation, the rig and the hole — not from a catalog page.",
  },
  {
    icon: <Truck aria-hidden className="h-5 w-5" />,
    title: "Custom downhole solutions",
    body: "When the catalog does not fit, tooling gets scoped, drawn and built to the requirement.",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Describe the job",
    body: "Hole size, formation, rig, connection — or just the problem you are having. Bitco AI asks for what is missing instead of making you fill in a form you cannot answer yet.",
    icon: <MessageSquareText aria-hidden className="h-5 w-5" />,
  },
  {
    step: "02",
    title: "Review possible matches",
    body: "You get one to three candidate families with the reasoning, the assumptions and the gaps stated plainly. Adjust anything the assistant read wrong.",
    icon: <ClipboardList aria-hidden className="h-5 w-5" />,
  },
  {
    step: "03",
    title: "Confirm with a specialist",
    body: "The organized request goes to Bitco with your conversation attached. A specialist verifies fit and availability before anything is quoted or shipped.",
    icon: <ShieldCheck aria-hidden className="h-5 w-5" />,
  },
];

const availabilityGlossary: [string, string][] = [
  [
    "Available",
    "Commonly stocked in this family. Exact size and condition still confirmed by a person.",
  ],
  [
    "Limited availability",
    "Not carried continuously in every size. Worth confirming before you plan around it.",
  ],
  [
    "Specialist confirmation",
    "The configuration depends on details someone needs to review first.",
  ],
  [
    "Sourcing available",
    "Typically obtained through the supply network, with lead time confirmed per request.",
  ],
  [
    "Custom inquiry",
    "Built or configured to the requirement. Scope and lead time set during review.",
  ],
];

const homeFaq = [
  {
    question: "What information does Bitco need to recommend a drill bit?",
    answer:
      "Hole diameter, formation, connection, circulation method, rig capability and your timeline cover most requests. If you only have some of those, Bitco AI will organize what you have and flag what is missing.",
  },
  {
    question: "Does Bitco supply tools for water well drilling?",
    answer:
      "Water well work is one of the applications this site is organized around, alongside mining, construction, horizontal directional drilling, geothermal, environmental drilling and oil and gas. Confirm specific availability with a Bitco specialist.",
  },
  {
    question: "Can Bitco help identify an unmarked drill bit?",
    answer:
      "Send photographs of the face, the side profile, the gauge and the connection along with a measured outside diameter. A specialist can usually narrow the family and size range from that.",
  },
  {
    question: "Where is Bitco located?",
    answer: `Bitco is located at ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}. Call ${site.phone}, or use the contact page to reach a drilling specialist by email.`,
  },
];

export default async function HomePage() {
  const [families, applications, services, resources] = await Promise.all([
    knowledgeProvider.listFamilies(),
    knowledgeProvider.listApplications(),
    knowledgeProvider.listServices(),
    knowledgeProvider.listResources(),
  ]);

  const catalogFamilies = families.filter((f) => f.slug !== "custom-tools");

  return (
    <>
      <HomeHero />

      {/* Trust and capability strip */}
      <section className="border-b border-navy/10 bg-cream py-10">
        <Container>
          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-5">
            {capabilities.map((item) => (
              <li key={item.title} className="flex flex-col gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-navy text-amber">
                  {item.icon}
                </span>
                <h2 className="font-display text-[0.9375rem] font-bold leading-tight text-navy">
                  {item.title}
                </h2>
                <p className="text-[0.8125rem] leading-relaxed text-navy/72">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Product families */}
      <Section surface="warm" id="products">
        <Container>
          <SectionHeading
            eyebrow="Explore by product family"
            title="Start with the family. Narrow with a specialist."
            lede="Nine catalog families cover most of what comes through the door. Each card shows what the family is for, where it is typically used, and the specifications that decide the selection."
            actions={
              <ButtonLink href="/products" variant="outline" size="lg">
                All products
                <ArrowRight aria-hidden className="h-4 w-4" />
              </ButtonLink>
            }
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {catalogFamilies.map((family) => (
              <FamilyCard key={family.slug} family={family} />
            ))}
          </div>

          <Notice kind="demo" className="mt-8">
            This taxonomy is editable prototype content. Bitco must confirm
            which families, sizes and conditions it actually stocks before
            launch.
          </Notice>
        </Container>
      </Section>

      {/* Applications */}
      <Section surface="navy">
        <Container>
          <SectionHeading
            onDark
            eyebrow="Find by application"
            title="Start with the job, not the part number."
            lede="Different industries describe the same hole in different words. Pick the work you do and the site speaks your vocabulary."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {applications.map((application) => (
              <ApplicationCard key={application.slug} application={application} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Guided recommendation */}
      <Section surface="cream">
        <Container>
          <SectionHeading
            eyebrow="Guided by Bitco AI"
            title="Not sure what the bit is called? Start with the job."
            lede="Four ways in — plus a fifth if you have a photo. All of them end the same way: an organized request a Bitco specialist can act on."
          />
          <div className="mt-10">
            <HomeModePicker />
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-navy/72">
            Bitco AI organizes the requirement. Bitco specialists confirm the
            solution. Recommendations are preliminary and must be confirmed
            before purchase or field use.
          </p>
        </Container>
      </Section>

      {/* Inventory and sourcing */}
      <Section surface="warm">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="flex flex-col gap-5">
              <Eyebrow>Inventory and sourcing</Eyebrow>
              <h2 className="display-2 text-navy">
                Inventory matters when the rig is waiting.
              </h2>
              <p className="text-lg leading-relaxed text-navy/75">
                The right design does not help if it arrives after the rig
                stops. Bitco combines deep product knowledge with substantial
                West Coast inventory to help buyers move from requirement to
                confirmed solution quickly.
              </p>
              <p className="leading-relaxed text-navy/75">
                Availability is treated as part of the specification here, not
                an afterthought. Every recommendation carries an availability
                status — and none of them are presented as a confirmed stock
                position until a specialist checks it.
              </p>
              <div className="mt-2 flex flex-wrap gap-3">
                <ButtonLink href="/products" variant="navy" size="lg">
                  Browse by size and formation
                </ButtonLink>
                <ButtonLink href="/quote" variant="outline" size="lg">
                  Request a quote
                </ButtonLink>
              </div>
            </div>

            <div className="rounded-md border border-navy/12 bg-white p-7 shadow-plate">
              <h3 className="font-display text-lg font-bold text-navy">
                What an availability status means here
              </h3>
              <dl className="mt-5 flex flex-col divide-y divide-navy/10">
                {availabilityGlossary.map(([term, description]) => (
                  <div key={term} className="flex flex-col gap-1 py-3.5">
                    <dt className="font-display text-sm font-bold text-navy">
                      {term}
                    </dt>
                    <dd className="text-[0.875rem] leading-relaxed text-navy/72">
                      {description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section surface="cream">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="From known part numbers to unusual field problems."
            lede="Sourcing is only part of it. Identification, application review, rebuild coordination and custom work all start from the same conversation."
            actions={
              <ButtonLink href="/services" variant="outline" size="lg">
                All services
                <ArrowRight aria-hidden className="h-4 w-4" />
              </ButtonLink>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <Notice kind="verification" className="mt-8">
            Offerings marked &ldquo;pending confirmation&rdquo; are placeholder
            content in this prototype and require Bitco approval before they
            appear on a live site.
          </Notice>
        </Container>
      </Section>

      {/* Custom solutions */}
      <Section surface="ink">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
            <div className="flex flex-col gap-5">
              <Eyebrow onDark>Custom tools</Eyebrow>
              <h2 className="display-2 text-warm-white">
                When the catalog does not fit the job.
              </h2>
              <p className="text-lg leading-relaxed text-warm-white/75">
                Odd finished diameters. Legacy connections nobody stocks
                anymore. Clearance limits that rule out the obvious answer.
                Formations that chew through what worked last year.
              </p>
              <p className="leading-relaxed text-warm-white/68">
                A specialist reviews the formation, the dimensions, the
                connection and the field constraints, then scopes a tool
                against what your rig can actually deliver. You approve a
                drawing and a lead time before anything is built.
              </p>
              <div className="mt-2 flex flex-wrap gap-3">
                <ButtonLink href="/custom-tools" variant="primary" size="lg">
                  How custom work runs
                </ButtonLink>
                <ButtonLink
                  href="/find-your-bit?mode=custom-solution"
                  variant="outline-light"
                  size="lg"
                >
                  Describe the requirement
                </ButtonLink>
              </div>
            </div>

            <ul className="flex flex-col gap-3">
              {[
                "Diameters between the sizes everyone lists",
                "Legacy or mismatched connections across a mixed string",
                "Restricted access, low headroom, tight clearance",
                "One-off remediation and recovery tooling",
                "Drive adapters between rig and existing tooling",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-sm border border-white/12 bg-white/[0.04] px-4 py-3.5 text-[0.9375rem] text-warm-white/80"
                >
                  <span aria-hidden className="mt-2.5 h-1 w-4 shrink-0 bg-orange" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* How it works */}
      <Section surface="warm">
        <Container>
          <SectionHeading
            eyebrow="How it works"
            title="Find a likely fit. Confirm it with a specialist."
          />
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {howItWorks.map((step) => (
              <li
                key={step.step}
                className="flex flex-col gap-4 border-t-2 border-orange bg-white p-7 shadow-plate"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-navy text-amber">
                    {step.icon}
                  </span>
                  <span aria-hidden className="font-display text-3xl font-extrabold tracking-tight text-navy/50">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-xl">{step.title}</h3>
                <p className="leading-relaxed text-navy/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Resources */}
      <Section surface="cream">
        <Container>
          <SectionHeading
            eyebrow="Resources"
            title="The right bit starts with the right questions."
            lede="Short, practical reading for the decisions that come up before a purchase order does."
            actions={
              <ButtonLink href="/resources" variant="outline" size="lg">
                All resources
                <ArrowRight aria-hidden className="h-4 w-4" />
              </ButtonLink>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resources.slice(0, 6).map((article) => (
              <ResourceCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Final CTA */}
      <section className="on-dark relative overflow-hidden bg-navy py-20 text-warm-white md:py-28">
        <div aria-hidden className="absolute inset-0 texture-steel" />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(800px_400px_at_25%_20%,rgba(41,108,142,0.4),transparent_60%)]"
        />
        <Container className="relative">
          <div className="max-w-3xl">
            <Eyebrow onDark>Talk to Bitco</Eyebrow>
            <h2 className="display-1 mt-5 text-warm-white">
              Bring us the hole, the formation, or the problem.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-warm-white/75">
              You do not need the part number. You do not need the right
              terminology. Describe the work and we will do the narrowing.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/find-your-bit" variant="primary" size="xl">
                Ask Bitco AI
                <ArrowRight aria-hidden className="h-5 w-5" />
              </ButtonLink>
              <AnchorButton
                href={`tel:${site.phoneRaw}`}
                variant="outline-light"
                size="xl"
              >
                <Phone aria-hidden className="h-5 w-5" />
                Call a specialist
              </AnchorButton>
              <ButtonLink href="/quote" variant="ghost-light" size="xl">
                Request a quote
              </ButtonLink>
            </div>

            <div className="mt-10 flex flex-col gap-2 border-t border-white/12 pt-7 text-sm text-warm-white/68 sm:flex-row sm:items-center sm:gap-8">
              <PhoneLink
                location="home-final-cta"
                className="font-display text-lg font-bold text-warm-white"
              />
              <EmailLink
                location="home-final-cta"
                className="transition-colors hover:text-warm-white"
              />
              <span>
                {site.address.street}, {site.address.city}, {site.address.region}{" "}
                {site.address.postalCode}
              </span>
            </div>

            <p className="mt-8 text-[0.8125rem] text-warm-white/55">
              Prefer to look around first?{" "}
              <Link
                href="/about"
                className="underline underline-offset-4 hover:text-warm-white"
              >
                About Bitco
              </Link>{" "}
              ·{" "}
              <Link
                href="/contact"
                className="underline underline-offset-4 hover:text-warm-white"
              >
                Contact
              </Link>
            </p>
          </div>
        </Container>
      </section>

      <JsonLd data={faqJsonLd(homeFaq)} />
    </>
  );
}
