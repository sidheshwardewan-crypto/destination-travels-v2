"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { supabase } from "@/lib/supabase";

const WHATSAPP_NUMBER = "919418041414";

// Replace with your WhatsApp number.
// Example: 919876543210
// Do not use +, spaces or hyphens.

const travelVibes = [
  {
    title: "The Escape Artist",
    subtitle: "Soft Life Only",
    description: "Beach clubs, sunsets, spa days and absolutely no alarms.",
    icon: "🏝️",
    tag: "RELAX • SUN • SLOW",
    gradient: "from-amber-50 via-white to-sky-50",
  },
  {
    title: "The Main Character",
    subtitle: "Main Character Energy",
    description:
      "Iconic views, picture-perfect moments and stories worth posting.",
    icon: "📸",
    tag: "ICONIC • SOCIAL • FUN",
    gradient: "from-pink-50 via-white to-violet-50",
  },
  {
    title: "The Explorer",
    subtitle: "Adventure Mode",
    description:
      "Mountains, road trips, new experiences and a little adrenaline.",
    icon: "🏔️",
    tag: "WILD • ACTIVE • FREE",
    gradient: "from-emerald-50 via-white to-cyan-50",
  },
  {
    title: "The Luxe Seeker",
    subtitle: "Luxury, Obviously",
    description:
      "Five-star stays, private experiences and unforgettable service.",
    icon: "🥂",
    tag: "LUXURY • PRIVATE • PREMIUM",
    gradient: "from-amber-50 via-white to-orange-50",
  },
  {
    title: "The Food Hunter",
    subtitle: "Eat. Explore. Repeat.",
    description:
      "Local flavours, hidden cafés, street food and unforgettable dinners.",
    icon: "🍜",
    tag: "FOOD • CULTURE • LOCAL",
    gradient: "from-orange-50 via-white to-rose-50",
  },
  {
    title: "The Wild Card",
    subtitle: "Surprise Me",
    description:
      "No fixed plan. Just send me somewhere exciting and unforgettable.",
    icon: "🎲",
    tag: "RANDOM • BOLD • DIFFERENT",
    gradient: "from-indigo-50 via-white to-slate-50",
  },
];

const durationOptions = [
  "3–4 Days",
  "5–6 Days",
  "7–9 Days",
  "10+ Days",
];

const budgetOptions = [
  {
    title: "Smart & Stylish",
    description: "Great experiences with thoughtful spending.",
    icon: "✨",
  },
  {
    title: "Comfort First",
    description: "Premium stays, comfort and memorable experiences.",
    icon: "🌟",
  },
  {
    title: "Luxury, Please",
    description: "Five-star stays and elevated private experiences.",
    icon: "🥂",
  },
];

const preferenceOptions = [
  { title: "Beach", icon: "🏖️" },
  { title: "Mountains", icon: "🏔️" },
  { title: "Snow", icon: "❄️" },
  { title: "Nature", icon: "🌿" },
  { title: "Food", icon: "🍜" },
  { title: "Shopping", icon: "🛍️" },
  { title: "Nightlife", icon: "🌃" },
  { title: "Adventure", icon: "🎢" },
  { title: "Relaxation", icon: "💆" },
  { title: "Instagram Spots", icon: "📸" },
  { title: "Culture", icon: "🏛️" },
  { title: "Wildlife", icon: "🐘" },
  { title: "Cruise", icon: "🚢" },
  { title: "Luxury", icon: "💎" },
  { title: "Honeymoon", icon: "💕" },
  { title: "Family Friendly", icon: "👨‍👩‍👧" },
];

type TravelDateType = "exact" | "flexible";

type CounterProps = {
  label: string;
  description: string;
  value: number;
  minimum?: number;
  onDecrease: () => void;
  onIncrease: () => void;
};

function TravellerCounter({
  label,
  description,
  value,
  minimum = 0,
  onDecrease,
  onIncrease,
}: CounterProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#e5dac5] bg-white p-5">
      <div>
        <h4 className="font-bold text-[#071329]">{label}</h4>

        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onDecrease}
          disabled={value <= minimum}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-xl font-medium text-[#071329] transition hover:border-amber-400 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-30"
        >
          −
        </button>

        <span className="w-7 text-center text-lg font-bold text-[#071329]">
          {value}
        </span>

        <button
          type="button"
          onClick={onIncrease}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#071329] text-xl font-medium text-white transition hover:bg-amber-400 hover:text-[#071329]"
        >
          +
        </button>
      </div>
    </div>
  );
}

