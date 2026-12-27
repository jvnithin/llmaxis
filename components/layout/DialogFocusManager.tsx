"use client";

import { useEffect } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

function getFocusable(root: HTMLElement) {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((element) => {
    if (element.hasAttribute("disabled") || element.getAttribute("aria-hidden") === "true") {
      return false;
    }
    return element.getClientRects().length > 0;
  });
}

function topDialog() {
  const dialogs = Array.from(
    document.querySelectorAll<HTMLElement>('[role="dialog"][aria-modal="true"]'),
  ).filter((dialog) => dialog.getClientRects().length > 0);
  return dialogs.at(-1) ?? null;
}

function dialogRoot(dialog: HTMLElement) {
  return (
    dialog.closest<HTMLElement>(
      ".enquiry-overlay, .external-link-overlay, .ai-news-modal-overlay, .pr-modal-overlay, [class*='overlay']",
    ) ?? dialog.parentElement ?? dialog
  );
}

function setBackgroundInert(dialog: HTMLElement | null, inert: boolean) {
  const keep = dialog ? dialogRoot(dialog) : null;
  Array.from(document.body.children).forEach((child) => {
    if (!(child instanceof HTMLElement)) return;
    if (keep && (child === keep || child.contains(keep))) {
      child.removeAttribute("inert");
      return;
    }
    if (inert) child.setAttribute("inert", "");
    else child.removeAttribute("inert");
  });
}

export default function DialogFocusManager() {
  useEffect(() => {
    let previous: HTMLElement | null = null;
    let activeDialog: HTMLElement | null = null;

    const activate = (dialog: HTMLElement) => {
      if (activeDialog === dialog) return;
      previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      activeDialog = dialog;
      if (!dialog.hasAttribute("tabindex")) {
        dialog.tabIndex = -1;
      }
      const items = getFocusable(dialog);
      setBackgroundInert(dialog, true);
      (items[0] ?? dialog).focus();
    };

    const deactivate = () => {
      const restore = previous;
      setBackgroundInert(null, false);
      activeDialog = null;
      previous = null;
      restore?.focus();
    };

    const scan = () => {
      const dialog = topDialog();
      if (dialog) activate(dialog);
      else if (activeDialog) deactivate();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!activeDialog || event.key !== "Tab") return;
      const items = getFocusable(activeDialog);
      if (items.length === 0) {
        event.preventDefault();
        activeDialog.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (event.shiftKey && (current === first || current === activeDialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const observer = new MutationObserver(scan);
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("keydown", onKeyDown);
    scan();

    return () => {
      observer.disconnect();
      document.removeEventListener("keydown", onKeyDown);
      setBackgroundInert(null, false);
    };
  }, []);

  return null;
}
