"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

const WHATSAPP_NUMBER = "919418041414";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setDestination("");
    setTravelDate("");
    setMessage("");
    setSubmitError("");
    setSubmitted(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting || submitted) return;

    setIsSubmitting(true);
    setSubmitError("");

    const enquiryMessage = `Contact Page Enquiry
Destination: ${destination || "Not specified"}
Tentative Travel Dates: ${travelDate || "Not specified"}

Customer Message:
${message || "No extra details provided."}`;

    const { error } = await supabase.from("enquiries").insert({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      destination: destination.trim() || "General Enquiry",
      travel_date: travelDate.trim(),
      travelers: "",
      message: enquiryMessage,
      status: "new",
    });

    if (error) {
      console.error("Unable to save contact enquiry:", error);
      setSubmitError(
        "We could not submit your enquiry right now. Please try again in a moment."
      );
      setIsSubmitting(false);
      return;
    }

    setSubmitted(true);
    setIsSubmitting(false);
  };

  const openWhatsApp = () => {
    const whatsappMessage = `Hi Destination Travels,

I would like help planning a holiday.

Name: ${name || "Not provided"}
Email: ${email || "Not provided"}
Phone: ${phone || "Not provided"}
Destination: ${destination || "Not decided yet"}
Tentative Travel Dates: ${travelDate || "Not decided yet"}

Trip details:
${message || "I would like help planning my trip."}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-28 text-white">
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
            Contact Destination Travels
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
            Let&apos;s plan your
            <span className="block text-amber-400">next holiday.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
            Tell us where you want to go, when you want to travel and what kind
            of experience you&apos;re looking for.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          {/* Contact Details */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              Get In Touch
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
              We&apos;re here to help you travel better.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Contact us for domestic holidays, international packages, hotel
              bookings, flights, visa assistance and customised travel plans.
            </p>

            <div className="mt-10 space-y-5">
              <a
                href="tel:+919418041414"
                className="block rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:border-amber-400 hover:bg-white hover:shadow-lg"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-500">
                  Call Us
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-900">
                  +91 94180 41414
                </p>
              </a>

              <a
                href="https://wa.me/919418041414"
                target="_blank"
                rel="noreferrer"
                className="block rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:border-amber-400 hover:bg-white hover:shadow-lg"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-500">
                  WhatsApp
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-900">
                  Chat With Our Travel Team
                </p>
              </a>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-500">
                  Office
                </p>

                <p className="mt-2 text-xl font-bold text-slate-900">
                  Dharamshala, Himachal Pradesh
                </p>
              </div>
            </div>
          </div>

          {/* Enquiry Card */}
          <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
              Start Planning
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Get your personalised holiday plan.
            </h2>

            <p className="mt-5 leading-7 text-slate-300">
              Share a few details and submit your enquiry. WhatsApp is available
              separately if you&apos;d rather chat with us directly.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-[1.75rem] border border-emerald-400/20 bg-emerald-500/10 p-7 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400 text-2xl font-bold text-slate-950">
                  ✓
                </div>

                <h3 className="mt-5 text-2xl font-bold text-white">
                  Enquiry submitted.
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-300">
                  We&apos;ve received your details and our travel team will get
                  back to you shortly.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Send another enquiry
                  </button>

                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="flex-1 rounded-full bg-[#176b4d] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#20855f]"
                  >
                    Chat on WhatsApp
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                  required
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Email address"
                  autoComplete="email"
                  required
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
                />

                <input
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="Phone number"
                  autoComplete="tel"
                  required
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
                />

                <input
                  type="text"
                  value={destination}
                  onChange={(event) => setDestination(event.target.value)}
                  placeholder="Destination you&apos;re interested in"
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
                />

                <input
                  type="text"
                  value={travelDate}
                  onChange={(event) => setTravelDate(event.target.value)}
                  placeholder="Tentative travel dates"
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
                />

                <textarea
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell us about your trip"
                  className="w-full resize-none rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
                />

                {submitError && (
                  <div className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-5 py-4 text-sm font-semibold text-rose-300">
                    {submitError}
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="flex-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-6 py-4 text-center font-semibold text-emerald-300 transition hover:-translate-y-1 hover:bg-emerald-500/20"
                  >
                    WhatsApp Us
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 rounded-full bg-amber-400 px-6 py-4 text-center font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                  </button>
                </div>
              </form>
            )}

            <p className="mt-5 text-center text-xs leading-5 text-slate-400">
              We&apos;ll help you with destination ideas, hotels, packages and
              travel planning.
            </p>
          </div>
        </div>
      </section>

      {/* Final Strip */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
          <h2 className="text-3xl font-bold text-slate-900">
            Domestic or international — your next journey starts here.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Reach out to our team and let&apos;s turn your travel idea into a
            personalised holiday.
          </p>
        </div>
      </section>
    </main>
  );
}