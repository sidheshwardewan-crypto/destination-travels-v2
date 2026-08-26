"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { supabase } from "@/lib/supabase";
import type { HotDeal } from "@/components/HotDeals";

type Props = {
  deal: HotDeal | null;
  whatsapp: string;
  onClose: () => void;
};

export default function HotDealEnquiryModal({
  deal,
  whatsapp,
  onClose,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [travelDate, setTravelDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const today = useMemo(() => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }, []);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!deal) return;

    setName("");
    setPhone("");
    setEmail("");
    setTravelers("2");
    setTravelDate("");
    setSubmitted(false);
    setSubmitError("");
    setIsSubmitting(false);

    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) onClose();
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [deal, onClose]);

  if (!mounted || !deal) return null;

  const submitEnquiry = async () => {
    if (
      isSubmitting ||
      submitted ||
      !name.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !travelers.trim() ||
      !travelDate
    ) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    const message = `HOT DEAL ENQUIRY
Deal: ${deal.title}
Destination: ${deal.destination}
Starting Price: ${deal.price || "Not specified"}
Duration: ${deal.duration || "Not specified"}
Departure From: ${deal.departure_from || "Not specified"}
Hotel: ${deal.hotel || "Not specified"}
Travel Date: ${travelDate}
Travellers: ${travelers}`;

    const { error } = await supabase.from("enquiries").insert({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      destination: deal.destination,
      travel_date: travelDate,
      travelers: travelers.trim(),
      message,
      status: "new",
    });

    if (error) {
      console.error("Unable to save hot deal enquiry:", error);
      setSubmitError("We could not save your enquiry. Please try again.");
      setIsSubmitting(false);
      return;
    }

    if (typeof window !== "undefined" && "gtag" in window) {
      (window as any).gtag("event", "generate_lead", {
        event_category: "Hot Deal",
        event_label: deal.title,
        destination: deal.destination,
        deal_id: deal.id,
        price: deal.price,
      });
    }

    setSubmitted(true);
    setIsSubmitting(false);
  };

  const openWhatsApp = () => {
    const message = `Hi Destination Travels 👋

I just submitted an enquiry for:

🔥 ${deal.title}
📍 ${deal.destination}
💰 From ${deal.price}
👥 ${travelers} traveller${travelers === "1" ? "" : "s"}
📅 ${travelDate}

I'd like to know more about this offer.`;

    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-[#020817]/70 p-3 backdrop-blur-md sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) onClose();
      }}
    >
      <div className="relative flex max-h-[calc(100dvh-24px)] w-full max-w-xl flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#fffaf0] shadow-[0_30px_100px_rgba(0,0,0,0.45)] sm:max-h-[calc(100dvh-32px)]">
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          aria-label="Close"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-xl text-[#071329] shadow-sm backdrop-blur transition hover:rotate-90 hover:border-amber-300 hover:bg-amber-50 disabled:opacity-40"
        >
          ×
        </button>

        <div className="shrink-0 border-b border-[#e7dcc8] bg-white px-5 pb-4 pt-5 sm:px-6">
          <div className="pr-12">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#071329] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-white">
                🔥 {deal.destination} Hot Deal
              </span>

              {deal.promo_label && (
                <span className="rounded-full bg-amber-200 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-amber-900">
                  {deal.promo_label}
                </span>
              )}
            </div>

            <h2 className="mt-3 text-2xl font-black leading-tight tracking-tight text-[#071329] sm:text-3xl">
              Interested? We&apos;ll take it from here.
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-5 text-slate-600">
              Share a few details and our travel expert will contact you with
              live availability for <span className="font-bold">{deal.title}</span>.
            </p>

            <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold text-slate-700">
              {deal.duration && (
                <span className="rounded-full border border-[#eadfc9] bg-[#fffaf0] px-3 py-2">
                  {deal.duration}
                </span>
              )}

              <span className="rounded-full border border-[#eadfc9] bg-[#fffaf0] px-3 py-2">
                From {deal.price}
              </span>

              {deal.flights_included && (
                <span className="rounded-full border border-[#eadfc9] bg-[#fffaf0] px-3 py-2">
                  Flights Included
                </span>
              )}
            </div>
          </div>
        </div>

        {submitted ? (
          <div className="px-6 py-12 text-center sm:px-10 sm:py-14">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl font-black text-emerald-700">
              ✓
            </div>

            <p className="mt-5 text-xs font-black uppercase tracking-[0.22em] text-emerald-700">
              Enquiry received
            </p>

            <h3 className="mt-3 text-4xl font-black text-[#071329]">
              You&apos;re all set.
            </h3>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
              We&apos;ll contact you shortly with live availability and the final
              quote for this {deal.destination} deal.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-bold text-[#071329] transition hover:border-amber-400 hover:bg-amber-50"
              >
                Close
              </button>

              <button
                type="button"
                onClick={openWhatsApp}
                className="rounded-full bg-[#176b4d] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#20855f]"
              >
                Chat on WhatsApp
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-black uppercase tracking-[0.12em] text-slate-500">
                    Name
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoComplete="name"
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-2xl border border-[#e5dac5] bg-white px-4 py-3 text-sm font-medium text-[#071329] outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-black uppercase tracking-[0.12em] text-slate-500">
                    Phone
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    className="mt-2 w-full rounded-2xl border border-[#e5dac5] bg-white px-4 py-3 text-sm font-medium text-[#071329] outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-black uppercase tracking-[0.12em] text-slate-500">
                    Email
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-2xl border border-[#e5dac5] bg-white px-4 py-3 text-sm font-medium text-[#071329] outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-black uppercase tracking-[0.12em] text-slate-500">
                    Travellers
                  </span>
                  <input
                    type="number"
                    min="1"
                    value={travelers}
                    onChange={(event) => setTravelers(event.target.value)}
                    className="mt-2 w-full rounded-2xl border border-[#e5dac5] bg-white px-4 py-3 text-sm font-medium text-[#071329] outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="text-xs font-black uppercase tracking-[0.12em] text-slate-500">
                    Tentative Travel Date
                  </span>
                  <input
                    type="date"
                    min={today}
                    value={travelDate}
                    onChange={(event) => setTravelDate(event.target.value)}
                    className="mt-2 w-full rounded-2xl border border-[#e5dac5] bg-white px-4 py-3 text-sm font-medium text-[#071329] outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                  />
                </label>
              </div>

              {submitError && (
                <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm font-semibold text-rose-700">
                  {submitError}
                </div>
              )}
            </div>

            <div className="shrink-0 flex flex-col gap-2 border-t border-[#e3d8c2] bg-white px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-xs font-medium text-slate-500">
                Takes less than 30 seconds.
              </p>

              <button
                type="button"
                onClick={submitEnquiry}
                disabled={
                  isSubmitting ||
                  !name.trim() ||
                  !phone.trim() ||
                  !email.trim() ||
                  !travelers.trim() ||
                  !travelDate
                }
                className="rounded-full bg-[#071329] px-7 py-3 text-sm font-black uppercase tracking-[0.08em] text-white transition hover:-translate-y-0.5 hover:bg-amber-400 hover:text-[#071329] disabled:cursor-not-allowed disabled:opacity-35"
              >
                {isSubmitting ? "Submitting..." : "Get This Deal →"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}