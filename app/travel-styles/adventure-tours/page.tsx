


"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

const destinations = [
  {
    name: "Himachal Pradesh",
    tagline: "Mountain trails, valleys and outdoor adventures.",
    experience: "Trekking · Mountains · Outdoors",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1400&q=90",
    href: "/domestic/himachal-pradesh",
  },
  {
    name: "Andaman",
    tagline: "Clear waters, island adventures and underwater experiences.",
    experience: "Diving · Islands · Water Sports",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=90",
    href: "/domestic/andaman",
  },
  {
    name: "Goa",
    tagline: "Beach adventures, water sports and energetic coastal escapes.",
    experience: "Water Sports · Beaches · Fun",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=90",
    href: "/domestic/goa",
  },
  {
    name: "Thailand",
    tagline: "Island hopping, tropical adventures and unforgettable experiences.",
    experience: "Islands · Adventure · Exploration",
    image:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1400&q=90",
    href: "/international/thailand",
  },
  {
    name: "Bali",
    tagline: "Volcanoes, rafting, surfing and wild tropical landscapes.",
    experience: "Rafting · Surfing · Volcanoes",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=90",
    href: "/international/bali",
  },
  {
    name: "Dubai",
    tagline: "Desert adventures, dune drives and adrenaline-filled experiences.",
    experience: "Desert · Dunes · Experiences",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=90",
    href: "/international/dubai",
  },
];

const experiences = [
  {
    icon: "△",
    title: "Mountain Adventures",
    text: "Explore dramatic landscapes, mountain roads, trekking routes and unforgettable high-altitude scenery.",
  },
  {
    icon: "≈",
    title: "Water Adventures",
    text: "From diving and snorkelling to rafting and water sports, discover adventures beyond the shoreline.",
  },
  {
    icon: "◎",
    title: "Road Trips",
    text: "Take the scenic route through landscapes designed for memorable journeys with friends and family.",
  },
  {
    icon: "✦",
    title: "Unique Experiences",
    text: "Desert safaris, volcano excursions, island hopping and activities that make every trip different.",
  },
];

