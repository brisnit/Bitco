/**
 * ANALYTICS HOOKS
 *
 * Every tracked interaction goes through `track()`. In this prototype the
 * events are pushed to `window.dataLayer` when it exists and logged in
 * development, so you can watch the funnel without wiring a vendor.
 *
 * To connect a real destination (GA4, Segment, PostHog, Vercel Analytics),
 * implement `sendToVendor` — nothing else in the app needs to change.
 */

export type AnalyticsEvent =
  | "ai_conversation_started"
  | "ai_prompt_chip_selected"
  | "ai_mode_selected"
  | "ai_question_answered"
  | "ai_recommendation_viewed"
  | "ai_request_prepared"
  | "product_filter_used"
  | "product_viewed"
  | "quote_started"
  | "quote_step_completed"
  | "quote_submitted"
  | "phone_clicked"
  | "email_clicked"
  | "urgent_request_selected"
  | "file_uploaded"
  | "specialist_contact_requested"
  | "resource_opened";

export interface AnalyticsPayload {
  [key: string]: string | number | boolean | undefined | null;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    __bitcoEvents?: { event: AnalyticsEvent; payload: AnalyticsPayload }[];
  }
}

function sendToVendor(event: AnalyticsEvent, payload: AnalyticsPayload) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...payload });
}

export function track(event: AnalyticsEvent, payload: AnalyticsPayload = {}) {
  if (typeof window === "undefined") return;

  // Kept in-memory so the prototype can be demonstrated without a vendor.
  window.__bitcoEvents = window.__bitcoEvents ?? [];
  window.__bitcoEvents.push({ event, payload });

  if (process.env.NODE_ENV !== "production") {
    console.debug(`[analytics] ${event}`, payload);
  }

  sendToVendor(event, payload);
}
