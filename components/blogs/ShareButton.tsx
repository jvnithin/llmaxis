"use client";

import { useEffect, useId, useRef, useState } from "react";
import { SITE_URL } from "@/lib/seo";
import "./share.css";

const SITE_ORIGIN = SITE_URL;

export function absoluteSiteUrl(pathOrSlug: string, fallbackPrefix = "/blogs/") {
  if (pathOrSlug.startsWith("http://") || pathOrSlug.startsWith("https://")) {
    return pathOrSlug;
  }
  const path = pathOrSlug.startsWith("/")
    ? pathOrSlug
    : `${fallbackPrefix}${pathOrSlug.replace(/^\/+/, "")}`;
  return `${SITE_ORIGIN}${path}`;
}

/** @deprecated Use absoluteSiteUrl */
export function absoluteBlogUrl(pathOrSlug: string) {
  return absoluteSiteUrl(pathOrSlug, "/blogs/");
}

type ShareButtonProps = {
  title: string;
  text?: string;
  /** Absolute URL, `/blogs/slug`, `/prompts/slug`, or bare slug */
  url: string;
  kind?: "roadmap" | "article" | "prompt";
  className?: string;
  /** Compact icon for cards; full control for article headers */
  variant?: "icon" | "button";
};

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none">
      <circle cx="18" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="6" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="18" cy="19" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M8.4 10.8 15.6 6.7M8.4 13.2l7.2 4.1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ShareButton({
  title,
  text,
  url,
  kind = "article",
  className,
  variant = "button",
}: ShareButtonProps) {
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const shareUrl = absoluteSiteUrl(
    url,
    kind === "prompt" ? "/prompts/" : "/blogs/",
  );
  const shareLabel =
    kind === "roadmap" ? "AI roadmap" : kind === "prompt" ? "AI prompt" : "AI article";
  const shareText = text?.trim() || `Check out this ${shareLabel} from LLM Axis.`;

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this link:", shareUrl);
    }
  }

  async function handlePrimaryShare() {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch (error) {
        // User cancelled share sheet — don't open fallback.
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    setOpen((current) => !current);
  }

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedText = encodeURIComponent(`${title}\n${shareText}`);

  return (
    <div
      className={["guide-share", variant === "icon" ? "is-icon" : "is-button", className]
        .filter(Boolean)
        .join(" ")}
      ref={rootRef}
    >
      <button
        ref={triggerRef}
        type="button"
        className="guide-share-trigger"
        aria-label={copied ? "Link copied" : `Share ${title}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void handlePrimaryShare();
        }}
      >
        <ShareIcon />
        {variant === "button" ? <span>{copied ? "Copied" : "Share"}</span> : null}
      </button>

      {open ? (
        <div id={menuId} className="guide-share-menu" role="menu" aria-label="Share options">
          <button
            type="button"
            role="menuitem"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              void copyLink();
            }}
          >
            {copied ? "Link copied" : "Copy link"}
          </button>
          <a
            role="menuitem"
            href={`https://wa.me/?text=${encodedText}%0A${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            WhatsApp
          </a>
          <a
            role="menuitem"
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            LinkedIn
          </a>
          <a
            role="menuitem"
            href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            X / Twitter
          </a>
          <a
            role="menuitem"
            href={`mailto:?subject=${encodedTitle}&body=${encodedText}%0A%0A${encodedUrl}`}
            onClick={(event) => event.stopPropagation()}
          >
            Email
          </a>
        </div>
      ) : null}
    </div>
  );
}
