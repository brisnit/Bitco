import { MapPin, Siren } from "lucide-react";
import Link from "next/link";
import * as React from "react";
import { BitcoLogo } from "@/components/art/logo";
import { EmailLink, PhoneLink } from "@/components/layout/contact-links";
import { footerNav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden border-t-2 border-orange bg-ink text-warm-white">
      <div aria-hidden className="absolute inset-0 texture-steel" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(900px_420px_at_100%_0%,rgba(149,107,77,0.16),transparent_60%),radial-gradient(800px_420px_at_0%_100%,rgba(59,91,143,0.22),transparent_60%)]"
      />
      <div className="container-shell relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,2fr)]">
          {/* Identity + contact */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-5">
              <BitcoLogo variant="light" height={76} />
              <p className="font-display text-[0.75rem] font-normal uppercase leading-[1.7] tracking-[0.33em] text-warm-white/80">
                Downhole Drilling Solutions
              </p>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-warm-white/68">
              {site.supportingLine}
            </p>

            <address className="flex flex-col gap-3 not-italic text-sm">
              <span className="flex items-start gap-2.5 text-warm-white/75">
                <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                <span>
                  {site.legalName}
                  <br />
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.region}{" "}
                  {site.address.postalCode}
                </span>
              </span>
              <PhoneLink
                location="footer"
                className="font-display text-xl font-bold text-warm-white transition-colors hover:text-amber"
              />
              <EmailLink
                location="footer"
                className="text-warm-white/75 transition-colors hover:text-warm-white"
              />
            </address>

            <Link
              href="/quote?urgent=1"
              className="inline-flex w-fit items-center gap-2 rounded-sm border border-amber/45 px-4 py-2.5 font-display text-sm font-bold text-amber transition-colors hover:border-orange hover:bg-orange hover:text-ink"
            >
              <Siren aria-hidden className="h-4 w-4" />
              Urgent tool request
            </Link>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(footerNav).map(([group, links]) => (
              <nav key={group} aria-label={group}>
                <h2 className="eyebrow mb-5 border-b border-white/10 pb-3 text-cyan">{group}</h2>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-warm-white/72 transition-colors hover:text-warm-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-[0.8125rem] text-warm-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="max-w-2xl md:text-right">
            Product families, service offerings and availability shown on this
            site are demonstration content pending confirmation by Bitco.
          </p>
        </div>
      </div>
    </footer>
  );
}
