"use client";

import { ArrowRight, CircleHelp, Phone, TriangleAlert } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { BitFigure } from "@/components/art/bit-figure";
import { AvailabilityBadge, MatchBadge } from "@/components/ui/badge";
import { SpecTable } from "@/components/ui/spec-table";
import { track } from "@/lib/analytics";
import { familyBySlug } from "@/lib/data/families";
import { matchLabelHelp, slotLabels } from "@/lib/data/labels";
import { productById } from "@/lib/data/products";
import { site } from "@/lib/site";
import type { Recommendation } from "@/lib/types";

export function RecommendationCard({
  recommendation: rec,
  onRequest,
}: {
  recommendation: Recommendation;
  onRequest: () => void;
}) {
  const family = familyBySlug.get(rec.family);
  const examples = rec.exampleProductIds
    .map((id) => productById.get(id))
    .filter(Boolean);

  return (
    <article className="overflow-hidden rounded-md border border-white/14 bg-white/[0.045]">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 bg-white/[0.03] p-5">
        <div className="flex min-w-0 items-start gap-4">
          {family ? (
            <div className="hidden h-16 w-16 shrink-0 rounded-sm bg-navy p-1.5 sm:block">
              <BitFigure kind={family.art} seed={rec.score} tone="dark" />
            </div>
          ) : null}
          <div className="flex min-w-0 flex-col gap-1.5">
            <p className="eyebrow text-cyan">{rec.familyName}</p>
            <h3 className="text-xl text-warm-white">{rec.headline}</h3>
          </div>
        </div>
        <div className="flex flex-col items-start gap-2">
          <MatchBadge label={rec.label} onDark />
        </div>
      </div>

      <p className="border-b border-white/10 px-5 py-3 text-[0.8125rem] leading-relaxed text-warm-white/62">
        {matchLabelHelp[rec.label]}
      </p>

      <div className="grid gap-6 p-5 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <section>
            <h4 className="eyebrow mb-2.5 text-warm-white/55">Why it may fit</h4>
            <ul className="flex flex-col gap-2">
              {rec.whyItMayFit.map((reason) => (
                <li
                  key={reason}
                  className="flex gap-2.5 text-[0.875rem] leading-relaxed text-warm-white/85"
                >
                  <span aria-hidden className="mt-2 h-1 w-3 shrink-0 bg-orange" />
                  {reason}
                </li>
              ))}
            </ul>
          </section>

          {rec.assumptions.length ? (
            <section>
              <h4 className="eyebrow mb-2.5 flex items-center gap-2 text-warm-white/55">
                <TriangleAlert aria-hidden className="h-3.5 w-3.5 text-amber" />
                Assumptions made
              </h4>
              <ul className="flex flex-col gap-2">
                {rec.assumptions.map((a) => (
                  <li
                    key={a}
                    className="text-[0.8125rem] leading-relaxed text-warm-white/68"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {rec.missingInformation.length ? (
            <section>
              <h4 className="eyebrow mb-2.5 flex items-center gap-2 text-warm-white/55">
                <CircleHelp aria-hidden className="h-3.5 w-3.5 text-cyan" />
                Still missing
              </h4>
              <ul className="flex flex-wrap gap-2">
                {rec.missingInformation.map((slot) => (
                  <li
                    key={slot}
                    className="rounded-sm border border-cyan/30 bg-cyan/[0.08] px-2.5 py-1 text-[0.75rem] font-medium text-cyan"
                  >
                    {slotLabels[slot]}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <div className="flex flex-col gap-5">
          <section>
            <h4 className="eyebrow mb-2.5 text-warm-white/55">
              Suggested specifications
            </h4>
            <SpecTable rows={rec.suggestedSpecs} onDark dense />
          </section>

          <section>
            <h4 className="eyebrow mb-2.5 text-warm-white/55">Availability</h4>
            <AvailabilityBadge status={rec.availability} onDark />
            <p className="mt-2 text-[0.8125rem] leading-relaxed text-warm-white/65">
              {rec.availabilityNote}
            </p>
          </section>

          {examples.length ? (
            <section>
              <h4 className="eyebrow mb-2.5 text-warm-white/55">
                Example records in this family
              </h4>
              <ul className="flex flex-col gap-1.5">
                {examples.map((p) =>
                  p ? (
                    <li key={p.id}>
                      <Link
                        href={`/products/${p.family}/${p.slug}`}
                        onClick={() =>
                          track("product_viewed", {
                            id: p.id,
                            from: "ai-recommendation",
                          })
                        }
                        className="inline-flex items-center gap-1.5 text-[0.875rem] text-cyan underline-offset-4 hover:underline"
                      >
                        {p.name}
                        <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ) : null,
                )}
              </ul>
            </section>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap gap-3 border-t border-white/10 bg-white/[0.03] p-5">
        <button
          type="button"
          onClick={onRequest}
          className="inline-flex h-12 items-center gap-2 rounded-sm bg-orange px-5 font-display text-sm font-bold text-ink transition-colors hover:bg-orange-600 hover:text-white"
        >
          Request confirmation
          <ArrowRight aria-hidden className="h-4 w-4" />
        </button>
        <a
          href={`tel:${site.phoneRaw}`}
          onClick={() =>
            track("specialist_contact_requested", {
              family: rec.family,
              method: "phone",
            })
          }
          className="inline-flex h-12 items-center gap-2 rounded-sm border-2 border-white/25 px-5 font-display text-sm font-bold text-warm-white transition-colors hover:border-white/55"
        >
          <Phone aria-hidden className="h-4 w-4" />
          Talk to a Bitco specialist
        </a>
        {family ? (
          <Link
            href={`/products/${family.slug}`}
            className="inline-flex h-12 items-center gap-2 px-2 font-display text-sm font-bold text-cyan hover:text-warm-white"
          >
            Explore {family.name}
          </Link>
        ) : null}
      </div>
    </article>
  );
}
