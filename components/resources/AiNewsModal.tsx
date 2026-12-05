"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import "./ai-news-modal.css";

type AiNewsModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function AiNewsModal({ open, onClose }: AiNewsModalProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="ai-news-modal-overlay"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="ai-news-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-news-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="ai-news-modal-header">
          <h2 id="ai-news-modal-title">AI news and updates</h2>
          <button
            type="button"
            className="ai-news-modal-close"
            aria-label="Close AI news form"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="ai-news-modal-body">
          <iframe
            title="Free AI News and Updates signup"
            src="/brevo/ai-news-updates.html"
            className="ai-news-modal-frame"
            loading="eager"
          />
        </div>
      </div>
    </div>
  );
}
