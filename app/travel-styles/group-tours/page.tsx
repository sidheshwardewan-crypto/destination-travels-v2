"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

const destinations = [
  {
    name: "Goa",
    tagline: "Beaches, nightlife and easy group fun.",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=90",
    href: "/domestic/goa",
  },
  {
    name: "Thailand",
    tagline: "Islands, nightlife, culture and shared adventures.",
    image:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1400&q=90",
    href: "/international/thailand",
  },
  {
    name: "Dubai",
    tagline: "Luxury, attractions and experiences made for groups.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=90",
    href: "/international/dubai",
  },
  {
    name: "Himachal Pradesh",
    tagline: "Mountain escapes, road trips and unforgettable group memories.",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1400&q=90",
    href: "/domestic/himachal-pradesh",
  },
  {
    name: "Singapore",
    tagline: "Easy city travel, attractions and smooth group planning.",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1400&q=90",
    href: "/international/singapore",
  },
  {
    name: "Rajasthan",
    tagline: "Royal cities, desert experiences and culture-rich journeys.",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=90",
    href: "/domestic/rajasthan",
  },
];

export default function GroupToursPage() {
  const [pageContent, setPageContent] = useState({
    hero_eyebrow: "Group Tours",
    hero_title: "Better together.",
    hero_highlight: "Bigger memories, less stress.",
    hero_description:
      "Smoothly planned group holidays for friends, clubs, families and communities who want to travel together without the chaos.",
    hero_image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=2000&q=90",
    secondary_heading: "Popular Group Destinations",
    section_heading: "Destinations made for shared adventures.",
    section_text:
      "From beaches and cities to mountains and royal escapes, these are some of the easiest and most exciting destinations to enjoy as a group.",
    cta_eyebrow: "Plan your group trip",
    cta_heading: "Travelling together should feel easy.",
    cta_text:
      "Share your group size, dates, budget and destination ideas. We’ll help build a trip that works for everyone.",
    cta_label: "Plan Group Tour",
  });
  const [whatsapp, setWhatsapp] = useState("919418041414");

  useEffect(() => {
    const loadPageContent = async () => {
      const [{ data: pageData, error: pageError }, { data: settingsData }] =
        await Promise.all([
          supabase.from("page_content").select("content").eq("page_key", "group-tours").single(),
          supabase.from("site_settings").select("whatsapp").eq("id", 1).maybeSingle(),
        ]);
      if (pageError) console.error("Group Tours CMS load failed:", pageError);
      if (pageData?.content) setPageContent((current) => ({ ...current, ...(pageData.content as Record<string,string>) }));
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
          alt="Group travel experience"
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
              <span className="block text-amber-300">{pageContent.hero_highlight}</span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200 md:text-xl">
              {pageContent.hero_description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
                Group-Friendly Stays
              </span>

              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
                Coordinated Transfers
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
                  Group Pick
                </div>

                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-300">
                    Shared Adventure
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

      {/* Why groups choose us */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-500">
              Made for groups
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
              One plan. Everyone together.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "◎",
                title: "Group Coordination",
                text: "Travel, transfers and activities planned around the entire group.",
              },
              {
                icon: "⌂",
                title: "Group-Friendly Stays",
                text: "Hotels and resorts selected for comfort, convenience and group size.",
              },
              {
                icon: "✓",
                title: "Smooth Logistics",
                text: "Organised movement and sightseeing so nobody has to manage the details.",
              },
              {
                icon: "✦",
                title: "Custom Plans",
                text: "Trips can be adapted around your group size, budget and travel style.",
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
              "Hi, I would like to plan a group tour."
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