"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Riya Sharma",
    trip: "Dubai Family Holiday",
    review:
      "Everything was planned perfectly, from the hotel to sightseeing and airport transfers. The entire trip was smooth and stress-free.",
    rating: 5,
    initials: "RS",
    accent: "Dubai",
  },
  {
    name: "Aman Verma",
    trip: "Himachal Group Tour",
    review:
      "The itinerary was well organised and the team supported us throughout the journey. We had a wonderful experience.",
    rating: 5,
    initials: "AV",
    accent: "Himachal",
  },
  {
    name: "Neha Kapoor",
    trip: "Bali Honeymoon",
    review:
      "Our honeymoon was beautifully planned. The hotel, private transfers and sightseeing arrangements were all excellent.",
    rating: 5,
    initials: "NK",
    accent: "Bali",
  },
];

const testimonialContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const testimonialItem = {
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

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-[#fffaf0] py-24 text-slate-950 sm:py-28"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -left-48 top-16 h-[34rem] w-[34rem] rounded-full bg-amber-200/45 blur-[140px]" />

      <div className="pointer-events-none absolute -right-52 bottom-0 h-[36rem] w-[36rem] rounded-full bg-sky-200/35 blur-[150px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-100/45 blur-[135px]" />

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
              <span className="h-px w-10 bg-amber-500" />

              <p className="text-xs font-bold uppercase tracking-[0.35em] text-amber-600 sm:text-sm">
                Traveller stories
              </p>
            </div>

            <h2 className="mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Beautiful holidays.
              <span className="block text-amber-500">
                Even better memories.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Experiences shared by travellers who trusted Destination Travels
            with the details that made their journeys special.
          </p>
        </motion.div>

        {/* Main testimonial layout */}
        <div className="mt-14 grid gap-7 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Featured testimonial */}
          <motion.article
            initial={{
              opacity: 0,
              x: -45,
              scale: 0.98,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative min-h-[540px] overflow-hidden rounded-[2.2rem] bg-slate-950 shadow-[0_28px_80px_rgba(15,23,42,0.18)]"
          >
            <img
              src="https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1600&q=90"
              alt="Dubai travel experience"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-slate-950/25" />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-slate-950/10" />

            <div className="absolute left-6 top-6 rounded-full border border-white/20 bg-slate-950/30 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-white backdrop-blur-xl">
              Featured journey
            </div>

            <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10">
              <div className="flex items-center gap-1 text-lg text-amber-400">
                {"★".repeat(testimonials[0].rating)}
              </div>

              <p className="mt-6 max-w-3xl text-2xl font-semibold leading-relaxed tracking-tight sm:text-3xl">
                “{testimonials[0].review}”
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/15 pt-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-amber-400/40 bg-amber-400 text-lg font-bold text-slate-950">
                  {testimonials[0].initials}
                </div>

                <div>
                  <h3 className="text-lg font-bold">
                    {testimonials[0].name}
                  </h3>

                  <p className="mt-1 text-sm text-white/60">
                    {testimonials[0].trip}
                  </p>
                </div>

                <span className="ml-auto rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-emerald-300 backdrop-blur-xl">
                  Verified traveller
                </span>
              </div>
            </div>
          </motion.article>

          {/* Smaller testimonials */}
          <motion.div
            variants={testimonialContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="grid gap-6"
          >
            {testimonials.slice(1).map((testimonial) => (
              <motion.article
                key={testimonial.name}
                variants={testimonialItem}
                whileHover={{
                  y: -7,
                  scale: 1.01,
                }}
                className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-7 shadow-[0_18px_55px_rgba(15,23,42,0.09)] transition-colors duration-500 hover:border-amber-300/70 sm:p-8"
              >
                <div className="absolute right-6 top-3 font-serif text-8xl leading-none text-amber-400/[0.08] transition-colors duration-500 group-hover:text-amber-400/[0.15]">
                  “
                </div>

                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-1 text-amber-500">
                      {"★".repeat(testimonial.rating)}
                    </div>

                    <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700">
                      {testimonial.accent}
                    </span>
                  </div>

                  <p className="mt-6 text-base leading-8 text-slate-700 sm:text-lg">
                    “{testimonial.review}”
                  </p>

                  <div className="mt-7 flex items-center gap-4 border-t border-slate-200 pt-6">
                    <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full border border-amber-300 bg-amber-100 font-bold text-amber-800 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-slate-950">
                      {testimonial.initials}
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-950">
                        {testimonial.name}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {testimonial.trip}
                      </p>
                    </div>

                    <span className="ml-auto hidden rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-700 sm:block">
                      Verified
                    </span>
                  </div>
                </div>

                <div className="pointer-events-none absolute -bottom-20 -right-20 h-44 w-44 rounded-full bg-amber-400/0 blur-3xl transition-colors duration-700 group-hover:bg-amber-400/15" />

                <div className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-transparent via-amber-400 to-transparent transition-all duration-700 group-hover:w-full" />
              </motion.article>
            ))}
          </motion.div>
        </div>

        {/* Trust summary */}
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
          className="mt-8 overflow-hidden rounded-[2rem] bg-[#211a16] text-white shadow-[0_22px_70px_rgba(33,26,22,0.2)]"
        >
          <div className="grid lg:grid-cols-[1.1fr_1.9fr]">
            <div className="relative flex items-center px-7 py-10 sm:px-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
                  Trusted journeys
                </p>

                <h3 className="mt-3 text-3xl font-bold leading-tight">
                  Travel confidence built over decades.
                </h3>

                <div className="mt-5 flex items-center gap-3">
                  <span className="text-xl text-amber-400">
                    ★★★★★
                  </span>

                  <span className="text-sm text-white/60">
                    Loved by travellers
                  </span>
                </div>
              </div>

              <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-amber-400/10 blur-[90px]" />
            </div>

            <div className="grid grid-cols-3 border-t border-white/10 lg:border-l lg:border-t-0">
              <div className="flex flex-col justify-center px-4 py-8 text-center sm:px-6">
                <p className="text-3xl font-bold text-amber-400 sm:text-4xl">
                  4.9/5
                </p>

                <p className="mt-2 text-xs leading-5 text-white/55 sm:text-sm">
                  Average rating
                </p>
              </div>

              <div className="flex flex-col justify-center border-x border-white/10 px-4 py-8 text-center sm:px-6">
                <p className="text-3xl font-bold text-amber-400 sm:text-4xl">
                  10K+
                </p>

                <p className="mt-2 text-xs leading-5 text-white/55 sm:text-sm">
                  Happy travellers
                </p>
              </div>

              <div className="flex flex-col justify-center px-4 py-8 text-center sm:px-6">
                <p className="text-3xl font-bold text-amber-400 sm:text-4xl">
                  30+
                </p>

                <p className="mt-2 text-xs leading-5 text-white/55 sm:text-sm">
                  Years of service
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <p className="mt-5 text-center text-xs leading-6 text-slate-500">
          Replace these sample testimonials with verified customer reviews
          before publishing the website publicly.
        </p>
      </div>
    </section>
  );
}