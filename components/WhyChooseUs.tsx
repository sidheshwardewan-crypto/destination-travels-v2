"use client";

import { motion } from "framer-motion";

const features = [
  {
    number: "01",
    icon: "✦",
    title: "Personalised planning",
    description:
      "Every journey is shaped around your budget, interests, pace and travel style.",
  },
  {
    number: "02",
    icon: "◎",
    title: "Complete travel support",
    description:
      "From flights and hotels to transfers and sightseeing, we coordinate every detail.",
  },
  {
    number: "03",
    icon: "✓",
    title: "Trusted experience",
    description:
      "Decades of practical travel knowledge help us create reliable and memorable holidays.",
  },
  {
    number: "04",
    icon: "◇",
    title: "Handpicked experiences",
    description:
      "We select quality stays, dependable partners and experiences genuinely worth remembering.",
  },
];

const statistics = [
  {
    value: "30+",
    label: "Years of experience",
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

const featureContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const featureItem = {
  hidden: {
    opacity: 0,
    x: 45,
    y: 20,
    scale: 0.98,
    filter: "blur(5px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function WhyChooseUs() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#071329] py-24 text-white sm:py-28"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -left-48 top-1/4 h-[34rem] w-[34rem] rounded-full bg-amber-400/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-52 bottom-0 h-[34rem] w-[34rem] rounded-full bg-sky-400/10 blur-[150px]" />

      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-500/5 blur-[140px]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "78px 78px",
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
                Why choose us
              </p>
            </div>

            <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              Travel planning should feel
              <span className="block text-amber-400">effortless.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            Thoughtful planning, trusted support and personal attention come
            together to create journeys that feel smooth from beginning to end.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          {/* Visual story */}
          <motion.div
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
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {/* Main image */}
              <motion.div
                whileHover={{
                  y: -6,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="group relative col-span-2 overflow-hidden rounded-[2.2rem]"
              >
                <img
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1600&q=90"
                  alt="Traveller enjoying a beautiful destination"
                  className="h-[410px] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110 sm:h-[500px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent" />

                <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-slate-950/30 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-white backdrop-blur-xl sm:left-6 sm:top-6">
                  Travel with confidence
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-300">
                    Personal support
                  </p>

                  <h3 className="mt-3 max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
                    Someone reliable beside you at every step.
                  </h3>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                    Support before, during and after your holiday—so you can
                    focus on enjoying the journey.
                  </p>
                </div>
              </motion.div>

              {/* Supporting image one */}
              <motion.div
                whileHover={{
                  y: -6,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="group relative overflow-hidden rounded-[1.7rem]"
              >
                <img
                  src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=90"
                  alt="Road trip through scenic landscapes"
                  loading="lazy"
                  className="h-56 w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110 sm:h-64"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />

                <p className="absolute bottom-5 left-5 text-sm font-semibold text-white">
                  Carefully planned routes
                </p>
              </motion.div>

              {/* Supporting image two */}
              <motion.div
                whileHover={{
                  y: -6,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="group relative overflow-hidden rounded-[1.7rem]"
              >
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=90"
                  alt="Premium hotel and resort experience"
                  loading="lazy"
                  className="h-56 w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110 sm:h-64"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />

                <p className="absolute bottom-5 left-5 text-sm font-semibold text-white">
                  Handpicked stays
                </p>
              </motion.div>
            </div>

            {/* Floating review card */}
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-3 top-[43%] hidden rounded-2xl border border-white/15 bg-slate-950/75 px-5 py-4 shadow-2xl backdrop-blur-2xl sm:block lg:-right-8"
            >
              <div className="text-sm tracking-wider text-amber-400">
                ★ ★ ★ ★ ★
              </div>

              <p className="mt-2 text-sm font-bold text-white">
                Travel made personal
              </p>

              <p className="mt-1 text-xs text-white/55">
                Trusted since 1996
              </p>
            </motion.div>
          </motion.div>

          {/* Features */}
          <div>
            <motion.div
              variants={featureContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.18,
              }}
              className="grid gap-4"
            >
              {features.map((feature) => (
                <motion.div
                  key={feature.number}
                  variants={featureItem}
                  whileHover={{
                    y: -5,
                    scale: 1.01,
                  }}
                  className="group relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.055] p-6 shadow-[0_18px_55px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-colors duration-500 hover:border-amber-400/45 hover:bg-white/[0.085] sm:p-7"
                >
                  <div className="relative z-10 flex gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-2xl text-amber-400 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-slate-950">
                      {feature.icon}
                    </div>

                    <div>
                      <div className="flex items-center gap-3">
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-400">
                          {feature.number}
                        </p>

                        <span className="h-px w-8 bg-white/15 transition-all duration-500 group-hover:w-14 group-hover:bg-amber-400/60" />
                      </div>

                      <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                        {feature.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute -bottom-20 -right-16 h-44 w-44 rounded-full bg-amber-400/0 blur-3xl transition-all duration-700 group-hover:bg-amber-400/15" />

                  <div className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-transparent via-amber-300 to-transparent transition-all duration-700 group-hover:w-full" />
                </motion.div>
              ))}
            </motion.div>

            {/* Statistics */}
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
                delay: 0.25,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 grid grid-cols-3 gap-3 sm:gap-4"
            >
              {statistics.map((statistic, index) => (
                <motion.div
                  key={statistic.label}
                  whileHover={{
                    y: -5,
                    scale: 1.02,
                  }}
                  className={`rounded-[1.5rem] p-4 sm:p-6 ${
                    index === 0
                      ? "bg-gradient-to-br from-amber-300 to-amber-500 text-slate-950 shadow-[0_18px_50px_rgba(251,191,36,0.22)]"
                      : "border border-white/10 bg-white/[0.055] text-white backdrop-blur-xl"
                  }`}
                >
                  <p
                    className={`text-2xl font-bold tracking-tight sm:text-3xl ${
                      index === 0 ? "text-slate-950" : "text-amber-400"
                    }`}
                  >
                    {statistic.value}
                  </p>

                  <p
                    className={`mt-2 text-[11px] leading-5 sm:text-sm ${
                      index === 0 ? "font-semibold text-slate-800" : "text-slate-300"
                    }`}
                  >
                    {statistic.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}