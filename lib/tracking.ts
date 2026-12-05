import {
  hasAcceptedTracking,
  readCookieConsent,
  type CookieConsentPreferences,
} from "@/lib/cookieConsent";
import { event as gaEvent } from "@/lib/gtag";
import {
  customEvent as fbCustomEvent,
  event as fbEvent,
} from "@/lib/fpixel";

export type TrackingPayload = Record<
  string,
  string | number | boolean | null | undefined
>;

function currentPreferences(): CookieConsentPreferences {
  return readCookieConsent().preferences;
}

function canTrackAnalytics() {
  return currentPreferences().analytics;
}

function canTrackMarketing() {
  return currentPreferences().marketing;
}

/**
 * Fire a named funnel event to Google Analytics and/or Meta Pixel
 * based on the visitor's saved cookie preferences.
 */
export function trackFunnelEvent(
  eventName: string,
  payload: TrackingPayload = {},
  options?: {
    /** Meta standard event name (Lead, InitiateCheckout, Purchase, …) */
    metaStandard?: string;
    /** Also send a Meta custom event with `eventName` */
    metaCustom?: boolean;
  },
) {
  if (!hasAcceptedTracking(currentPreferences())) return;

  if (canTrackAnalytics()) {
    gaEvent(eventName, {
      event_category: "funnel",
      ...payload,
    });
  }

  if (canTrackMarketing()) {
    if (options?.metaStandard) {
      fbEvent(options.metaStandard, payload);
    }
    if (options?.metaCustom || !options?.metaStandard) {
      fbCustomEvent(eventName, payload);
    }
  }
}

/** Curriculum / brochure PDF download after lead form submit */
export function trackCurriculumDownload(payload: TrackingPayload = {}) {
  trackFunnelEvent(
    "curriculum_download",
    {
      content_name: "Gen AI Brochure / Curriculum",
      content_type: "brochure",
      ...payload,
    },
    { metaStandard: "Lead", metaCustom: true },
  );
}

/** Registration modal opened / pricing shown */
export function trackPaymentViewContent(payload: TrackingPayload = {}) {
  trackFunnelEvent(
    "payment_view_content",
    payload,
    { metaStandard: "ViewContent", metaCustom: true },
  );
}

/** User submitted details and Razorpay checkout is about to open */
export function trackPaymentInitiated(payload: TrackingPayload = {}) {
  trackFunnelEvent(
    "payment_initiated",
    payload,
    { metaStandard: "InitiateCheckout", metaCustom: true },
  );

  // Also count as a Lead when checkout starts with contact details.
  if (canTrackMarketing()) {
    fbEvent("Lead", payload);
  }
  if (canTrackAnalytics()) {
    gaEvent("generate_lead", {
      event_category: "funnel",
      ...payload,
    });
  }
}

/** Razorpay payment succeeded */
export function trackPaymentCompleted(payload: TrackingPayload = {}) {
  trackFunnelEvent(
    "payment_completed",
    payload,
    { metaStandard: "Purchase", metaCustom: true },
  );

  if (canTrackAnalytics()) {
    gaEvent("purchase", {
      event_category: "funnel",
      ...payload,
    });
  }
}

/** User closed Razorpay without paying */
export function trackPaymentCancelled(payload: TrackingPayload = {}) {
  trackFunnelEvent("payment_cancelled", payload, { metaCustom: true });
}

/** Razorpay reported a failed charge */
export function trackPaymentFailed(payload: TrackingPayload = {}) {
  trackFunnelEvent("payment_failed", payload, { metaCustom: true });
}
