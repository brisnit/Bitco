"use client";

import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { AiPromptField, PromptChips } from "@/components/ai/prompt-field";
import { GridBackdrop, HeroComposition } from "@/components/art/backdrop";
import { track } from "@/lib/analytics";
import { site } from "@/lib/site";

export function HomeHero() {
  const [draft, setDraft] = React.useState("");

  return (
    <section className="on-dark relative overflow-hidden bg-navy text-warm-white">
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(155deg,#032641_0%,#0b1d2c_46%,#0b0d10_100%)]"
      />
      <GridBackdrop />
      <div aria-hidden className="absolute inset-0 texture-steel" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(900px_500px_at_78%_28%,rgba(255,97,0,0.12),transparent_62%)]"
      />

      {/* Large schematic — decorative, hidden from assistive tech. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/2 hidden h-[46rem] w-[46rem] -translate-y-1/2 opacity-45 lg:block xl:-right-20 xl:opacity-55"
      >
        <HeroComposition />
      </div>

      <div className="container-shell relative py-14 md:py-20 lg:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow flex items-center gap-2.5 text-cyan">
            <span aria-hidden className="inline-block h-px w-8 bg-cyan/60" />
            {site.tagline}
          </p>

          <h1 className="display-1 mt-5 text-warm-white">
            Tell Us What You&rsquo;re Drilling.
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-warm-white/75 md:text-xl">
            Describe the formation, hole size, rig, or problem. Bitco AI will
            help organize your requirements and connect you with the right
            downhole tooling — then a specialist confirms it.
          </p>

          <div className="mt-8 max-w-2xl">
            <AiPromptField
              source="home-hero"
              value={draft}
              onValueChange={setDraft}
              label="What are you drilling?"
              placeholder='e.g. 17-1/2" hole, hard abrasive formation, current bit wearing too fast'
            />
          </div>

          <div className="mt-6 max-w-2xl">
            <p className="eyebrow mb-3 text-warm-white/55">
              Or start from a real one
            </p>
            <PromptChips
              limit={5}
              onSelect={(prompt) => setDraft(prompt)}
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-warm-white/80 underline-offset-4 hover:text-warm-white hover:underline"
            >
              Browse the catalog instead
              <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <a
              href={`tel:${site.phoneRaw}`}
              onClick={() => track("phone_clicked", { location: "home-hero" })}
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-amber underline-offset-4 hover:underline"
            >
              <Phone aria-hidden className="h-4 w-4" />
              {site.phone}
            </a>
          </div>
        </div>

        <p className="relative mt-14 max-w-xl border-l-2 border-orange pl-5 font-display text-base font-semibold leading-relaxed text-warm-white/80 md:text-lg lg:mt-20">
          {site.supportingLine}
        </p>
      </div>
    </section>
  );
}
