"use client";

import Link from "next/link";
import { useState } from "react";
import { useCookieConsent } from "./CookieConsentProvider";
import type { CookieConsentPreferences } from "@/lib/cookieConsent";
import "./cookie-consent.css";

export default function CookieBanner() {
  const {
    ready,
    decided,
    sessionDismissed,
    preferences,
    openPreferences,
    setOpenPreferences,
    acceptAll,
    rejectNonEssential,
    savePreferences,
  } = useCookieConsent();

  const [draft, setDraft] = useState<CookieConsentPreferences>(preferences);
  const [wasOpenPreferences, setWasOpenPreferences] = useState(openPreferences);

  // Sync draft when the preferences panel opens (footer Cookie Settings or Manage).
  if (openPreferences !== wasOpenPreferences) {
    setWasOpenPreferences(openPreferences);
    if (openPreferences) setDraft(preferences);
  }

  // Persist only after Accept. Reject hides for this visit; banner returns next visit.
  const visible =
    ready && ((!decided && !sessionDismissed) || openPreferences);

  if (!visible) return null;

  return (
    <section
      className="cookie-banner"
      role="region"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-desc"
    >
      <div className="cookie-banner-copy">
        <h2 id="cookie-banner-title">We use cookies</h2>
        <p id="cookie-banner-desc">
          We use cookies to understand visitors and measure key actions such as curriculum
          downloads and payment progress. Accept analytics/marketing cookies to help us
          improve LLM Axis.{" "}
          <Link href="/privacy-policy">Read our Privacy Policy</Link>.
        </p>
      </div>

      {openPreferences ? (
        <div className="cookie-prefs">
          <div className="cookie-pref-row">
            <div>
              <h3>Necessary</h3>
              <p>Required for basic site operation and security. Always on.</p>
            </div>
            <span className="cookie-pref-locked">Always on</span>
          </div>

          <div className="cookie-pref-row">
            <div>
              <h3>Analytics</h3>
              <p>Helps us understand traffic and improve pages (Google tag).</p>
            </div>
            <label className="cookie-pref-toggle">
              <input
                type="checkbox"
                aria-label="Allow analytics cookies"
                checked={draft.analytics}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    analytics: event.target.checked,
                  }))
                }
              />
              Allow
            </label>
          </div>

          <div className="cookie-pref-row">
            <div>
              <h3>Marketing</h3>
              <p>Used for ads and remarketing measurement (Meta Pixel).</p>
            </div>
            <label className="cookie-pref-toggle">
              <input
                type="checkbox"
                aria-label="Allow marketing cookies"
                checked={draft.marketing}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    marketing: event.target.checked,
                  }))
                }
              />
              Allow
            </label>
          </div>
        </div>
      ) : null}

      <div className="cookie-banner-actions">
        {openPreferences ? (
          <>
            <button
              type="button"
              className="cookie-banner-btn is-primary"
              onClick={() => savePreferences(draft)}
            >
              Save preferences
            </button>
            <button
              type="button"
              className="cookie-banner-btn is-secondary"
              onClick={acceptAll}
            >
              Accept all
            </button>
            <button
              type="button"
              className="cookie-banner-btn is-ghost"
              onClick={() => setOpenPreferences(false)}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="cookie-banner-btn is-primary"
              onClick={acceptAll}
            >
              Accept all
            </button>
            <button
              type="button"
              className="cookie-banner-btn is-secondary"
              onClick={rejectNonEssential}
            >
              Reject non-essential
            </button>
            <button
              type="button"
              className="cookie-banner-btn is-ghost"
              onClick={() => setOpenPreferences(true)}
            >
              Manage preferences
            </button>
          </>
        )}
      </div>
    </section>
  );
}
