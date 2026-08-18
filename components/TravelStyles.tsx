"use client";

import { motion } from "framer-motion";
import HomeTripPlanner from "@/components/HomeTripPlanner";
import { usePageTransition } from "@/components/TransitionProvider";

const travelStyles = [
  {
    title: "Honeymoon",
    subtitle:
      "Romantic escapes, private moments and beautiful stays created for two.",
    icon: "♡",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=90",
    href: "/travel-styles/honeymoon",
    tag: "Romance · Privacy · Luxury",
  },
  {
    title: "Family Holidays",
    subtitle:
      "Comfortable journeys with meaningful experiences for every generation.",
    icon: "⌂",
    image:
      "https://images.unsplash.com/photo-1504150558240-0b4fd8946624?auto=format&fit=crop&w=1400&q=90",
    href: "/travel-styles/family-holidays",
    tag: "Comfort · Fun · Togetherness",
  },
  {
    title: "Educational Tours",
    subtitle:
      "Safe, enriching and thoughtfully planned journeys for young travellers.",
    icon: "◇",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=90",
    href: "/educational-tours",
    tag: "Learning · Discovery · Growth",
  },
  {
    title: "Group Tours",
    subtitle:
      "Shared adventures, smooth coordination and memories created together.",
    icon: "◎",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=90",
    href: "/travel-styles/group-tours",
    tag: "Friends · Community · Fun",
  },
  {
    title: "Corporate Travel",
    subtitle:
      "Professional journeys, incentive experiences and events that inspire.",
    icon: "✦",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=90",
    href: "/travel-styles/corporate-travel",
    tag: "MICE · Incentives · Events",
  },
  {
    title: "Adventure Tours",
    subtitle:
      "Wild landscapes and unforgettable experiences for the explorer in you.",
    icon: "△",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=90",
    href: "/travel-styles/adventure-tours",
    tag: "Mountains · Thrill · Freedom",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.97,
    filter: "blur(5px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function TravelStyles() {
  const { navigate, transitioning } = usePageTransition();

  const handleNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();

    if (!transitioning) {
      navigate(href);
    }
  };

  return (
    <section
      id="educational-tours"
      className="relative isolate overflow-hidden bg-[#071329] py-24 text-white sm:py-28"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -left-48 top-16 h-[34rem] w-[34rem] rounded-full bg-amber-400/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-52 bottom-10 h-[36rem] w-[36rem] rounded-full bg-sky-400/10 blur-[150px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-400/5 blur-[135px]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "82px 82px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-amber-400" />

              <p className="text-xs font-bold uppercase tracking-[0.35em] text-amber-400 sm:text-sm">
                Travel your way
              </p>
            </div>

            <h2 className="mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Every traveller is different.
              <span className="block text-amber-400">
                Your holiday should be too.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            From romantic escapes and family adventures to student journeys and
            corporate experiences, we shape every trip around the people taking
            it.
          </p>
        </motion.div>

        {/* Travel-style cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.08,
          }}
          className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {travelStyles.map((style) => (
            <motion.a
              key={style.title}
              href={style.href}
              onClick={(event) => handleNavigation(event, style.href)}
              variants={cardVariants}
              whileHover={{
                y: -10,
              }}
              className="group relative isolate min-h-[460px] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900 shadow-[0_22px_65px_rgba(0,0,0,0.28)] transition-colors duration-500 hover:border-amber-300/45"
            >
              {/* Background image */}
              <img
                src={style.image}
                alt={`${style.title} travel experience`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />

              {/* Cinematic overlays */}
              <div className="absolute inset-0 bg-slate-950/20 transition-colors duration-700 group-hover:bg-slate-950/10" />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/5" />

              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/30 via-transparent to-transparent" />

              {/* Hover light */}
              <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-300/0 blur-3xl transition-colors duration-700 group-hover:bg-amber-300/20" />

              {/* Top row */}
              <div className="absolute inset-x-0 top-0 flex items-start justify-between p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-slate-950/35 text-2xl text-amber-300 shadow-lg backdrop-blur-xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-slate-950">
                  {style.icon}
                </div>

                <span className="rounded-full border border-white/20 bg-slate-950/30 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-white/85 backdrop-blur-xl">
                  Explore
                </span>
              </div>

              {/* Bottom content */}
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-300">
                  {style.tag}
                </p>

                <h3 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                  {style.title}
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-slate-200 sm:text-base">
                  {style.subtitle}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-5">
                  <span className="text-sm font-bold text-amber-300">
                    Explore this style
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-xl text-white backdrop-blur-xl transition-all duration-500 group-hover:rotate-45 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-slate-950">
                    ↗
                  </span>
                </div>
              </div>

              {/* Border effect */}
              <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-white/10 transition-colors duration-700 group-hover:border-amber-300/45" />

              <div className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-transparent via-amber-300 to-transparent transition-all duration-700 group-hover:w-full" />
            </motion.a>
          ))}
        </motion.div>

        {/* Image-led planning banner */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950"
        >
          <div className="grid min-h-[360px] lg:grid-cols-[1.05fr_0.95fr]">
            {/* Image collage */}
            <div className="grid grid-cols-2 gap-2 p-3 lg:p-4">
              <div className="overflow-hidden rounded-[1.4rem]">
                <img
                  src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=90"
                  alt="Adventure travel"
                  loading="lazy"
                  className="h-full min-h-72 w-full object-cover transition-transform duration-[1400ms] hover:scale-110"
                />
              </div>

              <div className="grid gap-2">
                <div className="overflow-hidden rounded-[1.4rem]">
                  <img
                    src="https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=90"
                    alt="Luxury resort holiday"
                    loading="lazy"
                    className="h-36 w-full object-cover transition-transform duration-[1400ms] hover:scale-110 sm:h-44"
                  />
                </div>

                <div className="overflow-hidden rounded-[1.4rem]">
                  <img
                    src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=900&q=90"
                    alt="Group holiday"
                    loading="lazy"
                    className="h-36 w-full object-cover transition-transform duration-[1400ms] hover:scale-110 sm:h-44"
                  />
                </div>
              </div>
            </div>

            {/* CTA content */}
            <div className="relative flex items-center px-7 py-12 sm:px-10 lg:px-14">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
                  Not sure what suits you?
                </p>

                <h3 className="mt-4 max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  Tell us how you want to feel on your next holiday.
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
                  Relaxed, adventurous, luxurious or completely spontaneous—our
                  planner will help us understand your perfect travel vibe.
                </p>

                <div className="mt-7 w-fit">
                  <HomeTripPlanner />
                </div>
              </div>

              <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-amber-400/10 blur-[100px]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}