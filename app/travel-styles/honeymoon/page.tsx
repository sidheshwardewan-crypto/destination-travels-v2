"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

const destinations = [
  {
    name: "Bali",
    tagline: "Temples, private villas and tropical romance.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=90",
    href: "/international/bali",
  },
  {
    name: "Maldives",
    tagline: "Overwater villas, clear lagoons and pure privacy.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=90",
    href: "/international/maldives",
  },
  {
    name: "Paris",
    tagline: "Iconic romance, elegant streets and timeless evenings.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=90",
    href: "/international/paris",
  },
  {
    name: "Singapore",
    tagline: "Modern luxury, rooftop views and stylish city escapes.",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1400&q=90",
    href: "/international/singapore",
  },
  {
    name: "Thailand",
    tagline: "Island sunsets, beach resorts and unforgettable nights.",
    image:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1400&q=90",
    href: "/international/thailand",
  },
  {
    name: "Andaman",
    tagline: "Quiet beaches, turquoise water and island moments for two.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=90",
    href: "/domestic/andaman",
  },
];

export default function HoneymoonPage() {
  const [pageContent, setPageContent] = useState({
    hero_eyebrow: "Honeymoon Escapes",
    hero_title: "Romantic journeys,",
    hero_highlight: "made for two.",
    hero_description:
      "Private stays, beautiful destinations and unforgettable moments designed around the way you want to celebrate together.",
    hero_image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=90",
    secondary_heading: "Popular Honeymoon Destinations",
    section_heading: "Where will your story begin?",
    section_text:
      "Explore handpicked romantic destinations, from tropical islands and elegant cities to private beach escapes.",
    cta_eyebrow: "Plan your honeymoon",
    cta_heading:
      "Your first big journey together should feel unforgettable.",
    cta_text:
      "Share your dates, budget and dream destination. We’ll help create a honeymoon designed around both of you.",
    cta_label: "Plan My Honeymoon",
  });

  const [whatsapp, setWhatsapp] = useState("919418041414");

  useEffect(() => {
    const loadPageContent = async () => {
      const [{ data: pageData, error: pageError }, { data: settingsData }] =
        await Promise.all([
          supabase
            .from("page_content")
            .select("content")
            .eq("page_key", "honeymoon")
            .single(),
          supabase
            .from("site_settings")
            .select("whatsapp")
            .eq("id", 1)
            .maybeSingle(),
        ]);

      if (pageError) {
        console.error("Honeymoon CMS load failed:", pageError);
      }

      if (pageData?.content) {
        setPageContent((current) => ({
          ...current,
          ...(pageData.content as Record<string, string>),
        }));
      }

      if (settingsData?.whatsapp) {
        setWhatsapp(settingsData.whatsapp);
      }
    };

    loadPageContent();
  }, []);

  return (
    <main className="min-h-screen bg-[#fffaf0]">
      {/* Hero */}
      <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-slate-950 text-white">
        <img
          src={pageContent.hero_image}
          alt="Romantic honeymoon escape"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-950/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-36 lg:px-10">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-rose-300">
              {pageContent.hero_eyebrow}
            </p>

            <h1 className="mt-5 text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
              {pageContent.hero_title}
              <span className="block bg-gradient-to-r from-rose-300 via-pink-300 to-amber-300 bg-clip-text text-transparent">
                {pageContent.hero_highlight}
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200 md:text-xl">
              {pageContent.hero_description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
                Private Stays
              </span>

              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
                Romantic Experiences
              </span>

              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
                Fully Customisable
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="relative overflow-hidden py-24">
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-rose-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-rose-500">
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
                  Honeymoon Pick
                </div>

                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-rose-300">
                    Romantic Escape
                  </p>

                  <h3 className="mt-3 text-3xl font-bold">
                    {destination.name}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-white/75">
                    {destination.tagline}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-5">
                    <span className="text-sm font-bold text-rose-200">
                      Explore destination
                    </span>

                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-lg transition-all duration-300 group-hover:rotate-45 group-hover:border-rose-300 group-hover:bg-rose-400 group-hover:text-slate-950">
                      ↗
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why couples choose us */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-rose-500">
              Made for couples
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
              Small details. Big memories.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "♡",
                title: "Romantic Stays",
                text: "Handpicked resorts, villas and hotels designed for privacy and comfort.",
              },
              {
                icon: "✦",
                title: "Special Experiences",
                text: "Private dinners, scenic cruises, spa moments and unforgettable excursions.",
              },
              {
                icon: "◎",
                title: "Flexible Planning",
                text: "Customise dates, hotels, pace and experiences around your preferences.",
              },
              {
                icon: "✓",
                title: "Complete Support",
                text: "Travel assistance before and during the trip whenever you need it.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[1.8rem] border border-slate-200 bg-[#fffaf0] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-xl font-bold text-rose-600">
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
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-rose-300">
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
              "Hi, I would like to plan a honeymoon trip."
            )}`}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-rose-400 to-pink-400 px-8 py-4 font-bold text-white shadow-[0_14px_35px_rgba(244,63,94,0.25)] transition-all duration-300 hover:-translate-y-1"
          >
            {pageContent.cta_label}
            <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}