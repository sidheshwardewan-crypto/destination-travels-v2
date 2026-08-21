"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DomesticHero() {
  const [content, setContent] = useState({
    hero_eyebrow: "Explore India",
    hero_title: "Discover India,",
    hero_highlight: "one unforgettable journey at a time.",
    hero_image:
      "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=1800&q=85",
    hero_description:
      "From peaceful mountain escapes and royal heritage cities to beaches, wildlife and spiritual journeys, explore holidays designed around the way you love to travel.",
  });

  useEffect(() => {
    const loadContent = async () => {
      const { data, error } = await supabase
        .from("page_content")
        .select("content")
        .eq("page_key", "domestic")
        .single();

      if (error) {
        console.error("Domestic CMS load failed:", error);
        return;
      }

      if (data?.content) {
        setContent((current) => ({
          ...current,
          ...(data.content as Record<string, string>),
        }));
      }
    };

    loadContent();

    const channel = supabase
      .channel("domestic-page-cms")
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "page_content",
          filter: "page_key=eq.domestic",
        },
        (payload) => {
          const next = (payload.new as { content?: Record<string, string> })
            ?.content;

          if (next) {
            setContent((current) => ({
              ...current,
              ...next,
            }));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <section className="relative min-h-[78vh] overflow-hidden bg-slate-950 text-white">
      <img
        src={content.hero_image}
        alt="Beautiful Indian landscape"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-slate-950/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/65 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-50 to-transparent" />

      <div className="relative mx-auto flex min-h-[78vh] max-w-7xl items-center px-6 pb-20 pt-36 lg:px-10">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-amber-400" />

            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
              {content.hero_eyebrow}
            </p>
          </div>

          <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            {content.hero_title}
            <span className="block text-amber-300">
              {content.hero_highlight}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 md:text-xl">
            {content.hero_description}
          </p>

          {/* Hero buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#domestic-packages"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-amber-400 px-8 py-4 font-semibold text-slate-950 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300"
            >
              Explore packages

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <Link
              href="/#trip-planner"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-slate-950"
            >
              Plan a custom trip
            </Link>

            {/* Switch to International */}
            <Link
              href="/international"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-amber-300/60 bg-amber-300/10 px-8 py-4 font-semibold text-amber-200 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:bg-amber-300 hover:text-slate-950"
            >
              Explore International

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          {/* Trust stats */}
          <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4">
            {[
              ["25+", "Destinations"],
              ["100+", "Holiday Ideas"],
              ["Since 1996", "Trusted Experience"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-md"
              >
                <p className="text-xl font-bold text-amber-300 md:text-2xl">
                  {value}
                </p>

                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-white/60">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}