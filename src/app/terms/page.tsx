import * as React from "react";
import { PageHero } from "@/components/layout/page-hero";
import { Notice } from "@/components/ui/notice";
import { Container, Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo";
import { AI_DISCLAIMER, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms",
  description:
    "Terms of use for the Bitco website prototype, including the limits of Bitco AI recommendations. Placeholder pending legal review.",
  path: "/terms",
});

const sections = [
  {
    heading: "What this page is",
    body: [
      "Placeholder terms prepared for a website prototype. They have not been reviewed by counsel and must be replaced with Bitco's own terms before launch.",
    ],
  },
  {
    heading: "Product information",
    body: [
      "Product families, specifications, sizes, conditions and availability statuses shown on this prototype are demonstration content. They do not reflect Bitco's actual inventory and must not be relied on for purchasing or operational decisions.",
      "Availability shown here is never a confirmed stock position. Only a Bitco specialist working from live inventory can confirm what is available.",
    ],
  },
  {
    heading: "Bitco AI",
    body: [
      AI_DISCLAIMER,
      "Bitco AI in this build is a deterministic rules engine, not a language model, and it is not connected to live inventory. It organizes a requirement and suggests candidate product families based on what you describe. It does not verify compatibility, confirm specifications, analyse uploaded images, or provide operating parameters.",
      "Nothing produced by Bitco AI is an engineering opinion, a warranty, or a guarantee of fitness for a particular purpose. Selection and use of downhole tooling remains the responsibility of the operator and any qualified person they engage.",
    ],
  },
  {
    heading: "Safe operation",
    body: [
      "Drilling is hazardous work. Nothing on this site should be treated as operating guidance. Weight on bit, rotary speed, torque, pressure, air volume and every other operating parameter depend on equipment and conditions that this site cannot see, and must be determined by qualified personnel on location.",
    ],
  },
  {
    heading: "Contact",
    body: [
      `Questions about these terms can go to ${site.phone}, or by email through the contact page.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms"
        lede="Placeholder terms for a prototype, including the stated limits of Bitco AI."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms" },
        ]}
      />
      <Section surface="warm" className="py-12 md:py-16">
        <Container>
          <div className="max-w-(--container-reading)">
            <Notice kind="verification" className="mb-8">
              Not legal advice and not finished terms. Bitco must supply or
              approve the final language.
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
