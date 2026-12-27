"use client";

import { useState, useEffect, useCallback, useId } from "react";
import { X, Check, Lock, ShieldCheck, AlertCircle } from "lucide-react";
import {
  trackPaymentCancelled,
  trackPaymentCompleted,
  trackPaymentFailed,
  trackPaymentInitiated,
  trackPaymentViewContent,
} from "@/lib/tracking";
import {
  countries,
  getCountry,
  mobileLength,
  mobileLengthLabel,
  sanitizeNationalNumber,
  validateMobile,
} from "@/lib/countries";
import { quoteEventPrice } from "@/lib/eventPrice";
import { detectCountryClient } from "@/lib/clientGeo";

export { countries };

type PricingQuote = {
  currency: string;
  amountMinor: number;
  amountMajor: number;
  formattedPrice: string;
  countryCode: string;
  countryName: string;
  taxableAmountMajor?: number;
  gstRate?: number;
  gstAmountMajor?: number;
  includesGst?: boolean;
};

const APPS_SCRIPT_URL =
  process.env.NEXT_PUBLIC_ENROLLMENT_APPS_SCRIPT_URL ||
  process.env.NEXT_PUBLIC_GOOGLE_SHEET_APPS_SCRIPT_URL ||
  process.env.GOOGLE_SHEET_APPS_SCRIPT_URL ||
  "https://script.google.com/macros/s/AKfycbwN30PSI9aAWqjOahuzx7R1ID6qCMyDbRadRi_e3nLvm2TV_Gw7b6Br6glrXtKzcEoq/exec";

interface EventRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  badge?: string;
  subtitle?: string;
  eventName?: string;
  description?: string;
}

const loadRazorpaySDK = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (
      typeof window !== "undefined" &&
      (window as unknown as { Razorpay?: unknown }).Razorpay
    ) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const sendToGoogleSheet = async (data: {
  name: string;
  email: string;
  country: string;
  phone: string;
  paymentStatus: string;
  paymentId?: string;
  orderId?: string;
  amount?: string;
  event?: string;
}) => {
  try {
    const formattedPhone = data.phone.startsWith("'") ? data.phone : `'${data.phone}`;
    const spreadsheetId =
      process.env.NEXT_PUBLIC_ENROLLMENT_SPREADSHEET_ID ||
      process.env.NEXT_PUBLIC_GOOGLE_SHEET_ID ||
      process.env.GOOGLE_SHEET_ID ||
      "14p_q7p7iYU2ZtNaZCcr845-Mb13nOaW8AxqrpLjLKLE";

    const params = new URLSearchParams({
      source: "event_registration",
      sheet_id: spreadsheetId,
      event: data.event || "Beyond ChatGPT: How AI Is Learning to Think, Act & Work",
      name: data.name,
      email: data.email,
      country: data.country,
      phone: formattedPhone,
      payment_status: data.paymentStatus,
      payment_id: data.paymentId || "N/A",
      order_id: data.orderId || "N/A",
      amount:
        data.amount ||
        (process.env.NEXT_PUBLIC_EVENT_CURRENCY === "INR"
          ? `₹${process.env.NEXT_PUBLIC_EVENT_PRICE || "206"}`
          : `$${process.env.NEXT_PUBLIC_EVENT_PRICE || "206"}`),
      timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    });

    await fetch(`${APPS_SCRIPT_URL}?${params.toString()}`, {
      method: "GET",
      mode: "no-cors",
    });
  } catch (err) {
    console.error("Google Sheet webhook error:", err);
  }
};

