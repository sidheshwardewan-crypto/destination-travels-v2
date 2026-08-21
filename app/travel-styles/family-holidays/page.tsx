"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

const destinations = [
  {
    name: "Singapore",
    tagline: "Theme parks, city attractions and easy family fun.",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1400&q=90",
    href: "/international/singapore",
  },
  {
    name: "Dubai",
    tagline: "Iconic attractions, desert adventures and family-friendly luxury.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=90",
    href: "/international/dubai",
  },
  {
    name: "Thailand",
    tagline: "Beaches, culture, attractions and something for every age.",
    image:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1400&q=90",
    href: "/international/thailand",
  },
  {
    name: "Goa",
    tagline: "Beach resorts, relaxed days and easy family getaways.",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=90",
    href: "/domestic/goa",
  },
  {
    name: "Andaman",
    tagline: "Island adventures, clear water and memorable family escapes.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=90",
    href: "/domestic/andaman",
  },
  {
    name: "Kerala",
    tagline: "Backwaters, greenery and peaceful family journeys.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=90",
    href: "/domestic/kerala",
  },
];

export default function FamilyHolidaysPage() {
  const [pageContent, setPageContent] = useState({
    hero_eyebrow: "Family Holidays",
    hero_title: "More time together.",
    hero_highlight: "More memories to keep.",
    hero_description:
      "Comfortable, enjoyable and thoughtfully planned holidays for families who want to explore without the stress.",
    hero_image:
      "https://images.unsplash.com/photo-1504150558240-0b4fd8946624?auto=format&fit=crop&w=2000&q=90",
    secondary_heading: "Popular Family Destinations",
    section_heading: "Trips everyone in the family can enjoy.",
    section_text:
      "From easy international city breaks to relaxing beach holidays, choose destinations with something memorable for every generation.",
    cta_eyebrow: "Plan your family holiday",
    cta_heading: "Tell us who’s travelling. We’ll plan the rest.",
    cta_text:
      "Share your dates, family size, budget and destination ideas and we’ll help create a holiday everyone can look forward to.",
    cta_label: "Plan Family Holiday",
  });

  const [whatsapp, setWhatsapp] = useState("919418041414");

  useEffect(() => {
    const loadPageContent = async () => {
      const [{ data: pageData, error: pageError }, { data: settingsData }] =
        await Promise.all([
          supabase.from("page_content").select("content").eq("page_key", "family-holidays").single(),
          supabase.from("site_settings").select("whatsapp").eq("id", 1).maybeSingle(),
        ]);

      if (pageError) console.error("Family Holidays CMS load failed:", pageError);

      if (pageData?.content) {
        setPageContent((current) => ({
          ...current,
          ...(pageData.content as Record<string, string>),
        }));
      }

      if (settingsData?.whatsapp) setWhatsapp(settingsData.whatsapp);
    };

    loadPageContent();
  }, []);

  return (
    <main className="min-h-screen bg-[#fffaf0]">
      {/* Hero */}
      <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-slate-950 text-white">
        <img
          src={pageContent.hero_image}
          alt="Family holiday"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-950/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-36 lg:px-10">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-amber-300">
              {pageContent.hero_eyebrow}
            </p>

            <h1 className="mt-5 text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
              {pageContent.hero_title}
              <span className="block text-amber-300">
                {pageContent.hero_highlight}
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200 md:text-xl">
              {pageContent.hero_description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
                Family-Friendly Stays
              </span>

              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
                Easy Transfers
              </span>

              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
                Flexible Itineraries
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="relative overflow-hidden py-24">
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky-100/70 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-500">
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
                className="group relative isolate min-h-[430px] overflow-hidden rounded-[2rem] bg-slate-900 shadow-[0_20px_55px_rgba(15,23,42,0.14)] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-slate-950/10 transition duration-500 group-hover:bg-slate-950/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />

                <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-slate-950/30 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-xl">
                  Family Pick
                </div>

                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-300">
                    Easy Family Escape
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

      {/* Why families choose us */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-500">
              Designed for families
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
              Smooth planning. Happy travellers.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "⌂",
                title: "Comfortable Stays",
                text: "Family-friendly hotels and resorts selected for space, comfort and convenience.",
              },
              {
                icon: "◎",
                title: "Balanced Itineraries",
                text: "Enough sightseeing to keep things exciting without making the holiday exhausting.",
              },
              {
                icon: "✓",
                title: "Smooth Transfers",
                text: "Planned transport and transfers make moving with the whole family easier.",
              },
              {
                icon: "✦",
                title: "Flexible Planning",
                text: "Hotels, activities, duration and pace can be tailored around your family.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[1.8rem] border border-slate-200 bg-[#fffaf0] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-xl font-bold text-amber-700">
                  {item.icon}
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-300">
            {pageContent.cta_eyebrow}
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
            {pageContent.cta_heading}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {pageContent.cta_text}
          </p>

          <a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
              "Hi, I would like to plan a family holiday."
            )}`}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-amber-400 px-8 py-4 font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300"
          >
            {pageContent.cta_label}
            <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}