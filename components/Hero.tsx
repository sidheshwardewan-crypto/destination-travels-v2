"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import HomeTripPlanner from "@/components/HomeTripPlanner";
import { usePageTransition } from "@/components/TransitionProvider";
import { supabase } from "@/lib/supabase";

const highlights = [
  {
    value: "30+",
    label: "Years of trust",
  },
  {
    value: "100+",
    label: "Destinations",
  },
  {
    value: "10K+",
    label: "Happy travellers",
  },
];

const showcaseSlides = [
  {
    destination: "Spain",
    eyebrow: "Zindagi Na Milegi Dobara",
    title: "Drive through Spain. Live the story.",
    subtitle: "Barcelona · Costa Brava · Seville",
    image:
      "https://images.unsplash.com/photo-1509840841025-9088ba78a826?auto=format&fit=crop&w=1200&q=90",
    href: "/international/spain",
  },
  {
    destination: "Bali",
    eyebrow: "Romantic Bali",
    title: "Slow mornings. Island dreams.",
    subtitle: "Ubud · Seminyak · Nusa Dua",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=90",
    href: "/international/bali",
  },
  {
    destination: "Dubai",
    eyebrow: "Luxury Dubai",
    title: "Luxury above the ordinary.",
    subtitle: "Skyline · Desert · Experiences",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=90",
    href: "/international/dubai",
  },
  {
    destination: "Andaman",
    eyebrow: "Island Escape",
    title: "Trade the noise for turquoise water.",
    subtitle: "Beaches · Islands · Slow days",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",
    href: "/domestic/andaman",
  },
];


type HotDealSpotlight = {
  id: number;
  destination: string;
  title: string;
  price: string;
  duration: string | null;
  flights_included: boolean;
  breakfast_included: boolean;
  private_transfers: boolean;
  spotlight_badge: string | null;
  promo_label: string | null;
  hero_line: string | null;
  cta_text: string | null;
};

type HomepageHeroContent = {
  hero_eyebrow: string | null;
  hero_title: string | null;
  hero_highlight: string | null;
  hero_subtitle: string | null;
  hero_primary_cta: string | null;
  hero_secondary_cta: string | null;
};

const defaultHeroContent: HomepageHeroContent = {
  hero_eyebrow: "{heroContent.hero_eyebrow}",
  hero_title: "Travel beyond|the expected.",
  hero_highlight: "Live the extraordinary.",
  hero_subtitle:
    "Thoughtfully designed holidays, handpicked stays and seamless travel experiences—crafted around the way you want to explore the world.",
  hero_primary_cta: "Explore packages",
  hero_secondary_cta: "Plan My Holiday",
};

