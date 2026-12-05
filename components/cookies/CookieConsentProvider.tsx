"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  ACCEPTED_COOKIE_PREFERENCES,
  createUndecidedConsentState,
  dismissBannerForSession,
  hasAcceptedTracking,
  isBannerDismissedThisSession,
  readCookieConsent,
  writeCookieConsent,
  type CookieConsentPreferences,
  type CookieConsentState,
} from "@/lib/cookieConsent";

type CookieConsentContextValue = {
  ready: boolean;
  /** True only after the visitor accepted analytics and/or marketing. */
  decided: boolean;
  /** Hide main banner for this tab session after Reject (shows again next visit). */
  sessionDismissed: boolean;
  preferences: CookieConsentPreferences;
  openPreferences: boolean;
  setOpenPreferences: (open: boolean) => void;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (preferences: CookieConsentPreferences) => void;
};

const CookieConsentContext = createContext<CookieConsentContextValue | null>(
  null,
);

function syncFromStorage(): {
  state: CookieConsentState;
  sessionDismissed: boolean;
} {
  return {
    state: readCookieConsent(),
    sessionDismissed: isBannerDismissedThisSession(),
  };
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<CookieConsentState>(
    createUndecidedConsentState(),
  );
  const [sessionDismissed, setSessionDismissed] = useState(false);
  const [openPreferences, setOpenPreferences] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const refresh = () => {
      const latest = syncFromStorage();
      if (cancelled) return;
      setState(latest.state);
      setSessionDismissed(latest.sessionDismissed);
      setReady(true);
    };

    // Hydrate after mount asynchronously to avoid sync setState-in-effect lint.
    const timer = window.setTimeout(refresh, 0);

    const onStorage = (event: StorageEvent) => {
      if (
        event.key === null ||
        event.key === "llmaxis_cookie_consent_v1" ||
        event.key === "llmaxis_cookie_banner_dismissed_session"
      ) {
        refresh();
      }
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener("llmaxis:cookie-consent", refresh);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("llmaxis:cookie-consent", refresh);
    };
  }, []);

  const acceptAll = useCallback(() => {
    setState(writeCookieConsent(ACCEPTED_COOKIE_PREFERENCES));
    setSessionDismissed(false);
    setOpenPreferences(false);
  }, []);

  const rejectNonEssential = useCallback(() => {
    // Do not persist rejection — banner returns on the next visit.
    dismissBannerForSession();
    setState(createUndecidedConsentState());
    setSessionDismissed(true);
    setOpenPreferences(false);
  }, []);

  const savePreferences = useCallback((preferences: CookieConsentPreferences) => {
    const next = writeCookieConsent(preferences);
    setState(next);
    setSessionDismissed(
      !hasAcceptedTracking(preferences) ? isBannerDismissedThisSession() : false,
    );
    setOpenPreferences(false);
  }, []);

  const value = useMemo<CookieConsentContextValue>(
    () => ({
      ready,
      decided: state.decided && hasAcceptedTracking(state.preferences),
      sessionDismissed,
      preferences: state.preferences,
      openPreferences,
      setOpenPreferences,
      acceptAll,
      rejectNonEssential,
      savePreferences,
    }),
    [
      ready,
      state.decided,
      state.preferences,
      sessionDismissed,
      openPreferences,
      acceptAll,
      rejectNonEssential,
      savePreferences,
    ],
  );

  return (
    <CookieConsentContext.Provider value={value}>
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const context = useContext(CookieConsentContext);
  if (!context) {
    throw new Error("useCookieConsent must be used within CookieConsentProvider");
  }
  return context;
}
