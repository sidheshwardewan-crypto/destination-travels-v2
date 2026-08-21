"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { supabase } from "@/lib/supabase";

const luxuryFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const modernFont = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

interface TripPlannerProps {
  destination: string;
}

const travelTypeOptions = [
  {
    label: "Solo",
    description: "A journey designed entirely around you",
    value: "Solo Traveller",
    icon: "◇",
  },
  {
    label: "Couple",
    description: "A romantic escape for two",
    value: "Couple",
    icon: "♡",
  },
  {
    label: "Family",
    description: "Meaningful moments with your loved ones",
    value: "Family",
    icon: "⌂",
  },
  {
    label: "Friends",
    description: "Shared adventures and unforgettable memories",
    value: "Friends",
    icon: "✦",
  },
  {
    label: "Corporate",
    description: "Curated travel for teams and business groups",
    value: "Corporate Group",
    icon: "♜",
  },
];

const durationOptions = [
  "3–4 Days",
  "5–6 Days",
  "7–8 Days",
  "9+ Days",
];

const hotelOptions = [
  "3 Star Comfort",
  "4 Star Premium",
  "5 Star Luxury",
  "Luxury Resort",
];

const budgetOptions = [
  "Under ₹40,000",
  "₹40,000–₹70,000",
  "₹70,000–₹1,00,000",
  "₹1,00,000+",
];

