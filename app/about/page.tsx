"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AboutPage() {
  const [pageContent, setPageContent] = useState({
    hero_eyebrow: "About Destination Travels",
    hero_title: "Holidays planned with care,",
    hero_highlight: "memories made for life.",
    hero_description:
      "We create personalised domestic and international holidays built around your budget, travel style and expectations.",
    secondary_heading: "Our Story",
    section_heading: "Travel planning that feels personal.",
    section_text:
      "Destination Travels was created with one simple idea: planning a holiday should feel exciting, not stressful. From helping you choose the right destination to selecting hotels, transfers and experiences, we guide you through every step and create a holiday that suits you.",
    cta_heading: "Let’s create a holiday you’ll always remember.",
    cta_text:
      "Share your destination, dates and budget, and we’ll help you plan the right trip.",
    cta_label: "Plan My Holiday",
  });

  const [whatsapp, setWhatsapp] = useState("919418041414");

  useEffect(() => {
    const loadPageContent = async () => {
      const [{ data: pageData, error: pageError }, { data: settingsData }] =
        await Promise.all([
          supabase
            .from("page_content")
            .select("content")
            .eq("page_key", "about")
            .single(),
          supabase
            .from("site_settings")
            .select("whatsapp")
            .eq("id", 1)
            .maybeSingle(),
        ]);

      if (pageError) {
        console.error("About CMS load failed:", pageError);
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
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-32 text-white">
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
            {pageContent.hero_eyebrow}
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
            {pageContent.hero_title}
            <span className="block text-amber-400">
              {pageContent.hero_highlight}
            </span>
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">
            {pageContent.hero_description}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center lg:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              {pageContent.secondary_heading}
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
              {pageContent.section_heading}
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              {pageContent.section_text}
            </p>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Whether you are planning a family vacation, honeymoon, group trip
              or quick escape, our focus remains the same: comfort, clarity and
              dependable travel support.
            </p>
          </div>

          <div
            className="min-h-[520px] rounded-[2rem] bg-cover bg-center shadow-2xl"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1400&q=85')",
            }}
          />
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              Why Travellers Choose Us
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Simple planning. Better holidays.
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Personalised Planning",
                text: "Every holiday is designed according to your dates, budget and preferences.",
              },
              {
                title: "Trusted Experience",
                text: "Years of travel knowledge help us recommend practical and enjoyable options.",
              },
              {
                title: "Complete Support",
                text: "We assist you before, during and after your trip whenever support is required.",
              },
              {
                title: "Flexible Holidays",
                text: "Hotels, duration, sightseeing and transfers can be customised for you.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <div className="text-2xl text-amber-500">✦</div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
            Start Your Journey
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            {pageContent.cta_heading}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {pageContent.cta_text}
          </p>

          <a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
              "Hi, I want help planning my holiday."
            )}`}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-block rounded-full bg-amber-400 px-8 py-4 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-amber-300"
          >
            {pageContent.cta_label}
          </a>
        </div>
      </section>
    </main>
  );
}