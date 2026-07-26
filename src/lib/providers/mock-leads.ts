import type { LeadRequest, LeadResult } from "@/lib/types";
import type { LeadProvider } from "./types";

/**
 * MOCK LEAD PROVIDER
 *
 * Produces a realistic confirmation without sending anything anywhere.
 * Nothing leaves the browser. Replace with a route handler that writes to a
 * CRM and triggers an email notification — see docs/INTEGRATION.md.
 */

const DRAFT_PREFIX = "bitco:draft:";

/** Reference format: BQ-YYMMDD-XXXX. Sequence is per session. */
let sequence = 1000;

function makeReference(now: Date): string {
  sequence += 1;
  const y = String(now.getFullYear()).slice(2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `BQ-${y}${m}${d}-${sequence}`;
}

function hasStorage(): boolean {
  return typeof window !== "undefined" && "sessionStorage" in window;
}

export const mockLeadProvider: LeadProvider = {
  id: "mock-leads",

  async submit(request: LeadRequest): Promise<LeadResult> {
    // Simulated network latency so the submitting state is visible.
    await new Promise((resolve) => setTimeout(resolve, 650));

    const now = new Date();
    const urgent = request.urgent;

    if (process.env.NODE_ENV !== "production") {
      // Useful while wiring a real CRM: shows the exact payload shape.
      console.info("[mock-leads] request captured", request);
    }

    return {
      ok: true,
      reference: makeReference(now),
      receivedAt: now.toISOString(),
      routedTo: urgent ? "urgent-desk" : "specialist-queue",
      message: urgent
        ? "Marked urgent. A specialist will follow up by phone. If the rig is down, call 661.834.4348 now rather than waiting on this request."
        : "Received. A Bitco specialist will review the requirement and confirm fit and availability.",
    };
  },

  saveDraft(key, value) {
    if (!hasStorage()) return;
    try {
      window.sessionStorage.setItem(
        DRAFT_PREFIX + key,
        JSON.stringify({ savedAt: Date.now(), value }),
      );
    } catch {
      // Private browsing or quota — drafts are a convenience, not a contract.
    }
  },

  loadDraft<T>(key: string): T | null {
    if (!hasStorage()) return null;
    try {
      const raw = window.sessionStorage.getItem(DRAFT_PREFIX + key);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as { savedAt: number; value: T };
      return parsed.value ?? null;
    } catch {
      return null;
    }
  },

  clearDraft(key) {
    if (!hasStorage()) return;
    try {
      window.sessionStorage.removeItem(DRAFT_PREFIX + key);
    } catch {
      // no-op
    }
  },
};
