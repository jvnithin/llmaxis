export const COOKIE_CONSENT_STORAGE_KEY = "llmaxis_cookie_consent_v1";
export const COOKIE_BANNER_SESSION_DISMISS_KEY =
  "llmaxis_cookie_banner_dismissed_session";

export type CookieConsentPreferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

export type CookieConsentState = {
  decided: boolean;
  preferences: CookieConsentPreferences;
  updatedAt: string | null;
};

export const DEFAULT_COOKIE_PREFERENCES: CookieConsentPreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
};

export const ACCEPTED_COOKIE_PREFERENCES: CookieConsentPreferences = {
  necessary: true,
  analytics: true,
  marketing: true,
};

export function createUndecidedConsentState(): CookieConsentState {
  return {
    decided: false,
    preferences: { ...DEFAULT_COOKIE_PREFERENCES },
    updatedAt: null,
  };
}

export function hasAcceptedTracking(
  preferences: CookieConsentPreferences,
): boolean {
  return Boolean(preferences.analytics || preferences.marketing);
}

export function isBannerDismissedThisSession(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(COOKIE_BANNER_SESSION_DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

export function dismissBannerForSession() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(COOKIE_BANNER_SESSION_DISMISS_KEY, "1");
    window.dispatchEvent(new CustomEvent("llmaxis:cookie-consent"));
  } catch {
    // Ignore quota / private-mode failures.
  }
}

export function clearBannerSessionDismiss() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(COOKIE_BANNER_SESSION_DISMISS_KEY);
  } catch {
    // Ignore.
  }
}

export function readCookieConsent(): CookieConsentState {
  if (typeof window === "undefined") return createUndecidedConsentState();

  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return createUndecidedConsentState();

    const parsed = JSON.parse(raw) as Partial<CookieConsentState> & {
      preferences?: Partial<CookieConsentPreferences>;
    };

    const preferences: CookieConsentPreferences = {
      necessary: true,
      analytics: Boolean(parsed.preferences?.analytics),
      marketing: Boolean(parsed.preferences?.marketing),
    };

    // Only treat as a lasting decision if the visitor accepted tracking.
    // Reject / necessary-only must show the banner again on the next visit.
    if (!parsed.decided || !hasAcceptedTracking(preferences)) {
      try {
        window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
      } catch {
        // Ignore.
      }
      return createUndecidedConsentState();
    }

    return {
      decided: true,
      preferences,
      updatedAt:
        typeof parsed.updatedAt === "string" && parsed.updatedAt
          ? parsed.updatedAt
          : null,
    };
  } catch {
    return createUndecidedConsentState();
  }
}

export function writeCookieConsent(
  preferences: CookieConsentPreferences,
): CookieConsentState {
  const trackingOn = hasAcceptedTracking(preferences);

  // Reject / necessary-only: do not persist. Dismiss for this tab session only.
  if (!trackingOn) {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
      } catch {
        // Ignore.
      }
      dismissBannerForSession();
    }
    return createUndecidedConsentState();
  }

  const next: CookieConsentState = {
    decided: true,
    preferences: {
      necessary: true,
      analytics: Boolean(preferences.analytics),
      marketing: Boolean(preferences.marketing),
    },
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(next));
      clearBannerSessionDismiss();
    } catch {
      // Ignore.
    }
    window.dispatchEvent(
      new CustomEvent("llmaxis:cookie-consent", { detail: next }),
    );
  }

  return next;
}
