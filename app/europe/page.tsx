"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { usePageTransition } from "@/components/TransitionProvider";

const packages = [
  {
    title: "Zindagi Na Milegi Dobara",
    subtitle: "Spain Road Trip",
    route: "Barcelona · Valencia · Seville · Madrid",
    duration: "8 Days / 7 Nights",
    price: "₹1,29,999",
    badge: "Cinematic Escape",
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1600&q=90",
    description:
      "A road-trip inspired journey through Spain combining coastal drives, vibrant cities, culture, food and unforgettable moments with friends.",
    whatsapp:
      "Hi, I am interested in the Zindagi Na Milegi Dobara Spain Road Trip package. Please share the itinerary and quotation.",
  },
  {
    title: "Classic Europe",
    subtitle: "Paris · Switzerland · Italy",
    route: "Paris · Lucerne · Interlaken · Venice · Rome",
    duration: "10 Days / 9 Nights",
    price: "₹1,79,999",
    badge: "Europe Favourite",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1600&q=90",
    description:
      "A timeless European journey featuring romantic cities, alpine landscapes, scenic train routes and iconic cultural experiences.",
    whatsapp:
      "Hi, I am interested in the Classic Europe package covering Paris, Switzerland and Italy. Please share details and quotation.",
  },
];

export default function EuropePage() {
  const { navigate, transitioning } = usePageTransition();
  const [whatsapp, setWhatsapp] = useState("919418041414");
  const [content, setContent] = useState({
    hero_eyebrow: "Europe Collection",
    hero_title: "Europe, made",
    hero_highlight: "unforgettable.",
    hero_description: "From cinematic Spain road trips to classic European journeys, discover holidays built around unforgettable places, stories and experiences.",
    hero_image: "https://images.unsplash.com/photo-1493707553966-283afac8c358?auto=format&fit=crop&w=2200&q=90",
    section_heading: "Travel stories worth",
    section_highlight: "living once.",
    section_text: "These journeys are completely customisable around your dates, budget, preferred hotels and pace of travel.",
    secondary_heading: "Featured Europe journeys",
    signature_eyebrow: "Signature Experience",
    signature_heading: "Zindagi Na Milegi Dobara",
    signature_highlight: "Spain Road Trip.",
    signature_text: "A cinematic journey inspired by freedom, friendship and the thrill of discovering Spain by road.",
    signature_image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1400&q=90",
    cta_eyebrow: "Explore more",
    cta_heading: "More journeys are waiting.",
    cta_text: "Explore domestic and international holidays designed around your travel style.",
    cta_label: "Back to homepage",
  });

  useEffect(() => {
    const loadContent = async () => {
      const [{ data: pageData, error: pageError }, { data: settingsData }] =
        await Promise.all([
          supabase.from("page_content").select("content").eq("page_key", "europe").single(),
          supabase.from("site_settings").select("whatsapp").eq("id", 1).maybeSingle(),
        ]);

      if (pageError) {
        console.error("Europe CMS load failed:", pageError);
      }

      if (pageData?.content) {
        setContent((current) => ({ ...current, ...(pageData.content as Record<string, string>) }));
      }

      if (settingsData?.whatsapp) setWhatsapp(settingsData.whatsapp);
    };

    loadContent();
  }, []);

  const handleBack = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();

    if (!transitioning) {
      navigate("/");
    }
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section
        className="relative flex min-h-[78vh] items-end overflow-hidden bg-slate-950 text-white"
        style={{
          backgroundImage: `url('${content.hero_image}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-slate-950/30" />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/10" />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/30" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-4xl"
          >
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-amber-400">
              {content.hero_eyebrow}
            </p>

            <h1 className="mt-5 text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
              {content.hero_title}
              <span className="block text-amber-400">{content.hero_highlight}</span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200 md:text-xl">
              {content.hero_description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
                Spain
              </span>

              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
                France
              </span>

              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
                Switzerland
              </span>

              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
                Italy
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-[#fffaf0] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-600">
                {content.secondary_heading}
              </p>

              <h2 className="mt-4 max-w-4xl text-4xl font-bold leading-tight tracking-[-0.035em] text-slate-950 sm:text-5xl lg:text-6xl">
                {content.section_heading}
                <span className="block text-amber-500">{content.section_highlight}</span>
              </h2>
            </div>

            <p className="text-base leading-8 text-slate-600 sm:text-lg">
              {content.section_text}
            </p>
          </div>

          {/* Package cards */}
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {packages.map((pkg, index) => (
              <motion.article
                key={pkg.title}
                initial={{
                  opacity: 0,
                  y: 40,
                  scale: 0.98,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  delay: index * 0.12,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group overflow-hidden rounded-[2.2rem] border border-slate-200 bg-white shadow-[0_20px_65px_rgba(15,23,42,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_85px_rgba(15,23,42,0.16)]"
              >
                <div className="relative h-[360px] overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  <span className="absolute left-6 top-6 rounded-full bg-amber-400 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-slate-950 shadow-lg">
                    {pkg.badge}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
                      {pkg.subtitle}
                    </p>

                    <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                      {pkg.title}
                    </h3>
                  </div>
                </div>

                <div className="p-7">
                  <p className="text-sm font-semibold text-amber-600">
                    {pkg.route}
                  </p>

                  <p className="mt-4 text-base leading-7 text-slate-600">
                    {pkg.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                        Starting from
                      </p>

                      <p className="mt-1 text-3xl font-bold text-slate-950">
                        {pkg.price}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {pkg.duration}
                      </p>
                    </div>

                    <a
                      href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                        pkg.whatsapp
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="group/button inline-flex items-center gap-3 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:text-slate-950"
                    >
                      Get itinerary

                      <span className="transition-transform duration-300 group-hover/button:translate-x-1">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Spain feature */}
      <section className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
                {content.signature_eyebrow}
              </p>

              <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                {content.signature_heading}
                <span className="block text-amber-400">{content.signature_highlight}</span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                {content.signature_text}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Barcelona city experience",
                  "Scenic coastal road journeys",
                  "Spanish food and culture",
                  "Seville and Andalusia",
                  "Madrid exploration",
                  "Flexible customisation",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 font-medium text-slate-200"
                  >
                    <span className="mr-3 text-amber-400">✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem]">
              <img
                src={content.signature_image}
                alt="Spain road trip experience"
                className="h-[520px] w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-slate-950/40 p-5 backdrop-blur-xl">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-300">
                  Spain
                </p>

                <p className="mt-2 text-xl font-bold">
                  Drive. Discover. Live the story.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-500">
            {content.cta_eyebrow}
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
            {content.cta_heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            {content.cta_text}
          </p>

          <a
            href="/"
            onClick={handleBack}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-amber-400 px-7 py-4 font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300"
          >
            {content.cta_label}
            <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}