export default function TripPlanner({
  destination,
}: TripPlannerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(1);

  const [travelType, setTravelType] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [travelDate, setTravelDate] = useState("");
  const [duration, setDuration] = useState("");
  const [hotel, setHotel] = useState("");
  const [budget, setBudget] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const totalSteps = 7;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const params = new URLSearchParams(window.location.search);
    const shouldOpenPlanner = params.get("planner") === "open";

    if (shouldOpenPlanner) {
      setIsOpen(true);

      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, "", cleanUrl);
    }
  }, [mounted]);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePlanner();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const resetPlanner = () => {
    setStep(1);
    setTravelType("");
    setAdults(2);
    setChildren(0);
    setInfants(0);
    setTravelDate("");
    setDuration("");
    setHotel("");
    setBudget("");
    setName("");
    setEmail("");
    setPhone("");
    setIsSubmitting(false);
    setSubmitError("");
    setSubmitted(false);
  };

  const closePlanner = () => {
    setIsOpen(false);
    resetPlanner();
  };

  const canContinue = () => {
    if (step === 1) return travelType !== "";
    if (step === 2) return adults > 0;
    if (step === 3) return travelDate !== "";
    if (step === 4) return duration !== "";
    if (step === 5) return hotel !== "";
    if (step === 6) return budget !== "";
    if (step === 7) {
      return (
        name.trim() !== "" &&
        email.trim() !== "" &&
        phone.trim() !== ""
      );
    }

    return false;
  };

  const submitEnquiry = async () => {
    if (isSubmitting || submitted) return;

    setIsSubmitting(true);
    setSubmitError("");

    const totalTravellers = adults + children + infants;

    const enquirySummary = `Travel Type: ${travelType}
Adults: ${adults}
Children: ${children}
Infants: ${infants}
Duration: ${duration}
Hotel Preference: ${hotel}
Budget Per Person: ${budget}`;

    const { error } = await supabase.from("enquiries").insert({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      destination,
      travel_date: travelDate,
      travelers: String(totalTravellers),
      message: enquirySummary,
      status: "new",
    });

    if (error) {
      console.error("Unable to save enquiry:", error);
      setSubmitError(
        "We could not save your enquiry yet. Please try again in a moment."
      );
      setIsSubmitting(false);
      return;
    }

    setSubmitted(true);
    setIsSubmitting(false);
  };

  const openWhatsApp = () => {
    const totalTravellers = adults + children + infants;

    const message = `Hello! I would like to plan a ${destination} trip.

🌍 Destination: ${destination}
✨ Travel Type: ${travelType}
👥 Total Travellers: ${totalTravellers}
🧑 Adults: ${adults}
🧒 Children: ${children}
👶 Infants: ${infants}
📅 Tentative Travel Date: ${travelDate}
🗓️ Trip Duration: ${duration}
🏨 Hotel Preference: ${hotel}
💰 Budget Per Person: ${budget}

👤 Name: ${name || "Not provided"}
📧 Email: ${email || "Not provided"}
📱 Phone: ${phone || "Not provided"}

Please share a customised holiday plan with me.`;

    const whatsappURL = `https://wa.me/919418041414?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const plannerModal =
    mounted && isOpen
      ? createPortal(
          <div
            className="planner-overlay fixed inset-0 z-[99999] flex items-start justify-center overflow-y-auto bg-[#020817]/90 px-4 pb-8 pt-6 backdrop-blur-md sm:px-6 sm:pb-10 sm:pt-8"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closePlanner();
              }
            }}
          >
            <div
              className={`${modernFont.className} planner-card relative w-full max-w-2xl overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#fffaf0] shadow-[0_30px_100px_rgba(0,0,0,0.65)]`}
            >
              <button
                type="button"
                onClick={closePlanner}
                aria-label="Close trip planner"
                className="absolute right-4 top-4 z-[100000] flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/40 bg-[#fffaf0] text-2xl font-medium !text-[#071329] shadow-lg transition duration-300 hover:rotate-90 hover:bg-amber-300 sm:right-6 sm:top-6"
              >
                ×
              </button>

              <div className="relative overflow-hidden bg-[#071329] px-6 pb-7 pt-8 text-white sm:px-10 sm:pb-8 sm:pt-10">
                <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-amber-300/15 blur-3xl" />

                <div className="relative z-10 pr-12">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] !text-amber-300">
                    Private Travel Concierge
                  </p>

                  <h2
                    className={`${luxuryFont.className} mt-3 text-4xl font-semibold leading-[0.95] !text-white sm:text-5xl`}
                  >
                    Create Your
                    <span className="mt-1 block !text-amber-300">
                      {destination} Escape
                    </span>
                  </h2>

                  <p className="mt-4 max-w-lg text-sm leading-6 !text-slate-300 sm:text-base">
                    Share a few preferences and let us shape a holiday designed
                    especially for you.
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex gap-2">
                  {Array.from({ length: totalSteps }).map((_, index) => (
                    <div
                      key={index}
                      className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                        index < step ? "bg-amber-300" : "bg-white/15"
                      }`}
                    />
                  ))}
                </div>

                <p className="relative z-10 mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] !text-slate-400">
                  Step {step} of {totalSteps}
                </p>
              </div>

              <div className="max-h-[52vh] min-h-[330px] overflow-y-auto bg-[#fffaf0] px-6 py-7 sm:px-10 sm:py-9">
                {step === 1 && (
                  <StepContent
                    icon="✦"
                    title="Who are you travelling with?"
                    description="Choose the travel style that best describes your journey."
                  >
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {travelTypeOptions.map((option) => (
                        <TravelStyleButton
                          key={option.value}
                          label={option.label}
                          description={option.description}
                          icon={option.icon}
                          selected={travelType === option.value}
                          onClick={() => setTravelType(option.value)}
                        />
                      ))}
                    </div>
                  </StepContent>
                )}

                {step === 2 && (
                  <StepContent
                    icon="◎"
                    title="How many guests are travelling?"
                    description="Add the number of adults, children and infants joining the holiday."
                  >
                    <div className="mt-7 space-y-3">
                      <GuestCounter
                        label="Adults"
                        description="12 years and above"
                        value={adults}
                        minimum={1}
                        onDecrease={() =>
                          setAdults((current) => Math.max(1, current - 1))
                        }
                        onIncrease={() =>
                          setAdults((current) => current + 1)
                        }
                      />

                      <GuestCounter
                        label="Children"
                        description="2 to 11 years"
                        value={children}
                        minimum={0}
                        onDecrease={() =>
                          setChildren((current) => Math.max(0, current - 1))
                        }
                        onIncrease={() =>
                          setChildren((current) => current + 1)
                        }
                      />

                      <GuestCounter
                        label="Infants"
                        description="Below 2 years"
                        value={infants}
                        minimum={0}
                        onDecrease={() =>
                          setInfants((current) => Math.max(0, current - 1))
                        }
                        onIncrease={() =>
                          setInfants((current) => current + 1)
                        }
                      />
                    </div>
                  </StepContent>
                )}

                {step === 3 && (
                  <StepContent
                    icon="◷"
                    title="When would you love to travel?"
                    description="Your dates do not need to be final. A tentative date is perfectly fine."
                  >
                    <input
                      type="date"
                      value={travelDate}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(event) =>
                        setTravelDate(event.target.value)
                      }
                      className="mt-7 w-full rounded-2xl border border-[#d8c9a7] bg-white px-5 py-4 text-base font-semibold !text-[#14213d] shadow-sm outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-300/20"
                    />
                  </StepContent>
                )}

                {step === 4 && (
                  <StepContent
                    icon="⌛"
                    title="How long should the escape be?"
                    description="Choose the duration closest to the holiday you have in mind."
                  >
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {durationOptions.map((option) => (
                        <ChoiceButton
                          key={option}
                          label={option}
                          selected={duration === option}
                          onClick={() => setDuration(option)}
                        />
                      ))}
                    </div>
                  </StepContent>
                )}

                {step === 5 && (
                  <StepContent
                    icon="♛"
                    title="What kind of stay suits you?"
                    description="Choose the hotel category that matches your preferred travel style."
                  >
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {hotelOptions.map((option) => (
                        <ChoiceButton
                          key={option}
                          label={option}
                          selected={hotel === option}
                          onClick={() => setHotel(option)}
                        />
                      ))}
                    </div>
                  </StepContent>
                )}

                {step === 6 && (
                  <StepContent
                    icon="◇"
                    title="Which budget feels comfortable?"
                    description="Select an approximate budget per person. We will tailor the experience accordingly."
                  >
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {budgetOptions.map((option) => (
                        <ChoiceButton
                          key={option}
                          label={option}
                          selected={budget === option}
                          onClick={() => setBudget(option)}
                        />
                      ))}
                    </div>
                  </StepContent>
                )}

                {step === 7 && (
                  submitted ? (
                    <div className="py-6 text-center">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl !text-emerald-700">
                        ✓
                      </div>

                      <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] !text-emerald-700">
                        Enquiry submitted
                      </p>

                      <h3
                        className={`${luxuryFont.className} mt-3 text-4xl font-semibold leading-none !text-[#071329] sm:text-[2.6rem]`}
                      >
                        We&apos;ve got your trip details.
                      </h3>

                      <p className="mx-auto mt-4 max-w-lg text-sm leading-7 !text-slate-600 sm:text-base">
                        Our travel team will review your enquiry and contact you shortly.
                        WhatsApp is optional if you would like to speak with us right away.
                      </p>
                    </div>
                  ) : (
                    <StepContent
                      icon="✉"
                      title="Where should we send your travel plan?"
                      description="Share your contact details so our travel team can follow up with your personalised quotation."
                    >
                      <div className="mt-7 space-y-4">
                        <input
                          type="text"
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          placeholder="Your full name"
                          autoComplete="name"
                          className="w-full rounded-2xl border border-[#d8c9a7] bg-white px-5 py-4 text-base font-semibold !text-[#14213d] shadow-sm outline-none transition placeholder:font-normal placeholder:!text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-300/20"
                        />

                        <input
                          type="email"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          placeholder="you@example.com"
                          autoComplete="email"
                          className="w-full rounded-2xl border border-[#d8c9a7] bg-white px-5 py-4 text-base font-semibold !text-[#14213d] shadow-sm outline-none transition placeholder:font-normal placeholder:!text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-300/20"
                        />

                        <input
                          type="tel"
                          value={phone}
                          onChange={(event) => setPhone(event.target.value)}
                          placeholder="+91 98765 43210"
                          autoComplete="tel"
                          className="w-full rounded-2xl border border-[#d8c9a7] bg-white px-5 py-4 text-base font-semibold !text-[#14213d] shadow-sm outline-none transition placeholder:font-normal placeholder:!text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-300/20"
                        />

                        <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 !text-slate-600">
                          Submit your enquiry to save it with our travel team.
                          WhatsApp is separate and only opens if you choose it.
                        </p>

                        {submitError && (
                          <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold !text-rose-700">
                            {submitError}
                          </p>
                        )}
                      </div>
                    </StepContent>
                  )
                )}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#e3d8c2] bg-white px-5 py-4 sm:px-10 sm:py-5">
                {submitted ? (
                  <>
                    <button
                      type="button"
                      onClick={closePlanner}
                      className="rounded-full px-4 py-3 text-sm font-semibold !text-slate-600 transition hover:bg-slate-100"
                    >
                      Close
                    </button>

                    <button
                      type="button"
                      onClick={openWhatsApp}
                      className="rounded-full bg-[#176b4d] px-6 py-3 text-sm font-bold !text-white transition hover:bg-[#20855f]"
                    >
                      Chat on WhatsApp
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setStep((current) => Math.max(1, current - 1))
                      }
                      disabled={step === 1}
                      className="rounded-full px-4 py-3 text-sm font-semibold !text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      ← Back
                    </button>

                    {step < totalSteps ? (
                      <button
                        type="button"
                        disabled={!canContinue()}
                        onClick={() =>
                          setStep((current) =>
                            Math.min(totalSteps, current + 1)
                          )
                        }
                        className="rounded-full bg-[#071329] px-6 py-3 text-sm font-bold uppercase tracking-[0.08em] !text-white transition hover:bg-amber-400 hover:!text-[#071329] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        Continue →
                      </button>
                    ) : (
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <button
                          type="button"
                          onClick={openWhatsApp}
                          className="rounded-full border border-[#176b4d] bg-white px-5 py-3 text-sm font-bold !text-[#176b4d] transition hover:bg-emerald-50"
                        >
                          WhatsApp Us
                        </button>

                        <button
                          type="button"
                          disabled={!canContinue() || isSubmitting}
                          onClick={submitEnquiry}
                          className="rounded-full bg-[#071329] px-6 py-3 text-sm font-bold !text-white transition hover:bg-amber-400 hover:!text-[#071329] disabled:cursor-not-allowed disabled:opacity-35"
                        >
                          {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`${modernFont.className} mt-8 block w-full rounded-full bg-amber-400 px-6 py-4 text-center text-sm font-bold uppercase tracking-[0.12em] !text-slate-950 shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-amber-300`}
      >
        Design My {destination} Holiday
      </button>

      {plannerModal}
    </>
  );
}

interface StepContentProps {
  icon: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

function StepContent({
  icon,
  title,
  description,
  children,
}: StepContentProps) {
  return (
    <div>
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-400/40 bg-amber-100 text-xl !text-amber-700">
        {icon}
      </div>

      <h3
        className={`${luxuryFont.className} mt-4 text-4xl font-semibold leading-none !text-[#071329] sm:text-[2.6rem]`}
      >
        {title}
      </h3>

      <p className="mt-4 max-w-lg text-sm leading-7 !text-slate-600 sm:text-base">
        {description}
      </p>

      {children}
    </div>
  );
}

interface ChoiceButtonProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

function ChoiceButton({
  label,
  selected,
  onClick,
}: ChoiceButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group rounded-2xl border px-5 py-4 text-left text-sm font-semibold transition-all duration-200 ${
        selected
          ? "border-amber-500 bg-amber-100 !text-[#071329] shadow-md"
          : "border-[#d8cdb8] bg-white !text-[#263650] hover:border-amber-400 hover:bg-amber-50"
      }`}
    >
      <span className="flex items-center justify-between gap-4">
        <span className="!text-inherit">{label}</span>

        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs ${
            selected
              ? "border-amber-500 bg-amber-400 !text-[#071329]"
              : "border-slate-200 bg-slate-50 text-transparent"
          }`}
        >
          ✓
        </span>
      </span>
    </button>
  );
}