export default function EventRegisterModal({
  isOpen,
  onClose,
  title = "Register for Event",
  badge = "Live Masterclass",
  subtitle = "Enter your details to proceed to secure Razorpay checkout.",
  eventName = "Beyond ChatGPT: How AI Is Learning to Think, Act & Work",
  description,
}: EventRegisterModalProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    country: "India",
    dialCode: "+91",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [pricing, setPricing] = useState<PricingQuote | null>(null);
  const [geoApplied, setGeoApplied] = useState(false);
  const titleId = useId();

  const defaultKeyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";

  const fetchPricing = useCallback(async (countryName: string, countryCode?: string) => {
    // Static export (`output: "export"`) has no live API routes — always quote on the client
    // first so country → currency works in production. API is an optional enhancement.
    try {
      const local = await quoteEventPrice({
        countryCode: countryCode || undefined,
        countryName,
      });
      const quote: PricingQuote = {
        currency: local.currency,
        amountMinor: local.amountMinor,
        amountMajor: local.amountMajor,
        formattedPrice: local.formattedPrice,
        countryCode: local.countryCode,
        countryName: local.countryName,
        taxableAmountMajor: local.taxableAmountMajor,
        gstRate: local.gstRate,
        gstAmountMajor: local.gstAmountMajor,
        includesGst: local.includesGst,
      };
      setPricing(quote);

      // Best-effort server quote (works in `next dev` only with static export).
      try {
        const res = await fetch("/api/pricing/country", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            country: countryName,
            countryCode: countryCode || undefined,
          }),
        });
        const contentType = res.headers.get("content-type") || "";
        const data = contentType.includes("application/json") ? await res.json() : null;
        if (res.ok && data?.success && data.currency && data.amountMinor) {
          const serverQuote: PricingQuote = {
            currency: data.currency,
            amountMinor: data.amountMinor,
            amountMajor: data.amountMajor,
            formattedPrice: data.formattedPrice,
            countryCode: data.country?.code || countryCode || local.countryCode,
            countryName: data.country?.name || countryName,
            taxableAmountMajor: data.taxableAmountMajor,
            gstRate: data.gstRate,
            gstAmountMajor: data.gstAmountMajor,
            includesGst: Boolean(data.includesGst),
          };
          setPricing(serverQuote);
          return {
            quote: serverQuote,
            detected: data.detected as
              | { countryCode?: string; countryName?: string }
              | undefined,
          };
        }
      } catch {
        // ignore — client quote already applied
      }

      return { quote, detected: undefined };
    } catch (localErr) {
      console.error("Client pricing failed:", localErr);
      return null;
    }
  }, []);

  useEffect(() => {
    if (!isOpen || geoApplied) return;

    let cancelled = false;
    (async () => {
      // On localhost the server often only sees a private IP and returns EVENT_FALLBACK_COUNTRY.
      // Prefer a real IP lookup from the browser whenever server detection is missing or fallback.
      let detectedCode: string | undefined;
      let detectedName: string | undefined;
      let serverMethod: string | undefined;

      try {
        const probe = await fetch("/api/pricing/country", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({}),
        });
        const contentType = probe.headers.get("content-type") || "";
        const data = contentType.includes("application/json") ? await probe.json() : null;
        if (probe.ok && data?.success && data.detected) {
          serverMethod = data.detected.detectionMethod;
          if (serverMethod && serverMethod !== "fallback") {
            detectedCode = data.detected.countryCode;
            detectedName = data.detected.countryName;
          }
        }
      } catch {
        // ignore — client geo below
      }

      if (!detectedCode) {
        const clientGeo = await detectCountryClient();
        detectedCode = clientGeo.countryCode;
        detectedName = clientGeo.countryName;
      }

      if (cancelled) return;

      const detectedCountry =
        (detectedName && getCountry(detectedName)) ||
        countries.find((c) => c.code === detectedCode) ||
        getCountry("India");

      if (detectedCountry) {
        setForm((prev) => ({
          ...prev,
          country: detectedCountry.name,
          dialCode: detectedCountry.dial,
          phone: sanitizeNationalNumber(prev.phone, detectedCountry),
        }));
      }

      const result = await fetchPricing(
        detectedCountry?.name || "India",
        detectedCountry?.code || "IN",
      );
      if (cancelled || !result) {
        setGeoApplied(true);
        return;
      }

      setGeoApplied(true);
      trackPaymentViewContent({
        content_name: eventName,
        content_category: "Registration",
        currency: result.quote.currency,
        value: result.quote.amountMajor,
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [isOpen, eventName, fetchPricing, geoApplied]);

  const selectedCountry = getCountry(form.country);
  const phoneMaxLength = selectedCountry ? mobileLength(selectedCountry)[1] : 15;

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = getCountry(e.target.value);
    setForm((prev) => ({
      ...prev,
      country: e.target.value,
      dialCode: selected?.dial ?? "+91",
      phone: selected ? sanitizeNationalNumber(prev.phone, selected) : "",
    }));
    if (error) setError("");
    void fetchPricing(e.target.value, selected?.code);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const country = getCountry(form.country);
      if (!country) {
        setError("Select your country first.");
        return;
      }
      setForm((prev) => ({
        ...prev,
        phone: sanitizeNationalNumber(value, country),
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    if (error) setError("");
  };

  const handlePayNow = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    const phoneError = validateMobile(form.country, form.phone);
    if (phoneError) {
      setError(
        phoneError === "Enter your phone or WhatsApp number."
          ? "Enter your mobile number."
          : phoneError,
      );
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formattedPhone = `${form.dialCode} ${form.phone.trim()}`;
      const countryMeta = getCountry(form.country);
      const pricingResult =
        pricing ||
        (await fetchPricing(form.country, countryMeta?.code))?.quote ||
        null;

      // Prefer server order when APIs exist (`next dev`). Static export hosts have no
      // /api routes — fall back to client quote + Razorpay checkout without order_id.
      let amountFormatted = pricingResult?.formattedPrice || "";
      let orderCurrency = pricingResult?.currency || "USD";
      let orderAmount = pricingResult?.amountMinor || 0;
      let amountMajor = pricingResult?.amountMajor || 0;
      let backendOrderId = "";
      let backendKeyId = defaultKeyId;
      let serverOrderOk = false;

      try {
        const res = await fetch("/api/events/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            country: form.country,
            countryCode: countryMeta?.code,
            phone: formattedPhone,
            event: eventName,
          }),
        });
        const contentType = res.headers.get("content-type") || "";
        const data =
          contentType.includes("application/json") ? await res.json() : null;
        if (res.ok && data?.success && data.orderId) {
          serverOrderOk = true;
          amountFormatted = data.priceFormatted || amountFormatted;
          orderCurrency = data.currency || orderCurrency;
          orderAmount = data.amount || orderAmount;
          amountMajor = data.amountMajor ?? amountMajor;
          backendOrderId = data.orderId as string;
          backendKeyId = data.keyId || backendKeyId;
        }
      } catch {
        // static host / network — use client quote
      }

      if (!serverOrderOk) {
        if (!pricingResult?.amountMinor || !pricingResult.currency) {
          throw new Error("Unable to resolve payment amount for this country. Please try again.");
        }
        amountFormatted = pricingResult.formattedPrice;
        orderCurrency = pricingResult.currency;
        orderAmount = pricingResult.amountMinor;
        amountMajor = pricingResult.amountMajor;
      }

      if (!backendKeyId) {
        throw new Error("Razorpay key is not configured.");
      }

      if (!orderAmount || orderAmount < 1) {
        throw new Error("Invalid payment amount. Please reselect your country and try again.");
      }

      trackPaymentInitiated({
        content_name: eventName,
        content_category: "Registration",
        currency: orderCurrency,
        value: amountMajor,
        num_items: 1,
      });

      sendToGoogleSheet({
        name: form.name.trim(),
        email: form.email.trim(),
        country: form.country,
        phone: formattedPhone,
        paymentStatus: "Pending",
        orderId: backendOrderId || "client_checkout",
        amount: amountFormatted,
        event: eventName,
      });

      const sdkLoaded = await loadRazorpaySDK();
      if (!sdkLoaded) {
        throw new Error("Unable to load Razorpay payment gateway. Please check your internet connection.");
      }

      const itemDescription = description || `${eventName} - LLM Axis`;

      const options: Record<string, unknown> = {
        key: backendKeyId,
        amount: orderAmount,
        currency: orderCurrency,
        name: "LLM Axis",
        description: itemDescription,
        image: "/logo.jpeg",
        prefill: {
          name: form.name.trim(),
          email: form.email.trim(),
          contact: formattedPhone,
        },
        theme: {
          color: "#7c3aed",
        },
        handler: async function (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) {
          try {
            setLoading(true);

            await sendToGoogleSheet({
              name: form.name.trim(),
              email: form.email.trim(),
              country: form.country,
              phone: formattedPhone,
              paymentStatus: "Paid",
              paymentId: response.razorpay_payment_id,
              orderId: response.razorpay_order_id || backendOrderId || "client_checkout",
              amount: amountFormatted,
              event: eventName,
            });

            trackPaymentCompleted({
              content_name: eventName,
              currency: orderCurrency,
              value: amountMajor,
              transaction_id: response.razorpay_payment_id,
            });

            const paidOrderId =
              response.razorpay_order_id || backendOrderId || "client_checkout";

            if (response.razorpay_signature && backendOrderId) {
              fetch("/api/events/verify-payment", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  orderId: response.razorpay_order_id,
                  paymentId: response.razorpay_payment_id,
                  signature: response.razorpay_signature,
                  name: form.name.trim(),
                  email: form.email.trim(),
                  country: form.country,
                  countryCode: countryMeta?.code,
                  phone: formattedPhone,
                  amount: amountFormatted,
                  event: eventName,
                }),
              }).catch(() => {});
            } else {
              // Static/client checkout has no verify-payment path — email directly.
              fetch("/api/events/send-payment-email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  name: form.name.trim(),
                  email: form.email.trim(),
                  event: eventName,
                  amount: amountFormatted,
                  paymentId: response.razorpay_payment_id,
                  orderId: paidOrderId,
                }),
              }).catch(() => {});
            }

            setSubmitted(true);
          } catch (err) {
            console.error("Payment confirmation error:", err);
            setSubmitted(true);
          } finally {
            setLoading(false);
          }
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
            trackPaymentCancelled({
              content_name: eventName,
              currency: orderCurrency,
              value: amountMajor,
              order_id: backendOrderId || "client_checkout",
            });
            sendToGoogleSheet({
              name: form.name.trim(),
              email: form.email.trim(),
              country: form.country,
              phone: formattedPhone,
              paymentStatus: "Cancelled",
              orderId: backendOrderId || "client_checkout",
              amount: amountFormatted,
              event: eventName,
            });
          },
        },
      };

      if (backendOrderId) {
        options.order_id = backendOrderId;
      }

      const razorpayInstance = new (window as unknown as {
        Razorpay: new (opts: Record<string, unknown>) => {
          on: (event: string, cb: (response: { error?: { description?: string } }) => void) => void;
          open: () => void;
        };
      }).Razorpay(options);
      razorpayInstance.on("payment.failed", function (response) {
        setLoading(false);
        trackPaymentFailed({
          content_name: eventName,
          currency: orderCurrency,
          value: amountMajor,
          error_message: response.error?.description || "Transaction declined",
        });
        setError(`Payment failed: ${response.error?.description || "Transaction declined"}`);
      });

      razorpayInstance.open();
    } catch (err: unknown) {
      console.error("Payment initialization error:", err);
      setError(err instanceof Error ? err.message : "Unable to open payment window. Please try again.");
      setLoading(false);
    }
  };

  const handleClose = useCallback(() => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setPricing(null);
      setGeoApplied(false);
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
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
      onClick={handleClose}
    >
      <div
        className={`${
          submitted
            ? "bg-[#f3f3f3] rounded-3xl shadow-2xl w-full max-w-lg p-7 sm:p-10"
            : "bg-white rounded-2xl md:rounded-3xl shadow-2xl w-full max-w-md p-6 sm:p-8 border border-slate-100"
        } relative max-h-[92vh] overflow-y-auto`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-600 hover:text-slate-600 hover:bg-black/5 transition cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="pt-2 pb-1 font-sans text-[#1a1a1a]">
            <div className="text-center">
              <div className="mx-auto flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#1f9d55] shadow-sm">
                <Check className="h-7 w-7 text-white" strokeWidth={3} />
              </div>
              <h3 id={titleId} className="mt-5 text-[28px] font-bold leading-tight tracking-tight text-[#047857] sm:text-[32px]">
                Payment Successful!
              </h3>
              <p className="mt-3 text-[22px] font-bold leading-snug text-[#111111] sm:text-[24px]">
                Welcome to LLM Axis!
              </p>
              <p className="mx-auto mt-3 max-w-[34ch] text-[15px] leading-relaxed text-[#6b7280]">
                Your payment has been successfully received. We&apos;re excited to
                have you onboard!
              </p>
            </div>

            <div className="my-7 h-px w-full bg-[#d9d9d9]" />

            <div className="space-y-6 text-left">
              <div>
                <h4 className="text-[17px] font-bold text-[#111111]">What&apos;s next?</h4>
                <p className="mt-2 text-[15px] leading-relaxed text-[#222222]">
                  Your enrollment confirmation and program-related instructions will
                  be shared with you through your registered email address.
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#222222]">
                  Please keep an eye on your inbox for further updates.
                </p>
              </div>

              <div>
                <h4 className="text-[17px] font-bold text-[#111111]">Need assistance?</h4>
                <p className="mt-2 text-[15px] leading-relaxed text-[#222222]">
                  Contact us at{" "}
                  <a
                    href="mailto:team@llmaxis.in"
                    className="text-[#222222] no-underline"
                  >
                    team@llmaxis.in
                  </a>
                </p>
                <p className="mt-2 text-[13px] text-[#4f5870]">LLM Axis Private Limited</p>
              </div>
            </div>

            <p className="mt-8 text-center text-[16px] font-bold tracking-tight text-[#111111]">
              Build With AI. Build What&apos;s Next.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="mb-5 pr-6">
              <span className="inline-block bg-purple-100 text-purple-700 text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2">
                {badge}
              </span>
              <h2 id={titleId} className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                {title}
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">
                {subtitle}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handlePayNow} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider" htmlFor="event-register-name">
                  Full Name <span className="text-red-700">*</span>
                </label>
                <input
                  id="event-register-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full border border-slate-200 bg-slate-50/70 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider" htmlFor="event-register-email">
                  Email Address <span className="text-red-700">*</span>
                </label>
                <input
                  id="event-register-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full border border-slate-200 bg-slate-50/70 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition"
                />
              </div>

              {/* Country */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider" htmlFor="event-register-country">
                  Country <span className="text-red-700">*</span>
                </label>
                <select
                  id="event-register-country"
                  value={form.country}
                  onChange={handleCountryChange}
                  className="w-full border border-slate-200 bg-slate-50/70 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition cursor-pointer"
                >
                  {countries.map((c) => (
                    <option key={`${c.code}-${c.name}`} value={c.name}>
                      {c.name} ({c.dial})
                    </option>
                  ))}
                </select>
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 uppercase tracking-wider" htmlFor="event-register-phone">
                  Mobile Number <span className="text-red-700">*</span>
                </label>
                <div className="flex gap-2">
                  {/* Dynamic dial code prefix based on selected country */}
                  <div className="flex items-center justify-center border border-slate-200 bg-purple-50 rounded-xl px-3 text-sm font-semibold text-purple-700 min-w-[68px] select-none">
                    {form.dialCode}
                  </div>
                  <input
                    id="event-register-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder={
                      selectedCountry
                        ? mobileLengthLabel(selectedCountry)
                        : "Enter mobile number"
                    }
                    maxLength={phoneMaxLength}
                    autoComplete="tel-national"
                    className="flex-1 border border-slate-200 bg-slate-50/70 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition"
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-slate-600">
                  Digits only — country code is added automatically.
                </p>
              </div>

              {/* Error Alert */}
              {error && (
                <div className="flex items-center gap-2 text-red-600 text-xs font-medium bg-red-50 p-2.5 rounded-lg border border-red-200">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {pricing?.includesGst ? (
                <p className="text-[11px] text-slate-500 text-center">
                  Includes 18% GST for India
                </p>
              ) : null}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 border border-slate-200 text-slate-600 py-3 rounded-xl text-sm font-semibold hover:bg-slate-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-3 rounded-xl text-sm font-semibold shadow hover:shadow-md transition active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>
                    {loading
                      ? "Connecting..."
                      : pricing?.formattedPrice
                        ? `Pay ${pricing.formattedPrice}`
                        : "Pay Now"}
                  </span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-600 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Secured by Razorpay · 256-bit SSL Encryption</span>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
