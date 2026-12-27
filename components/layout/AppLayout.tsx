"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ToastProvider } from "@/components/ui/toast";
import {
  ConsentGatedAnalytics,
  CookieBanner,
  CookieConsentProvider,
} from "@/components/cookies";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SkipLink from "./SkipLink";
import DialogFocusManager from "./DialogFocusManager";

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname();

  useEffect(() => {
    const assignMainId = () => {
      const main = document.querySelector("main");
      if (main) {
        main.id = "main-content";
        if (!main.hasAttribute("tabindex")) main.tabIndex = -1;
      }
    };
    assignMainId();
    const observer = new MutationObserver(assignMainId);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname]);

  // /advertisment, /learning, and /programs render their own landmarks.
  const content =
    pathname?.startsWith("/advertisment") ||
    pathname?.startsWith("/learning") ||
    pathname?.startsWith("/programs") ? (
    <>{children}</>
  ) : (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );

  return (
    <CookieConsentProvider>
      <SkipLink />
      <DialogFocusManager />
      <ConsentGatedAnalytics />
      <ToastProvider>{content}</ToastProvider>
      <CookieBanner />
    </CookieConsentProvider>
  );
}
