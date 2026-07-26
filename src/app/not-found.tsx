import { Phone, Sparkles } from "lucide-react";
import * as React from "react";
import { AnchorButton, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy py-24 text-warm-white md:py-32">
      <div aria-hidden className="absolute inset-0 texture-steel" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(700px_360px_at_30%_10%,rgba(41,108,142,0.4),transparent_62%)]"
      />
      <Container className="relative">
        <div className="max-w-2xl">
          <p className="eyebrow text-cyan">404</p>
          <h1 className="display-2 mt-4 text-warm-white">
            That page is not in the rack.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-warm-white/75">
            The link is broken or the page moved. If you were looking for a
            specific tool, describing the job is usually faster than hunting for
            the right page.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/find-your-bit" variant="primary" size="lg">
              <Sparkles aria-hidden className="h-4 w-4" />
              Ask Bitco AI
            </ButtonLink>
            <ButtonLink href="/products" variant="outline-light" size="lg">
              Browse products
            </ButtonLink>
            <AnchorButton
              href={`tel:${site.phoneRaw}`}
              variant="ghost-light"
              size="lg"
            >
              <Phone aria-hidden className="h-4 w-4" />
              {site.phone}
            </AnchorButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
