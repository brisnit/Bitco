import { ArrowRight, ClipboardList, Phone, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as React from "react";
import { FamilyCard } from "@/components/cards/taxonomy-cards";
import { PageHero } from "@/components/layout/page-hero";
import { AnchorButton, ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { applications } from "@/lib/data/applications";
import { familyBySlug } from "@/lib/data/families";
import { knowledgeProvider } from "@/lib/providers";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return applications.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const application = await knowledgeProvider.getApplication(slug);
  if (!application) return {};
  return pageMetadata({
    title: application.name,
    description: `${application.summary} Downhole tooling and specialist support from Bitco in ${site.address.city}, ${site.address.regionName}.`,
    path: `/applications/${application.slug}`,
    keywords: application.searchTerms,
  });
}

export default async function ApplicationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const application = await knowledgeProvider.getApplication(slug);
  if (!application) notFound();

  const families = application.relevantFamilies
    .map((f) => familyBySlug.get(f))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  const applicationFaq = [
    {
      question: `What does Bitco need to know for ${application.shortName.toLowerCase()} work?`,
      answer: application.infoWeNeed.join("; ") + ".",
    },
    {
      question: `Which tool families apply to ${application.shortName.toLowerCase()} drilling?`,
      answer:
        families.map((f) => f.name).join(", ") +
        ". Which one fits depends on hole size, formation and rig capability, confirmed by a specialist.",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Application"
        title={application.name}
        lede={application.summary}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Applications", path: "/applications" },
          { name: application.name, path: `/applications/${application.slug}` },
        ]}
        actions={
          <>
            <ButtonLink
              href={`/find-your-bit?q=${encodeURIComponent(`I'm doing ${application.shortName.toLowerCase()} work.`)}`}
              variant="primary"
              size="lg"
            >
              <Sparkles aria-hidden className="h-4 w-4" />
              Start an AI-guided request
            </ButtonLink>
            <ButtonLink href="/quote" variant="outline-light" size="lg">
              Request a quote
            </ButtonLink>
          </>
        }
      />

      {/* What matters */}
      <Section surface="warm" className="py-14 md:py-16">
        <Container>
          <SectionHeading
            eyebrow="What matters in this application"
            title="The three things that usually decide the tool."
          />
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {application.whatMatters.map((item, i) => (
              <article
                key={item.title}
                className="flex flex-col gap-3 border-t-2 border-orange bg-white p-6 shadow-plate"
              >
                <span aria-hidden className="font-display text-2xl font-extrabold text-navy/72">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg">{item.title}</h3>
                <p className="leading-relaxed text-navy/75">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Conditions + info we need */}
      <Section surface="cream" className="py-14 md:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="display-3">Common drilling conditions</h2>
              <p className="mt-3 leading-relaxed text-navy/75">
                What typically shows up in this work. If your ground is
                different, that is exactly the sort of thing worth telling a
                specialist.
              </p>
              <ul className="mt-6 flex flex-col gap-2.5">
                {application.commonConditions.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-3 rounded-sm border border-navy/12 bg-white px-4 py-3 text-[0.9375rem] text-navy/80"
                  >
                    <span aria-hidden className="mt-2.5 h-1 w-4 shrink-0 bg-orange" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="display-3">Information Bitco needs to help</h2>
              <p className="mt-3 leading-relaxed text-navy/75">
                Have these and a request usually resolves in one exchange
                instead of three.
              </p>
              <ol className="mt-6 flex flex-col gap-2.5">
                {application.infoWeNeed.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-sm border border-navy/12 bg-white px-4 py-3 text-[0.9375rem] text-navy/80"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-xs bg-navy font-display text-[0.6875rem] font-bold text-amber">
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/quote" variant="navy" size="lg">
                  <ClipboardList aria-hidden className="h-4 w-4" />
                  Start a quote request
                </ButtonLink>
                <AnchorButton
                  href={`tel:${site.phoneRaw}`}
                  variant="outline"
                  size="lg"
                >
                  <Phone aria-hidden className="h-4 w-4" />
                  {site.phone}
                </AnchorButton>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Field problems */}
      <Section surface="ink" className="py-14 md:py-16">
        <Container>
          <SectionHeading
            onDark
            eyebrow="Typical field problems"
            title="What crews in this work call about."
            lede="If one of these sounds familiar, the diagnosis mode in Bitco AI is built for exactly this conversation."
          />
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {application.fieldProblems.map((problem) => (
              <article
                key={problem.problem}
                className="flex flex-col gap-3 rounded-md border border-white/12 bg-white/[0.04] p-6"
              >
                <h3 className="text-lg text-warm-white">{problem.problem}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-warm-white/72">
                  {problem.discuss}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <ButtonLink
              href={`/find-your-bit?mode=diagnose&q=${encodeURIComponent(`I'm doing ${application.shortName.toLowerCase()} work and having a bit performance problem.`)}`}
              variant="primary"
              size="lg"
            >
              Diagnose a performance problem
              <ArrowRight aria-hidden className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* Relevant families */}
      <Section surface="warm" className="py-14 md:py-16">
        <Container>
          <SectionHeading
            eyebrow="Relevant bit families"
            title="Where the selection usually lands."
            lede="Which of these is right depends on hole size, formation and what your rig can deliver."
          />
          <div data-reveal-stagger className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {families.slice(0, 6).map((family) => (
              <FamilyCard key={family.slug} family={family} />
            ))}
          </div>

          <div className="mt-10 rounded-md border border-navy/12 bg-white p-6">
            <h3 className="font-display text-lg font-bold">Related tools</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {application.relatedTools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-sm border border-navy/16 px-3 py-2 text-[0.875rem] text-navy/75"
                >
                  {tool}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.875rem] text-navy/72">
              Looking for something not listed?{" "}
              <Link
                href="/custom-tools"
                className="font-medium text-orange-700 underline underline-offset-4"
              >
                Custom tooling
              </Link>{" "}
              covers what the catalog does not.
            </p>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Applications", path: "/applications" },
            {
              name: application.name,
              path: `/applications/${application.slug}`,
            },
          ]),
          faqJsonLd(applicationFaq),
        ]}
      />
    </>
  );
}
