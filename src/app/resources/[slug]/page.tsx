import { ArrowLeft, ArrowRight, Clock, Phone, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as React from "react";
import { PageHero } from "@/components/layout/page-hero";
import { Badge } from "@/components/ui/badge";
import { AnchorButton, ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { Container, Section } from "@/components/ui/section";
import { resources } from "@/lib/data/resources";
import { knowledgeProvider } from "@/lib/providers";
import {
  JsonLd,
  articleJsonLd,
  breadcrumbJsonLd,
  pageMetadata,
} from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await knowledgeProvider.getResource(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.summary,
    path: `/resources/${article.slug}`,
  });
}

export default async function ResourceArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await knowledgeProvider.getResource(slug);
  if (!article) notFound();

  const related = article.related
    .map((r) => resources.find((a) => a.slug === r))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        lede={article.summary}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: article.title, path: `/resources/${article.slug}` },
        ]}
      />

      <Section surface="warm" className="py-12 md:py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <article className="max-w-(--container-reading)">
              <div className="mb-8 flex flex-wrap items-center gap-3 border-b border-navy/12 pb-6">
                <Badge tone="neutral">{article.category}</Badge>
                <span className="flex items-center gap-1.5 text-[0.8125rem] text-navy/72">
                  <Clock aria-hidden className="h-3.5 w-3.5" />
                  {article.readMinutes} minute read
                </span>
              </div>

              {article.sections.map((section) => (
                <section key={section.heading} className="mb-9">
                  <h2 className="text-2xl">{section.heading}</h2>
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="mt-4 text-[1.0625rem] leading-relaxed text-navy/80"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.list ? (
                    <ul className="mt-5 flex flex-col gap-3">
                      {section.list.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-[1.0625rem] leading-relaxed text-navy/80"
                        >
                          <span
                            aria-hidden
                            className="mt-3 h-1 w-4 shrink-0 bg-orange"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}

              <Notice kind="verification" className="mt-10">
                Written from general industry practice for this prototype.
                Nothing here is an engineering guarantee, and it does not
                replace review of your specific equipment and conditions by a
                qualified person.
              </Notice>

              <div className="mt-10 border-t border-navy/12 pt-8">
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-2 font-display text-sm font-bold text-navy/75 hover:text-orange-700"
                >
                  <ArrowLeft aria-hidden className="h-4 w-4" />
                  All resources
                </Link>
              </div>
            </article>

            <aside className="flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
              <div className="rounded-md border border-navy/12 bg-white p-6 shadow-plate">
                <h2 className="font-display text-base font-bold">
                  Have a hole in front of you?
                </h2>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-navy/72">
                  Reading is useful. Describing the actual job is faster.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <ButtonLink
                    href="/find-your-bit"
                    variant="primary"
                    size="md"
                    block
                  >
                    <Sparkles aria-hidden className="h-4 w-4" />
                    Ask Bitco AI
                  </ButtonLink>
                  <AnchorButton
                    href={`tel:${site.phoneRaw}`}
                    variant="outline"
                    size="md"
                    block
                  >
                    <Phone aria-hidden className="h-4 w-4" />
                    {site.phone}
                  </AnchorButton>
                </div>
              </div>

              {related.length ? (
                <div className="rounded-md border border-navy/12 bg-white p-6">
                  <h2 className="eyebrow mb-3 text-navy/72">Related reading</h2>
                  <ul className="flex flex-col gap-3">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link
                          href={`/resources/${r.slug}`}
                          className="group flex flex-col gap-1"
                        >
                          <span className="font-display text-[0.9375rem] font-bold leading-snug text-navy group-hover:text-orange-700">
                            {r.title}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[0.8125rem] text-navy/72">
                            {r.readMinutes} min
                            <ArrowRight aria-hidden className="h-3 w-3" />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: article.title, path: `/resources/${article.slug}` },
          ]),
          articleJsonLd({
            title: article.title,
            description: article.summary,
            path: `/resources/${article.slug}`,
            updated: article.updated,
          }),
        ]}
      />
    </>
  );
}
