import * as React from "react";
import { PageHero } from "@/components/layout/page-hero";
import { Notice } from "@/components/ui/notice";
import { Container, Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy",
  description:
    "How Bitco handles information submitted through this site. Placeholder policy pending legal review.",
  path: "/privacy",
});

const sections = [
  {
    heading: "What this page is",
    body: [
      "This is placeholder policy text prepared for a website prototype. It has not been reviewed by counsel and must be replaced with Bitco's own privacy policy before the site goes live.",
    ],
  },
  {
    heading: "Information collected in this prototype",
    body: [
      "The prototype runs entirely in your browser. Quote requests, Bitco AI conversations and uploaded files are held in your browser session only and are not transmitted to Bitco or to any third party.",
      "Draft conversations and form entries are stored in session storage so a page reload does not lose your input. Closing the browser tab clears them.",
    ],
  },
  {
    heading: "What a live deployment would collect",
    body: [
      "On a production site, information you submit through a quote request or a Bitco AI conversation would be sent to Bitco so a specialist can respond. That would typically include your name, company, contact details, the technical description of your job, any files you attach, and the conversation transcript.",
      "A production deployment would also use analytics to understand how the site is used. The specific vendor, retention period and cookie behavior must be documented here before launch.",
    ],
  },
  {
    heading: "Contact",
    body: [
      `Questions about privacy can go to ${site.phone}, or by email through the contact page. Postal mail: ${site.legalName}, ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy"
        lede="Placeholder policy for a prototype. Requires legal review before publication."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ]}
      />
      <Section surface="warm" className="py-12 md:py-16">
        <Container>
          <div className="max-w-(--container-reading)">
            <Notice kind="verification" className="mb-8">
              Not legal advice and not a finished policy. Bitco must supply or
              approve the final privacy policy.
            </Notice>
            {sections.map((section) => (
              <section key={section.heading} className="mb-8">
                <h2 className="text-2xl">{section.heading}</h2>
                {section.body.map((p) => (
                  <p
                    key={p.slice(0, 40)}
                    className="mt-4 text-[1.0625rem] leading-relaxed text-navy/80"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
