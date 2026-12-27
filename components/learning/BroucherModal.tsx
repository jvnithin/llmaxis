"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { countries } from "@/lib/countries";
import { trackCurriculumDownload } from "@/lib/tracking";
import { useToast } from "@/components/ui/toast";

const APPS_SCRIPT_URL =
  process.env.NEXT_PUBLIC_BROCHURE_APPS_SCRIPT_URL ||
  "https://script.google.com/macros/s/AKfycbx07EJrG5Q-F-lj8SgyY-DIoNAPkiczXXyTf2VG_OQyhrVIqOoFuWE6q0ifvnb16z4L/exec";

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BrochureModal({ isOpen, onClose }: BrochureModalProps) {
  const toast = useToast();
  const titleId = useId();
  const [form, setForm] = useState({
    name: "",
    email: "",
    country: "India",
    dialCode: "+91",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = countries.find((c) => c.name === e.target.value);
    setForm((prev) => ({
      ...prev,
      country: e.target.value,
      dialCode: selected?.dial ?? "",
    }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.phone) {
      setError("Please fill all fields.");
      return;
    }

    setLoading(true);
    setError("");

    const params = new URLSearchParams({
      name: form.name,
      email: form.email,
      country: form.country,
      phone: `${form.dialCode}${form.phone}`,
      source: "brochure_download",
    });

    try {
      await fetch(`${APPS_SCRIPT_URL}?${params.toString()}`, {
        method: "GET",
        mode: "no-cors",
      });

      // Auto-download after submit
      const link = document.createElement("a");
      link.href = "/Brochure1.pdf";
      link.download = "LLMAxis_Brochure.pdf";
      link.click();

      trackCurriculumDownload({
        source: "brochure_modal",
        content_name: "Gen AI Brochure / Curriculum",
        country: form.country,
      });

      toast.success("Download started", "Your brochure is downloading. We'll be in touch soon!");
      setForm({
        name: "",
        email: "",
        country: "India",
        dialCode: "+91",
        phone: "",
      });
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong", "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = useCallback(() => {
    onClose();
    setTimeout(() => {
      setForm({
        name: "",
        email: "",
        country: "India",
        dialCode: "+91",
        phone: "",
      });
      setError("");
    }, 300);
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-600 transition text-xl font-bold"
          aria-label="Close"
        >
          ✕
        </button>

        <>
          {/* Header */}
          <div className="mb-6">
            <h2 id={titleId} className="text-2xl font-bold text-gray-900">
              Download Curriculum
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              Fill in your details to get the brochure instantly.
            </p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide" htmlFor="brochure-name">
                Name <span className="text-red-700">*</span>
              </label>
              <input
                id="brochure-name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide" htmlFor="brochure-email">
                Email <span className="text-red-700">*</span>
              </label>
              <input
                id="brochure-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              />
            </div>

            {/* Country */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide" htmlFor="brochure-country">
                Country
              </label>
              <select
                id="brochure-country"
                value={form.country}
                onChange={handleCountryChange}
                className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition appearance-none"
              >
                {countries.map((c) => (
                  <option key={c.code} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide" htmlFor="brochure-phone">
                Mobile Number <span className="text-red-700">*</span>
              </label>
              <div className="flex gap-2">
                {/* Auto-updated dial code */}
                <div className="flex items-center justify-center border border-gray-200 bg-purple-50 rounded-xl px-3 text-sm font-semibold text-purple-700 min-w-[64px]">
                  {form.dialCode}
                </div>
                <input
                  id="brochure-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="0000000000"
                  className="flex-1 border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
                />
              </div>
            </div>

            {error && (
              <p className="text-red-700 text-sm font-medium" role="alert">{error}</p>
            )}

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 border border-gray-200 text-gray-700 py-3 rounded-xl text-sm font-semibold hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl text-sm font-semibold hover:opacity-90 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Please wait..." : "Curriculum"}
              </button>
            </div>
          </div>
        </>
      </div>
    </div>
  );
}