export default function Hero() {
  const { navigate, transitioning } = usePageTransition();
  const [activeSlide, setActiveSlide] = useState(0);
  const [heroContent, setHeroContent] = useState<HomepageHeroContent>(defaultHeroContent);
  const [hotDeals, setHotDeals] = useState<HotDealSpotlight[]>([]);
  const [activeHotDeal, setActiveHotDeal] = useState(0);

  useEffect(() => {
    let active = true;

    const loadHomepageContent = async () => {
      const { data, error } = await supabase
        .from("homepage_content")
        .select(
          "hero_eyebrow, hero_title, hero_highlight, hero_subtitle, hero_primary_cta, hero_secondary_cta"
        )
        .eq("id", 1)
        .maybeSingle();

      if (!active || error || !data) return;

      setHeroContent({
        hero_eyebrow: data.hero_eyebrow || defaultHeroContent.hero_eyebrow,
        hero_title: data.hero_title || defaultHeroContent.hero_title,
        hero_highlight: data.hero_highlight || defaultHeroContent.hero_highlight,
        hero_subtitle: data.hero_subtitle || defaultHeroContent.hero_subtitle,
        hero_primary_cta:
          data.hero_primary_cta || defaultHeroContent.hero_primary_cta,
        hero_secondary_cta:
          data.hero_secondary_cta || defaultHeroContent.hero_secondary_cta,
      });
    };

    loadHomepageContent();

    const loadHotDeals = async () => {
      const { data, error } = await supabase
        .from("hot_deals")
        .select("id, destination, title, price, duration, flights_included, breakfast_included, private_transfers, spotlight_badge, promo_label, hero_line, cta_text")
        .eq("active", true)
        .eq("featured", true)
        .order("sort_order", { ascending: true });

      if (!active || error) return;
      setHotDeals(data ?? []);
      setActiveHotDeal(0);
    };

    loadHotDeals();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % showcaseSlides.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (hotDeals.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveHotDeal((current) => (current + 1) % hotDeals.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [hotDeals.length]);

  const currentSlide = showcaseSlides[activeSlide];
  const hotDeal = hotDeals[activeHotDeal] ?? null;
  const titleParts = (heroContent.hero_title || defaultHeroContent.hero_title || "")
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);
  const titleLineOne = titleParts[0] || "Travel beyond";
  const titleLineTwo = titleParts[1] || "";

  const handleExplorePackages = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();

    if (!transitioning) {
      navigate("/international");
    }
  };

  const handleScrollToDestinations = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();

    document.getElementById("destinations")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[108svh] items-center overflow-hidden bg-slate-950 text-white"
    >
      {/* Cinematic background */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2400&q=90')",
        }}
        initial={{
          scale: 1.12,
          opacity: 0,
        }}
        animate={{
          scale: 1.03,
          opacity: 1,
        }}
        transition={{
          scale: {
            duration: 8,
            ease: [0.22, 1, 0.36, 1],
          },
          opacity: {
            duration: 1.2,
            ease: "easeOut",
          },
        }}
      />

      {/* Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-slate-950/30"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/15"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(251,191,36,0.12),transparent_28%)]"
      />

      {/* Decorative glows */}
      <motion.div
        aria-hidden="true"
        className="absolute -left-40 top-1/4 h-[32rem] w-[32rem] rounded-full bg-amber-400/10 blur-[120px]"
        animate={{
          x: [0, 40, 0],
          y: [0, -25, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        aria-hidden="true"
        className="absolute -right-48 bottom-0 h-[30rem] w-[30rem] rounded-full bg-sky-400/10 blur-[130px]"
        animate={{
          x: [0, -35, 0],
          y: [0, 25, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Fine texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-24 pt-36 sm:pt-40 lg:px-10 lg:pb-28 lg:pt-44">
        <div className="grid items-center gap-14 lg:grid-cols-[3fr_2fr] lg:gap-10 xl:gap-14">
          {/* Left content */}
          <div className="max-w-4xl">
            <motion.div
              initial={{
                opacity: 0,
                y: 24,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.2,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:px-5"
            >
              <motion.span
                className="text-amber-400"
                animate={{
                  rotate: [0, 180, 360],
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                ✦
              </motion.span>

              <span className="text-xs font-medium tracking-wide text-white/85 sm:text-sm">
                Creating unforgettable journeys since 1996
              </span>
            </motion.div>

            <motion.h1
              initial={{
                opacity: 0,
                y: 34,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.35,
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-5xl text-5xl font-bold leading-[0.98] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[5.7rem]"
            >
              {titleLineOne}
              {titleLineTwo && (
                <span className="block text-white/95">{titleLineTwo}</span>
              )}

              <span className="relative mt-3 inline-block bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text pb-3 text-transparent">
                {heroContent.hero_highlight}

                <motion.span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[3px] rounded-full bg-gradient-to-r from-amber-300 via-yellow-400 to-transparent"
                  initial={{
                    width: 0,
                  }}
                  animate={{
                    width: "74%",
                  }}
                  transition={{
                    delay: 1.05,
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{
                opacity: 0,
                y: 28,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.55,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg md:text-xl"
            >
              {heroContent.hero_subtitle}
            </motion.p>

            {hotDeal && (
              <motion.button
                key={hotDeal.id}
                type="button"
                onClick={() => { if (!transitioning) navigate("/hot-deals"); }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.66, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3, scale: 1.01 }}
                className="group relative mt-8 w-full max-w-2xl overflow-hidden rounded-[1.6rem] border border-amber-300/30 bg-slate-950/55 p-[1px] text-left shadow-[0_18px_60px_rgba(251,191,36,0.16)] backdrop-blur-2xl"
              >
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-amber-200/25 to-transparent blur-xl"
                  animate={{ left: ["-35%", "135%"] }}
                  transition={{ duration: 3.8, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
                />
                <div className="relative rounded-[1.55rem] bg-gradient-to-r from-amber-400/10 via-white/[0.06] to-sky-400/10 px-5 py-4 sm:px-6 sm:py-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-amber-400 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-slate-950">🔥 {hotDeal.spotlight_badge || "HOT RIGHT NOW"}</span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200">{hotDeal.destination} · {hotDeal.promo_label || "LIMITED-TIME ESCAPE"}</span>
                      </div>
                      <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="text-2xl font-black tracking-tight text-white sm:text-3xl">From {hotDeal.price}</span>
                        <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/65">PP{hotDeal.duration ? ` · ${hotDeal.duration}` : ""}</span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-white/80">
                        {hotDeal.hero_line || [hotDeal.flights_included && "Flights", hotDeal.breakfast_included && "Breakfast", hotDeal.private_transfers && "Private transfers"].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 font-bold text-amber-300">
                      <span className="text-xs uppercase tracking-[0.14em]">{hotDeal.cta_text || "EXPLORE DEAL"}</span>
                      <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-lg text-slate-950">→</motion.span>
                    </div>
                  </div>
                </div>
              </motion.button>
            )}

            {/* CTA section */}
            <motion.div
              initial={{
                opacity: 0,
                y: 28,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.72,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="/international"
                onClick={handleExplorePackages}
                className="group relative inline-flex min-h-14 items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 px-8 py-4 font-bold text-slate-950 shadow-[0_16px_45px_rgba(251,191,36,0.28)] transition-all duration-500 hover:-translate-y-1 hover:scale-[1.025] hover:shadow-[0_24px_65px_rgba(251,191,36,0.45)]"
              >
                <span className="absolute inset-y-0 -left-24 w-20 skew-x-[-22deg] bg-white/50 blur-md transition-all duration-700 group-hover:left-[125%]" />

                <span className="relative z-10">{heroContent.hero_primary_cta}</span>

                <span className="relative z-10 text-lg transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <div id="trip-planner" className="scroll-mt-32">
                <HomeTripPlanner />
              </div>
            </motion.div>

            {/* Trust metrics */}
            <motion.div
              initial={{
                opacity: 0,
                y: 28,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.9,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-12 grid max-w-2xl grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-7"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  className={`group ${
                    index === 0
                      ? "pr-3"
                      : index === highlights.length - 1
                        ? "pl-5 sm:pl-8"
                        : "px-5 sm:px-8"
                  }`}
                  whileHover={{
                    y: -5,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                >
                  <p className="text-2xl font-bold tracking-tight text-amber-400 sm:text-3xl">
                    {item.value}
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-300 sm:text-sm">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>


            {/* Mobile / tablet rotating experience showcase */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 1,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-10 lg:hidden"
            >
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.08] p-2.5 shadow-[0_24px_70px_rgba(0,0,0,0.32)] backdrop-blur-2xl">
                <div className="relative h-[23rem] overflow-hidden rounded-[1.55rem] bg-slate-900 sm:h-[28rem]">
                  {showcaseSlides.map((slide, index) => {
                    const isActive = activeSlide === index;
                    const isSpain = slide.destination === "Spain";

                    return (
                      <motion.a
                        key={`mobile-${slide.destination}`}
                        href={slide.href}
                        onClick={(event) => {
                          event.preventDefault();

                          if (!transitioning) {
                            navigate(slide.href);
                          }
                        }}
                        aria-hidden={!isActive}
                        tabIndex={isActive ? 0 : -1}
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : 0,
                          scale: isActive ? 1 : 1.015,
                        }}
                        transition={{
                          opacity: {
                            duration: 0.55,
                            ease: [0.22, 1, 0.36, 1],
                          },
                          scale: {
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        }}
                        className={`absolute inset-0 block ${
                          isActive
                            ? "pointer-events-auto z-10"
                            : "pointer-events-none z-0"
                        }`}
                      >
                        <img
                          src={slide.image}
                          alt={`${slide.destination} curated travel escape`}
                          loading={index === 0 ? "eager" : "lazy"}
                          className="absolute inset-0 h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-slate-950/10" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-slate-950/5" />

                        <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-slate-950/40 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-xl">
                          Curated escape
                        </div>

                        <div className="absolute inset-x-0 bottom-0 p-5 pb-14 sm:p-6 sm:pb-16">
                          {isSpain ? (
                            <div className="mb-3 inline-flex rounded-full border border-amber-300/40 bg-amber-400 px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-slate-950 shadow-[0_10px_30px_rgba(251,191,36,0.28)]">
                              Zindagi Na Milegi Dobara
                            </div>
                          ) : (
                            <p className="text-xs font-semibold text-amber-300">
                              {slide.eyebrow}
                            </p>
                          )}

                          <h2
                            className={`mt-2 font-bold leading-tight tracking-[-0.03em] text-white ${
                              isSpain
                                ? "text-3xl sm:text-4xl"
                                : "text-2xl sm:text-3xl"
                            }`}
                          >
                            {slide.title}
                          </h2>

                          <div className="mt-4 flex items-end justify-between gap-4 border-t border-white/20 pt-4">
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-white">
                                {slide.destination}
                              </p>

                              <p className="mt-1 truncate text-xs text-white/65">
                                {slide.subtitle}
                              </p>
                            </div>

                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-400 text-lg text-slate-950 shadow-lg">
                              ↗
                            </span>
                          </div>
                        </div>
                      </motion.a>
                    );
                  })}

                  <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-slate-950/60 px-3 py-2 shadow-lg backdrop-blur-xl">
                    {showcaseSlides.map((slide, index) => (
                      <button
                        key={`mobile-dot-${slide.destination}`}
                        type="button"
                        onClick={() => setActiveSlide(index)}
                        aria-label={`Show ${slide.destination}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          activeSlide === index
                            ? "w-7 bg-amber-400"
                            : "w-1.5 bg-white/45"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 px-1">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                  Trending now
                </p>

                <p
                  className={`text-sm font-semibold ${
                    currentSlide.destination === "Spain"
                      ? "text-amber-300"
                      : "text-white/80"
                  }`}
                >
                  {currentSlide.destination === "Spain"
                    ? "ZNMD · Spain Road Trip"
                    : currentSlide.destination}
                </p>
              </div>
            </motion.div>

                    {/* Right rotating experience showcase */}
          <motion.div
            initial={{
              opacity: 0,
              x: 55,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              delay: 0.7,
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative hidden lg:block"
          >
            <motion.div
              animate={{
                y: [0, -6, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative ml-auto w-full max-w-md overflow-hidden rounded-[2.15rem] border border-white/15 bg-white/[0.08] p-3 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
            >
              <div className="relative h-[31rem] overflow-hidden rounded-[1.65rem] bg-slate-900">
                {showcaseSlides.map((slide, index) => {
                  const isActive = activeSlide === index;
                  const isSpain = slide.destination === "Spain";

                  return (
                    <motion.a
                      key={slide.destination}
                      href={slide.href}
                      onClick={(event) => {
                        event.preventDefault();

                        if (!transitioning) {
                          navigate(slide.href);
                        }
                      }}
                      aria-hidden={!isActive}
                      tabIndex={isActive ? 0 : -1}
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0,
                        scale: isActive ? 1 : 1.01,
                      }}
                      transition={{
                        opacity: {
                          duration: 0.7,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        scale: {
                          duration: 1,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }}
                      className={`absolute inset-0 block ${
                        isActive
                          ? "pointer-events-auto z-10"
                          : "pointer-events-none z-0"
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={`${slide.destination} curated travel escape`}
                        loading={index === 0 ? "eager" : "lazy"}
                        className="absolute inset-0 h-full w-full object-cover"
                      />

                      <div className="absolute inset-0 bg-slate-950/10" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-slate-950/5" />
                      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/25 via-transparent to-transparent" />

                      <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-slate-950/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-xl">
                        Curated escape
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-7 pb-16">
                        {isSpain ? (
                          <div className="mb-4 inline-flex rounded-full border border-amber-300/40 bg-amber-400 px-4 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-slate-950 shadow-[0_10px_30px_rgba(251,191,36,0.28)]">
                            Zindagi Na Milegi Dobara
                          </div>
                        ) : (
                          <p className="text-sm font-semibold text-amber-300">
                            {slide.eyebrow}
                          </p>
                        )}

                        <h2
                          className={`mt-2 font-bold leading-tight tracking-[-0.03em] text-white ${
                            isSpain ? "text-4xl" : "text-3xl"
                          }`}
                        >
                          {slide.title}
                        </h2>

                        {isSpain && (
                          <p className="mt-3 text-sm font-medium leading-6 text-amber-200">
                            A cinematic Spain road-trip escape inspired by
                            friendship, freedom and adventure.
                          </p>
                        )}

                        <div className="mt-5 flex items-end justify-between gap-4 border-t border-white/20 pt-4">
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-white">
                              {slide.destination}
                            </p>

                            <p className="mt-1 truncate text-xs text-white/65">
                              {slide.subtitle}
                            </p>
                          </div>

                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-400 text-lg text-slate-950 shadow-lg transition-transform duration-300 hover:rotate-45">
                            ↗
                          </span>
                        </div>
                      </div>
                    </motion.a>
                  );
                })}

                <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-slate-950/55 px-3 py-2 shadow-lg backdrop-blur-xl">
                  {showcaseSlides.map((slide, index) => (
                    <button
                      key={slide.destination}
                      type="button"
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Show ${slide.destination}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeSlide === index
                          ? "w-7 bg-amber-400"
                          : "w-1.5 bg-white/45 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{
                y: [0, 6, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-8 top-20 z-30 min-w-[13rem] rounded-2xl border border-white/15 bg-slate-950/82 px-5 py-4 shadow-2xl backdrop-blur-xl"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-white/50">
                Trending now
              </p>

              <motion.p
                key={currentSlide.destination}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className={`mt-1 font-semibold ${
                  currentSlide.destination === "Spain"
                    ? "text-amber-300"
                    : "text-white"
                }`}
              >
                {currentSlide.destination === "Spain"
                  ? "ZNMD · Spain Road Trip"
                  : currentSlide.destination}
              </motion.p>
            </motion.div>

            <motion.div
              animate={{
                y: [0, -6, 0],
              }}
              transition={{
                duration: 7.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-7 -left-5 z-30 rounded-2xl border border-white/15 bg-slate-950/72 px-5 py-4 shadow-2xl backdrop-blur-2xl"
            >
              <div className="flex items-center gap-1 text-sm text-amber-400">
                ★ ★ ★ ★ ★
              </div>

              <p className="mt-1 text-sm font-semibold text-white">
                Loved by thousands
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#destinations"
        onClick={handleScrollToDestinations}
        initial={{
          opacity: 0,
          y: 15,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 1.4,
          duration: 0.7,
        }}
        className="group absolute bottom-8 right-8 z-20 hidden items-center gap-3 text-sm font-medium text-white/65 transition-colors duration-300 hover:text-amber-300 md:flex"
      >
        <span>Scroll to explore</span>

        <motion.span
          animate={{
            y: [0, 6, 0],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg backdrop-blur-xl transition-all duration-300 group-hover:border-amber-300/50 group-hover:bg-amber-300/10"
        >
          ↓
        </motion.span>
      </motion.a>

      {/* Bottom transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
      />
    </section>
  );
}