"use client";

import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import { AiPromptField, PromptChips } from "@/components/ai/prompt-field";
import { track } from "@/lib/analytics";
import { site } from "@/lib/site";

/**
 * Home hero — the digital expression of the approved v7.7.3 backdrop.
 *
 * Desktop: editorial split. Bitco AI intake on the left over the dark side of
 * the room; an art-directed composition of approved tools on the lit right.
 * Mobile: headline, AI input and actions first; photography follows.
 *
 * The composition (`/scenes/hero-tools-*.webp`) is a new arrangement of the
 * approved product assets on the approved floor plate — related to the
 * backdrop, not a reproduction of it.
 */
export function HomeHero() {
  const [draft, setDraft] = React.useState("");

  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink text-warm-white">
      {/* Desktop scene */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden overflow-hidden lg:block">
        <Image
          src="/scenes/hero-tools-wide.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="hero-scene object-cover object-[100%_62%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b1119_0%,rgba(11,17,25,0.94)_30%,rgba(11,17,25,0.55)_48%,rgba(11,17,25,0)_64%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,transparent,#101722)]" />
      </div>

      {/* Small-screen atmosphere (no tools behind the copy) */}
      <div aria-hidden className="absolute inset-0 -z-10 surface-atmos lg:hidden" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(16,23,34,0.55),#101722_85%)] lg:hidden"
      />

      <div className="container-shell relative pb-10 pt-12 md:pt-16 lg:flex lg:min-h-[min(54rem,calc(100svh-7.5rem))] lg:flex-col lg:justify-center lg:py-20">
        <div className="max-w-[40rem]">
          <p className="hero-in eyebrow flex items-center gap-3 text-cyan">
            <span aria-hidden className="reveal-rule inline-block h-0.5 w-8 bg-orange" />
            {site.tagline}
          </p>

          <h1 className="hero-in display-1 mt-6 text-white" style={{ "--d": 1 } as React.CSSProperties}>
            Tell Us What You&rsquo;re Drilling.
          </h1>

          <p
            style={{ "--d": 2 } as React.CSSProperties}
            className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-warm-white/78 md:text-xl"
          >
            Describe the formation, hole size, rig, or problem. Bitco AI will
            help organize your requirements and connect you with the right
            downhole tooling — then a specialist confirms it.
          </p>

          {/* Bitco AI intake — framed like an engineering console */}
          <div
            style={{ "--d": 3 } as React.CSSProperties}
            className="hero-in mt-9 border border-white/12 border-t-2 border-t-orange bg-[#0d141f]/85 p-4 shadow-float backdrop-blur-sm md:p-5">
            <AiPromptField
              source="home-hero"
              value={draft}
              onValueChange={setDraft}
              label="What are you drilling?"
              placeholder='e.g. 17-1/2" hole, hard abrasive formation, current bit wearing too fast'
            />

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="eyebrow mb-3 text-warm-white/60">
                Or start from a real one
              </p>
              <PromptChips limit={5} onSelect={(prompt) => setDraft(prompt)} />
            </div>
          </div>

          <div
            style={{ "--d": 4 } as React.CSSProperties}
            className="hero-in mt-8 flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-warm-white/85 underline-offset-4 hover:text-white hover:underline"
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
      </div>

      {/* Small-screen product composition, after the actions */}
      <div data-reveal="fade" className="relative aspect-[16/10] w-full lg:hidden">
        <Image
          src="/scenes/hero-tools-compact.webp"
          alt="BITCO PDC bit, hole opener and tricone bits on a workshop floor"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-16 bg-[linear-gradient(180deg,#101722,transparent)]"
        />
      </div>

      {/* West Coast inventory statement — anchored to the floor line */}
      <div className="relative border-t border-white/10 bg-ink/80 backdrop-blur-sm">
        <div className="container-shell flex flex-col gap-3 py-6 md:flex-row md:items-center md:justify-between">
          <p
            data-reveal
            className="max-w-2xl border-l-2 border-orange pl-5 font-display text-base font-semibold leading-relaxed text-warm-white/88 [font-stretch:92%] md:text-lg">
            {site.supportingLine}
          </p>
          <p className="eyebrow pl-5 text-warm-white/55 md:pl-0">
            {site.address.city}, {site.address.regionName}
          </p>
        </div>
      </div>
    </section>
  );
}
