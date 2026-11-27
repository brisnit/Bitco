"use client";

import { usePathname } from "next/navigation";
import * as React from "react";

const SELECTOR = "[data-reveal], [data-reveal-stagger] > *";

/**
 * Lazy scroll reveal. Marks `[data-reveal]` elements, and each child of a
 * `[data-reveal-stagger]` container, with `is-revealed` once they enter the
 * viewport. All motion lives in globals.css; this only flips the class.
 *
 * Watches the DOM for elements that arrive later (client navigation, filter
 * results, AI console output) and reveals each element once.
 */
export function RevealObserver() {
  const pathname = usePathname();

  React.useEffect(() => {
    const root = document.documentElement;
    root.dataset.revealLive = "1";

    if (!("IntersectionObserver" in window)) {
      root.classList.remove("reveal-ready");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const scan = (scope: ParentNode) => {
      scope.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.classList.contains("is-revealed") || el.dataset.revealWatched) return;
        el.dataset.revealWatched = "1";
        io.observe(el);
      });
    };

    scan(document);

    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan(document);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}

/**
 * Runs before first paint: opts the page into reveal styles, and lifts them
 * after 3 s if the observer never mounted, so content can never stay hidden.
 */
export const revealBootScript = `(function(){var d=document.documentElement;d.classList.add('reveal-ready');setTimeout(function(){if(!d.dataset.revealLive){d.classList.remove('reveal-ready');}},3000);})();`;
