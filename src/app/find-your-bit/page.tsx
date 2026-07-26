import { ClipboardList, MessageSquareText, ShieldCheck } from "lucide-react";
import * as React from "react";
import { AiConsole } from "@/components/ai/console";
import { Notice } from "@/components/ui/notice";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Find Your Bit — Ask Bitco AI",
  description:
    "Describe the hole, the formation, the rig or the problem. Bitco AI organizes the requirement and connects you with a drilling specialist who confirms fit and availability.",
  path: "/find-your-bit",
  keywords: [
    "drill bit selection help",
    "which drill bit do I need",
    "downhole tool selection",
    "drill bit recommendation",
  ],
});

const nextSteps = [
  {
    icon: <MessageSquareText aria-hidden className="h-5 w-5" />,
    title: "Answer only what you know",
    body: "Missing details are listed rather than guessed at. Partial information still produces a useful request.",
  },
  {
    icon: <ClipboardList aria-hidden className="h-5 w-5" />,
    title: "Everything is captured",
    body: "The Job Profile, the candidate families and the full conversation travel with your request.",
  },
  {
    icon: <ShieldCheck aria-hidden className="h-5 w-5" />,
    title: "A person confirms it",
    body: "Bitco AI never confirms fit, compatibility or stock. A specialist verifies before anything is quoted.",
  },
];

export default function FindYourBitPage() {
  return (
    <>
      <React.Suspense fallback={<ConsoleFallback />}>
        <AiConsole />
      </React.Suspense>

      <Section surface="warm" className="py-14 md:py-16">
        <Container>
          <SectionHeading
            eyebrow="What happens with what you type"
            title="Bitco AI organizes the requirement. Bitco specialists confirm the solution."
          />
          <ul className="mt-9 grid gap-5 md:grid-cols-3">
            {nextSteps.map((step) => (
              <li
                key={step.title}
                className="flex flex-col gap-3 rounded-md border border-navy/12 bg-white p-6 shadow-plate"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-navy text-amber">
                  {step.icon}
                </span>
                <h3 className="text-lg">{step.title}</h3>
                <p className="text-sm leading-relaxed text-navy/75">
                  {step.body}
                </p>
              </li>
            ))}
          </ul>

          <Notice kind="info" className="mt-8">
            This build runs a deterministic rules engine rather than a hosted
            language model, and it is not connected to live inventory. It will
            not analyse an uploaded photo, quote a price, confirm stock, or
            give operating parameters.
          </Notice>
        </Container>
      </Section>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Find Your Bit", path: "/find-your-bit" },
        ])}
      />
    </>
  );
}

function ConsoleFallback() {
  return (
    <div className="on-dark bg-navy py-16 text-warm-white">
      <Container>
        <p className="eyebrow text-cyan">Bitco AI</p>
        <h1 className="display-3 mt-2 text-warm-white">
          Tell us what you&rsquo;re drilling.
        </h1>
        <p className="mt-3 text-warm-white/68">Loading the assistant…</p>
      </Container>
    </div>
  );
}
