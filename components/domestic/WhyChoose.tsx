


"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Reason = {
  number: string;
  title: string;
  description: string;
};

type Stat = {
  value: string;
  label: string;
};

const fallbackReasons: Reason[] = [
  {
    number: "01",
    title: "Personalised Planning",
    description:
      "Every journey is shaped around your budget, preferred pace and the way you like to travel.",
  },
  {
    number: "02",
    title: "Local Destination Knowledge",
    description:
      "We recommend thoughtful routes, trusted stays and experiences that add real value to your holiday.",
  },
  {
    number: "03",
    title: "Reliable Travel Support",
    description:
      "From the first conversation to the final day of your trip, our team stays available when you need us.",
  },
  {
    number: "04",
    title: "Comfort Without Compromise",
    description:
      "Carefully selected hotels, transfers and activities help every journey feel smooth and well planned.",
  },
];

const fallbackStats: Stat[] = [
  {
    value: "29+",
    label: "Years of travel experience",
  },
  {
    value: "100+",
    label: "Holiday ideas",
  },
  {
    value: "24/7",
    label: "Travel assistance",
  },
];

export default function WhyChoose() {
  const [reasons, setReasons] = useState<Reason[]>(fallbackReasons);
  const [stats, setStats] = useState<Stat[]>(fallbackStats);

  const [content, setContent] = useState({
    eyebrow: "Why travel with us",
    heading: "Holidays that feel",
    highlight: "effortless from day one.",
    text:
      "We take care of the planning, details and coordination so you can enjoy the destination without the stress that usually comes with organising a holiday.",
    button: "Plan a personalised trip",
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1600&q=85",
    trustedLabel: "Trusted since",
    trustedYear: "1996",
    imageEyebrow: "Travel made personal",
    imageText:
      "Thoughtful planning, memorable experiences and support you can rely on.",
  });

  useEffect(() => {
    const loadContent = async () => {
      const { data, error } = await supabase
        .from("page_content")
        .select("content")
        .eq("page_key", "domestic")
        .single();

      if (error) {
        console.error("Domestic WhyChoose CMS load failed:", error);
        return;
      }

      const page = (data?.content ?? {}) as Record<string, any>;

      setContent((current) => ({
        ...current,
        eyebrow: page.why_eyebrow || current.eyebrow,
        heading: page.why_heading || current.heading,
        highlight: page.why_highlight || current.highlight,
        text: page.why_text || current.text,
        button: page.why_button || current.button,
        image: page.why_image || current.image,
        trustedLabel: page.why_trusted_label || current.trustedLabel,
        trustedYear: page.why_trusted_year || current.trustedYear,
        imageEyebrow: page.why_image_eyebrow || current.imageEyebrow,
        imageText: page.why_image_text || current.imageText,
      }));

      if (Array.isArray(page.why_stats) && page.why_stats.length > 0) {
        setStats(page.why_stats);
      }

      if (Array.isArray(page.why_reasons) && page.why_reasons.length > 0) {
        setReasons(page.why_reasons);
      }
    };

    loadContent();
  }, []);

  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-8 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-amber-400" />

              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
                {content.eyebrow}
              </p>
            </div>

            <h2 className="mt-6 max-w-2xl text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              {content.heading}
              <span className="mt-1 block text-5xl text-amber-300 md:text-6xl">
                {content.highlight}
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-white/65">
              {content.text}
            </p>

            <div className="mt-10">
              <a
                href="/#trip-planner"
                className="group inline-flex items-center gap-3 rounded-full bg-amber-400 px-8 py-5 font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300 hover:shadow-[0_14px_35px_rgba(251,191,36,0.2)]"
              >
                {content.button}

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative h-[460px] overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl">
              <img
                src={content.image}
                alt="Scenic travel experience"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent" />

              <div className="absolute left-6 top-6 rounded-[1.35rem] border border-white/15 bg-white/90 px-5 py-4 text-slate-950 shadow-xl backdrop-blur-xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  {content.trustedLabel}
                </p>

                <p className="mt-1 text-3xl font-bold">{content.trustedYear}</p>
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <div className="max-w-lg rounded-[1.5rem] border border-white/15 bg-slate-950/50 p-5 backdrop-blur-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
                    {content.imageEyebrow}
                  </p>

                  <p className="mt-2 text-lg font-semibold leading-7 text-white md:text-xl">
                    {content.imageText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-4 border-y border-white/10 py-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-5 rounded-[1.5rem] px-2 py-3"
            >
              <p className="text-4xl font-bold text-amber-300 md:text-5xl">
                {stat.value}
              </p>

              <p className="max-w-[160px] text-sm uppercase leading-6 tracking-[0.14em] text-white/45">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {reasons.map((reason) => (
            <article
              key={reason.title}
              className="group flex gap-5 rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-amber-300/40 hover:bg-white/[0.08] md:p-7"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-300/20 bg-amber-300/10 text-sm font-bold text-amber-300 transition-all duration-300 group-hover:bg-amber-300 group-hover:text-slate-950">
                {reason.number}
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">
                  {reason.title}
                </h3>

                <p className="mt-3 leading-7 text-white/55">
                  {reason.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}