interface TravelStyleButtonProps {
  label: string;
  description: string;
  icon: string;
  selected: boolean;
  onClick: () => void;
}

function TravelStyleButton({
  label,
  description,
  icon,
  selected,
  onClick,
}: TravelStyleButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group rounded-2xl border px-5 py-5 text-left transition-all duration-300 ${
        selected
          ? "border-amber-500 bg-amber-100 shadow-md"
          : "border-[#d8cdb8] bg-white hover:-translate-y-0.5 hover:border-amber-400 hover:bg-amber-50"
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-xl ${
            selected
              ? "border-amber-500 bg-amber-400 !text-[#071329]"
              : "border-amber-300 bg-amber-50 !text-amber-700"
          }`}
        >
          {icon}
        </div>

        <div>
          <p
            className={`${luxuryFont.className} text-2xl font-semibold leading-none !text-[#071329]`}
          >
            {label}
          </p>

          <p className="mt-2 text-xs leading-5 !text-slate-500">
            {description}
          </p>
        </div>
      </div>
    </button>
  );
}

interface GuestCounterProps {
  label: string;
  description: string;
  value: number;
  minimum: number;
  onDecrease: () => void;
  onIncrease: () => void;
}

function GuestCounter({
  label,
  description,
  value,
  minimum,
  onDecrease,
  onIncrease,
}: GuestCounterProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#d8cdb8] bg-white px-4 py-4 shadow-sm sm:px-5">
      <div>
        <p className="text-sm font-bold !text-[#071329]">{label}</p>
        <p className="mt-1 text-xs !text-slate-500">{description}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onDecrease}
          disabled={value <= minimum}
          aria-label={`Decrease ${label}`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8cdb8] bg-[#fffaf0] text-xl font-semibold !text-[#071329] transition hover:border-amber-400 hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-35"
        >
          −
        </button>

        <span className="min-w-8 text-center text-lg font-bold !text-[#071329]">
          {value}
        </span>

        <button
          type="button"
         onClick={onIncrease}
          aria-label={`Increase ${label}`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-400 bg-amber-300 text-xl font-semibold !text-[#071329] transition hover:bg-amber-400"
        >
          +
        </button>
      </div>
    </div>
  );
}