export default function AdventureToursPage() {
  const [pageContent, setPageContent] = useState({
    hero_eyebrow: "Adventure Tours",
    hero_title: "Go further.",
    hero_highlight: "Come back with stories.",
    hero_description:
      "Mountains, oceans, deserts and wild landscapes. Discover journeys designed for travellers who want more than just sightseeing.",
    hero_image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2200&q=90",
    secondary_heading: "Popular Adventure Destinations",
    section_heading: "Choose your next adventure.",
    section_text:
      "From mountain escapes to tropical islands and desert experiences, every destination offers a different way to explore.",
    cta_eyebrow: "Start Exploring",
    cta_heading: "Ready for something unforgettable?",
    cta_text:
      "Tell us where you want to go, who you’re travelling with and what kind of adventure you have in mind.",
    cta_label: "Plan My Adventure",
  });
  const [whatsapp, setWhatsapp] = useState("919418041414");

  useEffect(() => {
    const loadPageContent = async () => {
      const [{ data: pageData, error: pageError }, { data: settingsData }] =
        await Promise.all([
          supabase.from("page_content").select("content").eq("page_key", "adventure-tours").single(),
          supabase.from("site_settings").select("whatsapp").eq("id", 1).maybeSingle(),
        ]);
      if (pageError) console.error("Adventure Tours CMS load failed:", pageError);
      if (pageData?.content) setPageContent((current) => ({ ...current, ...(pageData.content as Record<string,string>) }));
      if (settingsData?.whatsapp) setWhatsapp(settingsData.whatsapp);
    };
    loadPageContent();
  }, []);

  return (
    <main className="min-h-screen bg-[#f7f4ee]">
      {/* HERO */}
      <section className="relative flex min-h-[82vh] items-end overflow-hidden bg-slate-950 text-white">
        <img
          src={pageContent.hero_image}
          alt="Adventure in the mountains"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-950/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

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

            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/80 md:text-xl">
              {pageContent.hero_description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#adventure-destinations"
                className="group inline-flex items-center gap-3 rounded-full bg-amber-400 px-8 py-4 font-bold text-slate-950 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300"
              >
                Explore Adventures

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
              "Hi, I would like to plan an adventure holiday."
            )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-slate-950"
              >
                {pageContent.cta_label}
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              {[
                "Mountains",
                "Water Sports",
                "Road Trips",
                "Island Adventures",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm text-white/80 backdrop-blur-xl"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section
        id="adventure-destinations"
        className="relative overflow-hidden py-24"
      >
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky-100/70 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-600">
              {pageContent.secondary_heading}
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-slate-950 md:text-5xl">
              {pageContent.section_heading}
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              {pageContent.section_text}
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination) => (
              <Link
                key={destination.name}
                href={destination.href}
                className="group relative isolate min-h-[450px] overflow-hidden rounded-[2rem] bg-slate-900 shadow-[0_20px_55px_rgba(15,23,42,0.14)] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-slate-950/10 transition duration-500 group-hover:bg-slate-950/25" />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />

                <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-slate-950/35 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-xl">
                  Adventure Pick
                </div>

                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
                    {destination.experience}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold">
                    {destination.name}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-white/75">
                    {destination.tagline}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-5">
                    <span className="text-sm font-bold text-amber-200">
                      Explore destination
                    </span>

                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-lg transition-all duration-300 group-hover:rotate-45 group-hover:border-amber-300 group-hover:bg-amber-400 group-hover:text-slate-950">
                      ↗
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ADVENTURE TYPES */}
      <section className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-300">
              Find your thrill
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
              Adventure looks different
              <span className="block text-amber-300">
                for everyone.
              </span>
            </h2>

            <p className="mt-5 text-lg leading-8 text-white/65">
              Your trip can be as active or relaxed as you want. Choose the
              experiences that fit your idea of adventure.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {experiences.map((experience) => (
              <div
                key={experience.title}
                className="group rounded-[1.8rem] border border-white/10 bg-white/[0.05] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-white/[0.08]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-400/10 text-xl font-bold text-amber-300 transition-all duration-300 group-hover:bg-amber-400 group-hover:text-slate-950">
                  {experience.icon}
                </div>

                <h3 className="mt-5 text-xl font-bold">
                  {experience.title}
                </h3>

                <p className="mt-3 leading-7 text-white/65">
                  {experience.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM ADVENTURES */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:px-10">
          <div className="relative overflow-hidden rounded-[2rem]">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=90"
              alt="Outdoor adventure"
              className="h-[520px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-slate-950/40 p-5 text-white backdrop-blur-xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
                Your adventure. Your pace.
              </p>

              <p className="mt-2 text-xl font-bold">
                Build the trip around the experiences you actually want.
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-600">
              Custom Adventures
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-slate-950 md:text-5xl">
              Not every adventure
              <span className="block text-amber-600">
                needs the same itinerary.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Choose your destination, travel dates, comfort level and the
              experiences you want included. Your journey can then be built
              around your group instead of forcing you into a fixed itinerary.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Flexible trip duration",
                "Custom hotel category",
                "Private transfers",
                "Activity selection",
                "Group-friendly planning",
                "Domestic & international",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-[#f7f4ee] p-4 font-semibold text-slate-800"
                >
                  <span className="mr-2 text-amber-600">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-amber-500 py-24 text-slate-950">
        <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-white/20 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-slate-950/60">
            {pageContent.cta_eyebrow}
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
            {pageContent.cta_heading}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-900/70">
            {pageContent.cta_text}
          </p>

          <a
            href="https://wa.me/919418041414?text=Hi%2C%20I%20would%20like%20to%20plan%20an%20adventure%20holiday."
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-slate-950 px-8 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900"
          >
            Plan My Adventure
            <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}