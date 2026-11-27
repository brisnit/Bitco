"use client";

import { ChevronDown, MapPin, Menu, Siren, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import { LogoLockup } from "@/components/art/logo";
import { EmailLink, PhoneLink } from "@/components/layout/contact-links";
import { ButtonLink } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { primaryNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);
  const [scrolled, setScrolled] = React.useState(false);
  const navRef = React.useRef<HTMLDivElement>(null);

  // Close everything on navigation — adjusted during render rather than in
  // an effect, so the menus never flash open on the new page.
  const [lastPath, setLastPath] = React.useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden border-b border-white/[0.06] bg-[#0b1119] text-warm-white/72 lg:block on-dark">
        <div className="container-shell flex h-10 items-center justify-between text-[0.8125rem]">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin aria-hidden className="h-3.5 w-3.5 text-orange" />
              {site.address.city}, {site.address.regionName}
            </span>
            <PhoneLink
              location="utility-bar"
              className="transition-colors hover:text-warm-white"
            />
            <EmailLink
              location="utility-bar"
              className="transition-colors hover:text-warm-white"
            />
          </div>
          <Link
            href="/quote?urgent=1"
            onClick={() => track("urgent_request_selected", { location: "utility-bar" })}
            className="flex items-center gap-2 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-amber transition-colors hover:text-white"
          >
            <Siren aria-hidden className="h-3.5 w-3.5" />
            Urgent tool request
          </Link>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "on-dark border-b bg-ink/95 backdrop-blur-md transition-shadow duration-200",
          scrolled ? "border-white/10 shadow-float" : "border-white/[0.06]",
        )}
      >
        <div
          ref={navRef}
          className="container-shell flex h-18 items-center justify-between gap-6 lg:h-22"
        >
          <LogoLockup variant="light" size={50} compact />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {primaryNav.map((item) => {
              const active = isActive(item.href);
              if (!item.children) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative px-3 py-2 font-display text-sm font-semibold tracking-[0.01em] transition-colors",
                      "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-orange after:transition-transform after:duration-200",
                      active
                        ? "text-white after:scale-x-100"
                        : "text-warm-white/72 after:scale-x-0 hover:text-white hover:after:scale-x-100",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              }
              const open = openMenu === item.label;
              return (
                <div key={item.href} className="relative">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`menu-${item.label}`}
                    onClick={() => setOpenMenu(open ? null : item.label)}
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 font-display text-sm font-semibold tracking-[0.01em] transition-colors",
                      active || open ? "text-white" : "text-warm-white/72 hover:text-white",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden
                      className={cn(
                        "h-4 w-4 transition-transform duration-150",
                        open && "rotate-180",
                      )}
                    />
                  </button>
                  {open ? (
                    <div
                      id={`menu-${item.label}`}
                      className="absolute left-0 top-full z-50 mt-3 w-88 border border-white/10 border-t-2 border-t-orange bg-charcoal p-2 shadow-float"
                    >
                      {item.description ? (
                        <p className="px-3 pb-2 pt-1.5 text-[0.8125rem] leading-snug text-warm-white/62">
                          {item.description}
                        </p>
                      ) : null}
                      <ul className="flex flex-col">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="flex flex-col gap-0.5 border-l-2 border-transparent px-3 py-2.5 transition-colors hover:border-orange hover:bg-white/[0.04]"
                            >
                              <span className="font-display text-sm font-semibold text-white">
                                {child.label}
                              </span>
                              {child.description ? (
                                <span className="text-[0.8125rem] leading-snug text-warm-white/60">
                                  {child.description}
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink
              href="/quote"
              variant="outline-light"
              size="md"
              className="hidden xl:inline-flex"
            >
              Request a Quote
            </ButtonLink>
            <ButtonLink
              href="/find-your-bit"
              variant="primary"
              size="md"
              className="hidden sm:inline-flex"
              onClick={() =>
                track("ai_conversation_started", { location: "header" })
              }
            >
              <Sparkles aria-hidden className="h-4 w-4" />
              Ask Bitco AI
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="flex h-12 w-12 items-center justify-center rounded-sm border border-white/25 text-warm-white lg:hidden"
            >
              <Menu aria-hidden className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </div>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}

function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const panelRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (open) {
      // Move focus into the panel so keyboard users land in the right place.
      const timer = window.setTimeout(() => {
        panelRef.current?.querySelector<HTMLElement>("button, a")?.focus();
      }, 30);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Site menu">
      <div
        className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div
        ref={panelRef}
        id="mobile-nav"
        className="on-dark absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ink text-warm-white shadow-float"
      >
        <div className="flex h-18 shrink-0 items-center justify-between border-b border-white/10 px-5">
          <LogoLockup variant="light" size={40} />
          <button
            type="button"
            onClick={onClose}
            className="flex h-12 w-12 items-center justify-center rounded-sm border border-white/25"
          >
            <X aria-hidden className="h-6 w-6" />
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6">
          <div className="flex flex-col gap-3">
            <ButtonLink
              href="/find-your-bit"
              variant="primary"
              size="lg"
              block
              onClick={() => {
                track("ai_conversation_started", { location: "mobile-nav" });
                onClose();
              }}
            >
              <Sparkles aria-hidden className="h-5 w-5" />
              Ask Bitco AI
            </ButtonLink>
            <ButtonLink
              href="/quote"
              variant="outline-light"
              size="lg"
              block
              onClick={onClose}
            >
              Request a Quote
            </ButtonLink>
          </div>

          <nav aria-label="Mobile" className="mt-8">
            <ul className="flex flex-col">
              {primaryNav.map((item) => (
                <li key={item.href} className="border-b border-white/10">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between py-4 font-display text-xl font-bold [font-stretch:85%]"
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <ul className="-mt-1 flex flex-wrap gap-2 pb-4">
                      {item.children.slice(1, 7).map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={onClose}
                            className="inline-flex rounded-sm border border-white/18 px-3 py-2 text-[0.8125rem] text-warm-white/78"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 flex flex-col gap-3 border-t-2 border-orange bg-charcoal p-5">
            <p className="eyebrow text-cyan">Talk to a person</p>
            <PhoneLink
              location="mobile-nav"
              className="font-display text-xl font-bold text-warm-white"
            />
            <EmailLink
              location="mobile-nav"
              className="text-sm text-warm-white/75"
            />
            <Link
              href="/quote?urgent=1"
              onClick={() => {
                track("urgent_request_selected", { location: "mobile-nav" });
                onClose();
              }}
              className="mt-1 inline-flex items-center gap-2 font-display text-sm font-bold text-amber"
            >
              <Siren aria-hidden className="h-4 w-4" />
              Urgent tool request
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