export default function HomeTripPlanner() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(1);
  const [isPreparing, setIsPreparing] = useState(false);

  const [selectedVibe, setSelectedVibe] = useState("");

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);

  const [travelDateType, setTravelDateType] =
    useState<TravelDateType>("exact");

  const [travelDate, setTravelDate] = useState("");
  const [travelMonth, setTravelMonth] = useState("");

  const [duration, setDuration] = useState("");
  const [budget, setBudget] = useState("");

  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [requestedDestination, setRequestedDestination] = useState("");

  const today = useMemo(() => {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const day = String(currentDate.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }, []);

  const currentMonth = useMemo(() => {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");

    return `${year}-${month}`;
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const params = new URLSearchParams(window.location.search);
    const destinationFromUrl = params.get("destination")?.trim() || "";
    const shouldOpenPlanner = params.get("planner") === "open";

    if (!shouldOpenPlanner) return;

    resetPlanner();
    setRequestedDestination(destinationFromUrl);
    setOpen(true);

    const cleanUrl = `${window.location.pathname}${window.location.hash}`;
    window.history.replaceState({}, "", cleanUrl);
  }, [mounted]);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isPreparing) {
        closePlanner();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, isPreparing]);

  const resetPlanner = () => {
    setStep(1);
    setSelectedVibe("");

    setAdults(2);
    setChildren(0);
    setInfants(0);

    setTravelDateType("exact");
    setTravelDate("");
    setTravelMonth("");

    setDuration("");
    setBudget("");
    setSelectedPreferences([]);
    setName("");
    setEmail("");
    setPhone("");
    setIsPreparing(false);
    setIsSubmitting(false);
    setSubmitError("");
    setSubmitted(false);
  };

  const openPlanner = () => {
  resetPlanner();
  setRequestedDestination("");
  setOpen(true);

  if (typeof window !== "undefined" && "gtag" in window) {
    (window as any).gtag("event", "travel_vibe_open");
  }

  };

  const closePlanner = () => {
    if (isPreparing) return;

    setOpen(false);
    resetPlanner();
  };

  const canContinueToStepTwo = selectedVibe !== "";

  const hasValidTravelTiming =
    travelDateType === "exact"
      ? travelDate !== ""
      : travelMonth !== "";

  const canContinueToStepThree =
    hasValidTravelTiming && duration !== "" && budget !== "";

  const handleDateTypeChange = (dateType: TravelDateType) => {
    setTravelDateType(dateType);

    if (dateType === "exact") {
      setTravelMonth("");
    } else {
      setTravelDate("");
    }
  };

  const togglePreference = (preference: string) => {
    setSelectedPreferences((currentPreferences) => {
      const isSelected = currentPreferences.includes(preference);

      if (isSelected) {
        return currentPreferences.filter((item) => item !== preference);
      }

      if (currentPreferences.length >= 5) {
        return currentPreferences;
      }

      return [...currentPreferences, preference];
    });
  };

  const formatTravelDate = (date: string) => {
    if (!date) return "Not selected";

    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(`${date}T00:00:00`));
  };

  const formatTravelMonth = (monthValue: string) => {
    if (!monthValue) return "Not selected";

    const [year, month] = monthValue.split("-").map(Number);

    return new Intl.DateTimeFormat("en-IN", {
      month: "long",
      year: "numeric",
    }).format(new Date(year, month - 1, 1));
  };

  const createWhatsAppMessage = (skipPreferences = false) => {
    const preferenceText =
      skipPreferences || selectedPreferences.length === 0
        ? "No specific preferences selected"
        : selectedPreferences
            .map((preference) => `• ${preference}`)
            .join("\n");

    const travelTimingText =
      travelDateType === "exact"
        ? `Exact Date\n${formatTravelDate(travelDate)}`
        : `Flexible Dates\nPreferred Month: ${formatTravelMonth(travelMonth)}`;

    return `Hi Destination Travels 👋

I completed the Travel Planner and would like personalised destination suggestions.

✨ Travel Vibe
${selectedVibe}

👥 Travellers
• ${adults} ${adults === 1 ? "Adult" : "Adults"}
• ${children} ${children === 1 ? "Child" : "Children"}
• ${infants} ${infants === 1 ? "Infant" : "Infants"}

📅 Travel Timing
${travelTimingText}

🗓️ Duration
${duration}

💳 Travel Style
${budget}

❤️ Preferences
${preferenceText}

Please suggest the most suitable destinations and packages for me.`;
  };

  const buildTravelSummary = (skipPreferences = false) => {
    const preferenceText =
      skipPreferences || selectedPreferences.length === 0
        ? "No specific preferences selected"
        : selectedPreferences.join(", ");

    const travelTimingText =
      travelDateType === "exact"
        ? formatTravelDate(travelDate)
        : `Flexible - ${formatTravelMonth(travelMonth)}`;

    return {
      preferenceText,
      travelTimingText,
      totalTravellers: adults + children + infants,
    };
  };

  const submitEnquiry = async () => {
    if (isSubmitting || submitted) return;

    setIsSubmitting(true);
    setSubmitError("");

    const { preferenceText, travelTimingText, totalTravellers } =
      buildTravelSummary(false);

    const message = `Travel Vibe Enquiry
Destination: ${requestedDestination || "Open to suggestions"}
Vibe: ${selectedVibe}
Adults: ${adults}
Children: ${children}
Infants: ${infants}
Travel Timing: ${travelTimingText}
Duration: ${duration}
Travel Style: ${budget}
Preferences: ${preferenceText}`;

    const travelDateValue =
      travelDateType === "exact" ? travelDate : travelMonth;

    const { error } = await supabase.from("enquiries").insert({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      destination: requestedDestination || "Travel Vibe",
      travel_date: travelDateValue,
      travelers: String(totalTravellers),
      message,
      status: "new",
    });

    if (error) {
      console.error("Unable to save travel vibe enquiry:", error);
      setSubmitError(
        "We could not save your enquiry yet. Please try again in a moment."
      );
      setIsSubmitting(false);
      return;
    }

   // Track successful enquiry in Google Analytics
if (typeof window !== "undefined" && "gtag" in window) {
  (window as any).gtag("event", "generate_lead", {
    event_category: "Travel Vibe",
    event_label: selectedVibe,
    destination: requestedDestination || "Open to suggestions",
  });
}

setSubmitted(true);
setIsSubmitting(false);
  };

  const openWhatsApp = (skipPreferences = false) => {
    const message = createWhatsAppMessage(skipPreferences);

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <button
        type="button"
        onClick={openPlanner}
        className="rounded-full border border-white/40 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-slate-950"
      >
        ✨ What&apos;s My Travel Vibe?
      </button>

      {mounted && open &&
        createPortal(
        <div
          className="fixed inset-0 z-[99999] flex items-start justify-center overflow-y-auto bg-[#020817]/90 px-4 pb-8 pt-5 backdrop-blur-md sm:px-6 sm:pb-10 sm:pt-7"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !isPreparing) {
              closePlanner();
            }
          }}
        >
          <div className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/15 bg-[#fffaf0] shadow-[0_30px_100px_rgba(0,0,0,0.65)]">
            {!isPreparing && (
              <button
                type="button"
                onClick={closePlanner}
                aria-label="Close travel planner"
                className="absolute right-4 top-4 z-[100000] flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-2xl font-medium text-white backdrop-blur-md transition hover:rotate-90 hover:bg-white hover:text-[#071329] sm:right-6 sm:top-6"
              >
                ×
              </button>
            )}

            {isPreparing ? (
              <div className="flex min-h-[620px] items-center justify-center bg-[#071329] px-6 py-16 text-center text-white">
                <div className="max-w-xl">
<div className="relative mx-auto flex h-24 w-24 items-center justify-center">
  <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-amber-300/20 border-t-amber-300" />

  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-300/10 text-4xl shadow-[0_0_40px_rgba(252,211,77,0.25)]">
    ✈️
  </div>
</div>

                  <p className="mt-8 text-xs font-bold uppercase tracking-[0.35em] text-amber-300">
                    Destination Travels
                  </p>

                  <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
                    Curating your
                    <span className="block text-amber-300">
                      perfect getaway...
                    </span>
                  </h2>

                  <div className="mt-10 space-y-4 text-left">
                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-300 font-bold text-[#071329]">
                        ✓
                      </span>

                      <p className="text-sm text-slate-200">
                        Saving your travel vibe
                      </p>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-300 font-bold text-[#071329]">
                        ✓
                      </span>

                      <p className="text-sm text-slate-200">
                        Adding your trip details
                      </p>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                      <span className="flex h-8 w-8 animate-pulse items-center justify-center rounded-full border border-amber-300 text-amber-300">
                        •
                      </span>

                      <p className="text-sm text-slate-200">
                        Opening WhatsApp
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="relative overflow-hidden bg-[#071329] px-6 pb-8 pt-8 text-white sm:px-10 sm:pb-10 sm:pt-10">
                  <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-300/20 blur-3xl" />

                  <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-violet-400/10 blur-3xl" />

                  <div className="relative z-10 max-w-3xl pr-12">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300">
                        Luxury Travel Concierge
                      </p>

                      <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                        Step {step} of 4
                      </span>
                    </div>
<div className="mt-5 flex max-w-sm items-center gap-2">
  {[1, 2, 3, 4].map((progressStep) => (
    <div
      key={progressStep}
      className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
        progressStep <= step ? "bg-amber-300" : "bg-white/15"
      }`}
    />
  ))}
</div>
                    {step === 1 && (
                      <>
                        <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
                          What&apos;s your
                          <span className="block text-amber-300">
                            travel vibe?
                          </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                          Pick the personality that feels most like your next
                          escape.
                        </p>
                      </>
                    )}

                    {step === 2 && (
                      <>
                        <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
                          Tell us a little
                          <span className="block text-amber-300">
                            about your trip.
                          </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                          Share the essential details so our travel experts can
                          recommend the right options.
                        </p>
                      </>
                    )}

                    {step === 3 && (
                      <>
                        <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
                          Tell us what
                          <span className="block text-amber-300">
                            you would love.
                          </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                          Choose up to five preferences or skip this optional
                          step.
                        </p>
                      </>
                    )}

                    {step === 4 && (
                      <>
                        <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
                          Almost done.
                          <span className="block text-amber-300">
                            How can we reach you?
                          </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                          Share your contact details so our travel team can follow
                          up with suggestions that match your vibe.
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {step === 1 && (
                  <>
                    <div className="max-h-[65vh] overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
                      <div className="grid gap-5 md:grid-cols-2">
                        {travelVibes.map((vibe) => {
                          const isSelected =
                            selectedVibe === vibe.subtitle;

                          return (
                            <button
                              key={vibe.title}
                              type="button"
                              onClick={() => setSelectedVibe(vibe.subtitle)}
                              className={`group relative overflow-hidden rounded-[1.75rem] border p-6 text-left transition-all duration-500 sm:p-7 ${
                                isSelected
                                  ? "scale-[1.02] border-amber-500 shadow-[0_20px_50px_rgba(217,119,6,0.18)]"
                                  : "border-[#dfd4bf] hover:-translate-y-1.5 hover:border-amber-400 hover:shadow-2xl"
                              }`}
                            >
                              <div
                                className={`absolute inset-0 bg-gradient-to-br ${vibe.gradient} transition duration-500 ${
                                  isSelected
                                    ? "opacity-100"
                                    : "opacity-0 group-hover:opacity-100"
                                }`}
                              />

                              <div className="relative z-10">
                                <div className="flex items-start justify-between gap-4">
                                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-white text-4xl shadow-sm">
                                    {vibe.icon}
                                  </div>

                                  <div
                                    className={`flex h-8 w-8 items-center justify-center rounded-full border text-sm font-bold ${
                                      isSelected
                                        ? "scale-[1.02] border-amber-500 bg-amber-50 shadow-xl"
                                        : "border-slate-200 bg-white text-transparent"
                                    }`}
                                  >
                                    ✓
                                  </div>
                                </div>

                                <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
                                  {vibe.subtitle}
                                </p>

                                <h3 className="mt-2 text-3xl font-bold text-[#071329]">
                                  {vibe.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                  {vibe.description}
                                </p>

                                <div className="mt-6 inline-flex rounded-full bg-[#071329] px-4 py-2 text-[10px] font-bold tracking-[0.16em] text-white">
                                  {vibe.tag}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 border-t border-[#e3d8c2] bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                      <p className="text-sm text-slate-500">
                        {selectedVibe
                          ? `Your vibe: ${selectedVibe}`
                          : "Choose one vibe to continue."}
                      </p>

                      <button
                        type="button"
                        disabled={!canContinueToStepTwo}
                        onClick={() => setStep(2)}
                        className="rounded-full bg-[#071329] px-7 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:bg-amber-400 hover:text-[#071329] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        That&apos;s My Vibe →
                      </button>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div className="max-h-[65vh] overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
                      <div className="grid gap-8 lg:grid-cols-2">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
                            Your Travel Crew
                          </p>

                          <h3 className="mb-5 mt-2 text-3xl font-bold text-[#071329]">
                            Who&apos;s coming along?
                          </h3>

                          <div className="space-y-4">
                            <TravellerCounter
                              label="Adults"
                              description="Age 12 years and above"
                              value={adults}
                              minimum={1}
                              onDecrease={() =>
                                setAdults((current) =>
                                  Math.max(1, current - 1)
                                )
                              }
                              onIncrease={() =>
                                setAdults((current) => current + 1)
                              }
                            />

                            <TravellerCounter
                              label="Children"
                              description="Age 2 to 11 years"
                              value={children}
                              onDecrease={() =>
                                setChildren((current) =>
                                  Math.max(0, current - 1)
                                )
                              }
                              onIncrease={() =>
                                setChildren((current) => current + 1)
                              }
                            />

                            <TravellerCounter
                              label="Infants"
                              description="Below 2 years"
                              value={infants}
                              onDecrease={() =>
                                setInfants((current) =>
                                  Math.max(0, current - 1)
                                )
                              }
                              onIncrease={() =>
                                setInfants((current) => current + 1)
                              }
                            />
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
                            Your Travel Plans
                          </p>

                          <h3 className="mb-5 mt-2 text-3xl font-bold text-[#071329]">
                            When are we escaping?
                          </h3>

                          <p className="text-sm font-bold text-[#071329]">
                            Choose your date preference
                          </p>

                          <div className="mt-3 grid grid-cols-2 gap-3">
                            <button
                              type="button"
                              onClick={() => handleDateTypeChange("exact")}
                              className={`relative rounded-2xl border px-4 py-4 text-left transition ${
                                travelDateType === "exact"
                                  ? "border-amber-500 bg-amber-50 shadow-md"
                                  : "border-[#e5dac5] bg-white hover:border-amber-400"
                              }`}
                            >
                              <span className="text-2xl">📅</span>

                              <span className="mt-2 block text-sm font-bold text-[#071329]">
                                Exact Date
                              </span>

                              <span className="mt-1 block text-xs leading-5 text-slate-500">
                                I know my travel date
                              </span>

                              {travelDateType === "exact" && (
                                <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-[#071329]">
                                  ✓
                                </span>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDateTypeChange("flexible")}
                              className={`relative rounded-2xl border px-4 py-4 text-left transition ${
                                travelDateType === "flexible"
                                  ? "border-amber-500 bg-amber-50 shadow-md"
                                  : "border-[#e5dac5] bg-white hover:border-amber-400"
                              }`}
                            >
                              <span className="text-2xl">🗓️</span>

                              <span className="mt-2 block text-sm font-bold text-[#071329]">
                                Flexible Dates
                              </span>

                              <span className="mt-1 block text-xs leading-5 text-slate-500">
                                I only know the month
                              </span>

                              {travelDateType === "flexible" && (
                                <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-[#071329]">
                                  ✓
                                </span>
                              )}
                            </button>
                          </div>

                          {travelDateType === "exact" ? (
                            <div className="mt-6">
                              <label
                                htmlFor="travel-date"
                                className="text-sm font-bold text-[#071329]"
                              >
                                Tentative travel date
                              </label>

                              <input
                                id="travel-date"
                                type="date"
                                min={today}
                                value={travelDate}
                                onChange={(event) =>
                                  setTravelDate(event.target.value)
                                }
                                className="mt-3 w-full rounded-2xl border border-[#e5dac5] bg-white px-5 py-4 text-[#071329] outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                              />
                            </div>
                          ) : (
                            <div className="mt-6">
                              <label
                                htmlFor="travel-month"
                                className="text-sm font-bold text-[#071329]"
                              >
                                Preferred travel month
                              </label>

                              <input
                                id="travel-month"
                                type="month"
                                min={currentMonth}
                                value={travelMonth}
                                onChange={(event) =>
                                  setTravelMonth(event.target.value)
                                }
                                className="mt-3 w-full rounded-2xl border border-[#e5dac5] bg-white px-5 py-4 text-[#071329] outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                              />

                              <p className="mt-2 text-xs leading-5 text-slate-500">
                                You can finalise the exact dates later with our
                                travel team.
                              </p>
                            </div>
                          )}

                          <p className="mt-6 text-sm font-bold text-[#071329]">
                            How long?
                          </p>

                          <div className="mt-3 grid grid-cols-2 gap-3">
                            {durationOptions.map((option) => (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setDuration(option)}
                                className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${
                                  duration === option
                                    ? "border-amber-500 bg-amber-100 text-[#071329]"
                                    : "border-[#e5dac5] bg-white text-slate-600 hover:border-amber-400"
                                }`}
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-10 border-t border-[#e3d8c2] pt-8">
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
                          Travel Style
                        </p>

                        <h3 className="mt-2 text-3xl font-bold text-[#071329]">
                          How do you want to travel?
                        </h3>

                        <div className="mt-5 grid gap-4 md:grid-cols-3">
                          {budgetOptions.map((option) => {
                            const isSelected = budget === option.title;

                            return (
                              <button
                                key={option.title}
                                type="button"
                                onClick={() => setBudget(option.title)}
                                className={`relative rounded-[1.5rem] border p-5 text-left transition ${
                                  isSelected
                                    ? "scale-[1.02] border-amber-500 bg-amber-50 shadow-xl"
                                    : "border-[#e5dac5] bg-white hover:-translate-y-1 hover:border-amber-400 hover:shadow-lg"
                                }`}
                              >
                                <div className="text-3xl">{option.icon}</div>

                                <h4 className="mt-4 text-lg font-bold text-[#071329]">
                                  {option.title}
                                </h4>

                                <p className="mt-2 text-xs leading-6 text-slate-500">
                                  {option.description}
                                </p>

                                {isSelected && (
                                  <div className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-[#071329]">
                                    ✓
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 border-t border-[#e3d8c2] bg-white px-5 py-5 sm:px-8">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="rounded-full border border-slate-200 px-7 py-3.5 text-sm font-bold text-[#071329] hover:border-amber-400 hover:bg-amber-50"
                      >
                        ← Back
                      </button>

                      <button
                        type="button"
                        disabled={!canContinueToStepThree}
                        onClick={() => setStep(3)}
                        className="rounded-full bg-[#071329] px-7 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-white hover:bg-amber-400 hover:text-[#071329] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        Almost There →
                      </button>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <div className="max-h-[65vh] overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700">
                            Your Perfect Holiday
                          </p>

                          <h3 className="mt-2 text-3xl font-bold text-[#071329]">
                            What would you love?
                          </h3>

                          <p className="mt-3 text-sm text-slate-600">
                            Choose up to five preferences. This step is
                            optional.
                          </p>
                        </div>

                        <div className="rounded-full border border-[#e5dac5] bg-white px-4 py-2 text-xs font-bold">
                          {selectedPreferences.length}/5 selected
                        </div>
                      </div>

                      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                        {preferenceOptions.map((preference) => {
                          const isSelected =
                            selectedPreferences.includes(preference.title);

                          const reachedLimit =
                            selectedPreferences.length >= 5 && !isSelected;

                          return (
                            <button
                              key={preference.title}
                              type="button"
                              disabled={reachedLimit}
                              onClick={() =>
                                togglePreference(preference.title)
                              }
                              className={`relative flex min-h-32 flex-col items-center justify-center rounded-[1.5rem] border p-4 transition ${
                                isSelected
                                  ? "border-amber-500 bg-amber-50 shadow-lg"
                                  : "border-[#e5dac5] bg-white hover:-translate-y-1 hover:border-amber-400 hover:shadow-lg"
                              } disabled:cursor-not-allowed disabled:opacity-40`}
                            >
                              {isSelected && (
                                <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-[#071329]">
                                  ✓
                                </div>
                              )}

                              <span className="text-4xl">
                                {preference.icon}
                              </span>

                              <span className="mt-3 text-sm font-bold text-[#071329]">
                                {preference.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {selectedPreferences.length >= 5 && (
                        <p className="mt-5 text-center text-sm font-medium text-amber-700">
                          You have selected five preferences. Remove one to
                          choose another.
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-4 border-t border-[#e3d8c2] bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="rounded-full border border-slate-200 px-7 py-3.5 text-sm font-bold text-[#071329] hover:border-amber-400 hover:bg-amber-50"
                      >
                        ← Back
                      </button>

                      <div className="flex flex-col gap-3 sm:flex-row">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPreferences([]);
                            setStep(4);
                          }}
                          className="rounded-full px-6 py-3 text-sm font-bold text-slate-500 hover:bg-slate-100 hover:text-[#071329]"
                        >
                          Skip Preferences
                        </button>

                        <button
                          type="button"
                          onClick={() => setStep(4)}
                          className="rounded-full bg-[#071329] px-7 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-white hover:bg-amber-400 hover:text-[#071329]"
                        >
                          Continue →
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {step === 4 && (
                  <>
                    {submitted ? (
                      <div className="flex min-h-[440px] items-center justify-center px-5 py-10 sm:px-8">
                        <div className="max-w-xl text-center">
                          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-700">
                            ✓
                          </div>

                          <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
                            Enquiry submitted
                          </p>

                          <h3 className="mt-3 text-4xl font-bold text-[#071329]">
                            We&apos;ve got your travel vibe.
                          </h3>

                          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            Our team will review your preferences and contact you
                            with personalised destination ideas. WhatsApp is
                            optional if you want to chat right away.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="max-h-[65vh] overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
                        <div className="mx-auto max-w-2xl">
                          <div className="grid gap-4">
                            <div>
                              <label
                                htmlFor="travel-vibe-name"
                                className="text-sm font-bold text-[#071329]"
                              >
                                Your name
                              </label>

                              <input
                                id="travel-vibe-name"
                                type="text"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                autoComplete="name"
                                placeholder="Your full name"
                                className="mt-3 w-full rounded-2xl border border-[#e5dac5] bg-white px-5 py-4 text-[#071329] outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="travel-vibe-email"
                                className="text-sm font-bold text-[#071329]"
                              >
                                Email
                              </label>

                              <input
                                id="travel-vibe-email"
                                type="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                autoComplete="email"
                                placeholder="you@example.com"
                                className="mt-3 w-full rounded-2xl border border-[#e5dac5] bg-white px-5 py-4 text-[#071329] outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="travel-vibe-phone"
                                className="text-sm font-bold text-[#071329]"
                              >
                                Phone
                              </label>

                              <input
                                id="travel-vibe-phone"
                                type="tel"
                                value={phone}
                                onChange={(event) => setPhone(event.target.value)}
                                autoComplete="tel"
                                placeholder="+91 98765 43210"
                                className="mt-3 w-full rounded-2xl border border-[#e5dac5] bg-white px-5 py-4 text-[#071329] outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                              />
                            </div>
                          </div>

                          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-6 text-slate-600">
                            Submit saves your enquiry to our travel team. WhatsApp
                            is a separate option and only opens if you choose it.
                          </div>

                          {submitError && (
                            <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm font-semibold text-rose-700">
                              {submitError}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col gap-4 border-t border-[#e3d8c2] bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                      {submitted ? (
                        <>
                          <button
                            type="button"
                            onClick={closePlanner}
                            className="rounded-full border border-slate-200 px-7 py-3.5 text-sm font-bold text-[#071329] hover:border-amber-400 hover:bg-amber-50"
                          >
                            Close
                          </button>

                          <button
                            type="button"
                            onClick={() => openWhatsApp(false)}
                            className="rounded-full bg-[#176b4d] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#20855f]"
                          >
                            Chat on WhatsApp
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => setStep(3)}
                            className="rounded-full border border-slate-200 px-7 py-3.5 text-sm font-bold text-[#071329] hover:border-amber-400 hover:bg-amber-50"
                          >
                            ← Back
                          </button>

                          <div className="flex flex-col gap-3 sm:flex-row">
                            <button
                              type="button"
                              onClick={() => openWhatsApp(false)}
                              className="rounded-full border border-[#176b4d] bg-white px-6 py-3.5 text-sm font-bold text-[#176b4d] hover:bg-emerald-50"
                            >
                              WhatsApp Us
                            </button>

                            <button
                              type="button"
                              disabled={
                                isSubmitting ||
                                name.trim() === "" ||
                                email.trim() === "" ||
                                phone.trim() === ""
                              }
                              onClick={submitEnquiry}
                              className="rounded-full bg-[#071329] px-7 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-white hover:bg-amber-400 hover:text-[#071329] disabled:cursor-not-allowed disabled:opacity-35"
                            >
                              {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}