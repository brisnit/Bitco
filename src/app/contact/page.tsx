import { Clock, Mail, MapPin, Phone, Siren, Sparkles } from "lucide-react";
import * as React from "react";
import { PageHero } from "@/components/layout/page-hero";
import { EmailLink, PhoneLink } from "@/components/layout/contact-links";
import { AnchorButton, ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import {
  JsonLd,
  breadcrumbJsonLd,
  localBusinessJsonLd,
  pageMetadata,
} from "@/lib/seo";
import { mailtoHref, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Reach Bitco in Bakersfield, California. Call 661.834.4348, email a drilling specialist, or send an organized request through Bitco AI.",
  path: "/contact",
  keywords: [
    "Bakersfield drill bit supplier contact",
    "Bitco drill bits phone",
    "downhole tools California contact",
  ],
});

const routes = [
  {
    icon: <Siren aria-hidden className="h-5 w-5" />,
    title: "Rig is down",
    body: "Call. A form will not get a bit on a truck faster than a person will.",
    action: "phone" as const,
  },
  {
    icon: <Sparkles aria-hidden className="h-5 w-5" />,
    title: "Not sure what you need",
    body: "Describe the hole, the ground, or the problem. Bitco AI organizes it into something a specialist can act on.",
    action: "ai" as const,
  },
  {
    icon: <Mail aria-hidden className="h-5 w-5" />,
    title: "Purchase order or documentation",
    body: "Email with the line items and any documentation requirements, or use the quote form for a structured record.",
    action: "email" as const,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to someone who knows the tooling."
        lede="Bakersfield, California. Phone, email, or an organized request — whichever suits how urgent it is."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
        actions={
          <>
            <AnchorButton
              href={`tel:${site.phoneRaw}`}
              variant="primary"
              size="lg"
            >
              <Phone aria-hidden className="h-4 w-4" />
              {site.phone}
            </AnchorButton>
            <ButtonLink href="/quote" variant="outline-light" size="lg">
              Request a quote
            </ButtonLink>
          </>
        }
      />

      <Section surface="warm" className="py-14 md:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div className="rounded-md border border-navy/12 bg-white p-7 shadow-plate">
              <h2 className="display-3">Bitco Inc.</h2>
              <address className="mt-6 flex flex-col gap-5 not-italic">
                <div className="flex items-start gap-3">
                  <MapPin
                    aria-hidden
                    className="mt-0.5 h-5 w-5 shrink-0 text-orange"
                  />
                  <div>
                    <p className="eyebrow mb-1 text-navy/72">Address</p>
                    <p className="text-[1.0625rem] leading-relaxed text-navy/80">
                      {site.address.street}
                      <br />
                      {site.address.city}, {site.address.region}{" "}
                      {site.address.postalCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    aria-hidden
                    className="mt-0.5 h-5 w-5 shrink-0 text-orange"
                  />
                  <div>
                    <p className="eyebrow mb-1 text-navy/72">Phone</p>
                    <PhoneLink
                      location="contact-page"
                      showIcon={false}
                      className="font-display text-2xl font-bold text-navy hover:text-orange-700"
                    />
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    aria-hidden
                    className="mt-0.5 h-5 w-5 shrink-0 text-orange"
                  />
                  <div>
                    <p className="eyebrow mb-1 text-navy/72">Email</p>
                    <EmailLink
                      location="contact-page"
                      showIcon={false}
                      className="text-[1.0625rem] font-medium text-navy/80 underline underline-offset-4 hover:text-orange-700"
                    >
                      Email a Bitco specialist
                    </EmailLink>
                    <p className="mt-1 text-[0.8125rem] leading-snug text-navy/72">
                      Opens your mail app with the subject line filled in.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    aria-hidden
                    className="mt-0.5 h-5 w-5 shrink-0 text-orange"
                  />
                  <div>
                    <p className="eyebrow mb-1 text-navy/72">Hours</p>
                    <p className="text-[0.9375rem] leading-relaxed text-navy/72">
                      Business hours are not published on this prototype. Bitco
                      should confirm hours and after-hours handling before
                      launch.
                    </p>
                  </div>
                </div>
              </address>
            </div>

            <div className="flex flex-col gap-5">
              <SectionHeading
                eyebrow="Pick the fastest route"
                title="Three ways in, depending on the situation."
              />
              <ul className="flex flex-col gap-4">
                {routes.map((route) => (
                  <li
                    key={route.title}
                    className="flex flex-col gap-3 rounded-md border border-navy/12 bg-white p-6 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-navy text-amber">
                        {route.icon}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold">
                          {route.title}
                        </h3>
                        <p className="mt-1 text-[0.875rem] leading-relaxed text-navy/75">
                          {route.body}
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0 sm:pl-4">
                      {route.action === "phone" ? (
                        <AnchorButton
                          href={`tel:${site.phoneRaw}`}
                          variant="primary"
                          size="md"
                        >
                          Call
                        </AnchorButton>
                      ) : route.action === "ai" ? (
                        <ButtonLink
                          href="/find-your-bit"
                          variant="outline"
                          size="md"
                        >
                          Ask Bitco AI
                        </ButtonLink>
                      ) : (
                        <AnchorButton
                          href={mailtoHref(
                            "Bitco enquiry — purchase order / documentation",
                          )}
                          variant="outline"
                          size="md"
                        >
                          Email
                        </AnchorButton>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <Notice kind="demo">
                No contact form on this page submits anywhere in the prototype.
                The quote request flow demonstrates the full capture and review
                experience.
              </Notice>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="navy" className="py-14 md:py-16">
        <Container>
          <div className="max-w-2xl">
            <h2 className="display-3 text-warm-white">
              Urgent tool request
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-warm-white/75">
              If the rig is waiting, say so up front. Urgent requests get
              flagged and routed for direct follow-up rather than sitting in a
              queue behind planning work.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/quote?urgent=1" variant="primary" size="lg">
                <Siren aria-hidden className="h-4 w-4" />
                Send an urgent request
              </ButtonLink>
              <AnchorButton
                href={`tel:${site.phoneRaw}`}
                variant="outline-light"
                size="lg"
              >
                <Phone aria-hidden className="h-4 w-4" />
                Call instead
              </AnchorButton>
            </div>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          localBusinessJsonLd(),
        ]}
      />
    </>
  );
}
