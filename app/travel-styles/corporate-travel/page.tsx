"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
export default function CorporateTravelPage() {
  const [pageContent, setPageContent] = useState({
    hero_eyebrow: "Corporate Travel",
    hero_title: "Business travel,",
    hero_highlight: "planned beyond the basics.",
    hero_description:
      "From conferences and incentive travel to team trips and complete corporate movement, we manage the details so your people can stay focused on the purpose of the journey.",
    hero_image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=2200&q=90",
    secondary_heading: "Professional travel solutions",
    section_heading: "Every business journey needs reliable coordination.",
    section_text:
      "Corporate travel involves more than booking rooms and tickets. We help organise complete journeys around group size, business purpose, schedule, destination and budget.",
    cta_eyebrow: "Corporate Enquiries",
    cta_heading: "Planning travel for your team or organisation?",
    cta_text:
      "Share your destination, travel dates, group size and requirements. We’ll help build a practical travel plan around your organisation.",
    cta_label: "Start Corporate Enquiry",
  });
  const [whatsapp, setWhatsapp] = useState("919418041414");

  useEffect(() => {
    const loadPageContent = async () => {
      const [{ data: pageData, error: pageError }, { data: settingsData }] =
        await Promise.all([
          supabase.from("page_content").select("content").eq("page_key", "corporate-travel").single(),
          supabase.from("site_settings").select("whatsapp").eq("id", 1).maybeSingle(),
        ]);
      if (pageError) console.error("Corporate Travel CMS load failed:", pageError);
      if (pageData?.content) setPageContent((current) => ({ ...current, ...(pageData.content as Record<string,string>) }));
      if (settingsData?.whatsapp) setWhatsapp(settingsData.whatsapp);
    };
    loadPageContent();
  }, []);

  const services = [
    {
      icon: "✦",
      title: "MICE Travel",
      text: "Meetings, incentives, conferences and exhibitions planned with smooth logistics and professional coordination.",
    },
    {
      icon: "◎",
      title: "Corporate Group Tours",
      text: "Structured group travel for teams, departments and company retreats with complete planning support.",
    },
    {
      icon: "↗",
      title: "Incentive Travel",
      text: "Rewarding travel experiences designed for employee recognition, motivation and team engagement.",
    },
    {
      icon: "⌂",
      title: "Hotels & Stays",
      text: "Business-friendly accommodation selected around location, budget, comfort and group requirements.",
    },
    {
      icon: "✈",
      title: "Flights & Transfers",
      text: "Coordinated air travel, airport transfers and local transportation for individuals and groups.",
    },
    {
      icon: "◇",
      title: "Events & Conferences",
      text: "Travel support for conferences, exhibitions, off-sites and business events in India and abroad.",
    },
  ];

  const benefits = [
    "Single-point travel coordination",
    "Flexible group planning",
    "Domestic and international options",
    "Custom budgets and itineraries",
    "Business-friendly hotels",
    "On-trip travel assistance",
  ];

  return (
    <main className="min-h-screen bg-[#f7f4ee]">
      {/* Hero */}
      <section className="relative flex min-h-[80vh] items-end overflow-hidden bg-[#17130f] text-white">
        <img
          src={pageContent.hero_image}
          alt="Corporate travel and events"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#17130f]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#17130f] via-[#17130f]/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#17130f] via-transparent to-[#17130f]/30" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-36 lg:px-10">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-amber-400" />

              <p className="text-sm font-bold uppercase tracking-[0.35em] text-amber-300">
                {pageContent.hero_eyebrow}
              </p>
            </div>

            <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
              {pageContent.hero_title}
              <span className="block text-amber-300">{pageContent.hero_highlight}</span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75 md:text-xl">
              {pageContent.hero_description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                  "Hi, I would like to discuss corporate travel requirements."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-amber-400 px-8 py-4 font-bold text-[#17130f] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300"
              >
                Talk to Corporate Travel Team
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#services"
                className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#17130f]"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-12 grid max-w-3xl grid-cols-3 gap-4">
              {[
                ["MICE", "Meetings & Events"],
                ["Groups", "Team Travel"],
                ["Custom", "Corporate Planning"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-xl"
                >
                  <p className="text-xl font-bold text-amber-300 md:text-2xl">
                    {value}
                  </p>

                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-white/55">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-600">
              {pageContent.secondary_heading}
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-[#211a16] md:text-5xl">
              {pageContent.section_heading}
            </h2>

            <p className="mt-6 text-lg leading-8 text-stone-600">
              {pageContent.section_text}
            </p>

            <p className="mt-5 text-lg leading-8 text-stone-600">
              Whether it is an incentive trip, conference, team retreat or
              company movement, the plan can be tailored around your exact
              requirements.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-[#211a16] shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=90"
              alt="Professional corporate environment"
              className="h-[500px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#17130f]/80 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-[#17130f]/55 p-5 text-white backdrop-blur-xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
                Built around your company
              </p>

              <p className="mt-2 text-xl font-bold">
                Flexible planning for teams of every size.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-[#211a16] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-300">
              Corporate Services
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
              Travel support from
              <span className="block text-amber-300">
                planning to arrival.
              </span>
            </h2>

            <p className="mt-5 text-lg leading-8 text-white/65">
              Choose the services you need or combine them into one complete
              corporate travel plan.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-[1.8rem] border border-white/10 bg-white/[0.05] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-white/[0.08]"
              >
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-400/10 text-xl font-bold text-amber-300 transition-all duration-300 group-hover:bg-amber-400 group-hover:text-[#211a16]">
                  {service.icon}
                </div>

                <h3 className="mt-5 text-2xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-white/65">
                  {service.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-600">
              Why work with us
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-[#211a16] md:text-5xl">
              Less coordination.
              <span className="block text-amber-600">
                More control.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-stone-600">
              Corporate travel becomes easier when flights, hotels, transfers
              and sightseeing are planned as one connected journey.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="rounded-2xl border border-stone-200 bg-[#f7f4ee] p-5 font-semibold text-[#211a16]"
              >
                <span className="mr-3 text-amber-600">✓</span>
                {benefit}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#b9782d] py-24 text-white">
        <div className="pointer-events-none absolute -left-36 top-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-36 bottom-0 h-80 w-80 rounded-full bg-black/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/70">
            {pageContent.cta_eyebrow}
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
            {pageContent.cta_heading}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/80">
            {pageContent.cta_text}
          </p>

          <a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
              "Hi, I would like to discuss a corporate travel requirement."
            )}`}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#211a16] px-8 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-black"
          >
            {pageContent.cta_label}
            <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}