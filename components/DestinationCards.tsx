"use client";

import { motion } from "framer-motion";
import { usePageTransition } from "@/components/TransitionProvider";

const destinations = [
  {
    name: "Himachal Pradesh",
    type: "Mountains · Nature · Adventure",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1600&q=90",
    href: "/domestic/himachal-pradesh",
    location: "India",
    size: "large",
  },
  {
    name: "Andaman",
    type: "Islands · Beaches · Escape",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=90",
    href: "/domestic/andaman",
    location: "India",
    size: "normal",
  },
  {
    name: "Dubai",
    type: "Luxury · Shopping · Experiences",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=90",
    href: "/international/dubai",
    location: "United Arab Emirates",
    size: "normal",
  },
  {
    name: "Bali",
    type: "Beaches · Wellness · Romance",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=90",
    href: "/international/bali",
    location: "Indonesia",
    size: "normal",
  },
  {
    name: "Thailand",
    type: "Culture · Islands · Nightlife",
    image:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1400&q=90",
    href: "/international/thailand",
    location: "Southeast Asia",
    size: "normal",
  },
  {
    name: "Goa",
    type: "Beaches · Fun · Relaxation",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=90",
    href: "/domestic/goa",
    location: "India",
    size: "wide",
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

export default function DestinationCards() {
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
      id="destinations"
      className="relative overflow-hidden bg-[#F4D6A0] py-24 sm:py-28"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full bg-amber-200/30 blur-[120px]" />

      <div className="pointer-events-none absolute -left-52 bottom-10 h-[30rem] w-[30rem] rounded-full bg-sky-200/30 blur-[130px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-100/30 blur-[130px]" />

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
            amount: 0.25,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-amber-500" />

              <p className="text-xs font-bold uppercase tracking-[0.35em] text-amber-600 sm:text-sm">
                Popular destinations
              </p>
            </div>

            <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.035em] text-slate-950 sm:text-5xl lg:text-6xl">
              See the world.
              <span className="block text-amber-500">
                Feel every moment.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Discover breathtaking landscapes, beautiful islands and
              unforgettable cities through journeys designed around you.
            </p>
          </div>

          <a
            href="/international"
            onClick={(event) =>
              handleNavigation(event, "/international")
            }
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-900 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-slate-950 hover:bg-slate-950 hover:text-white hover:shadow-xl"
          >
            Explore all destinations

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>

        {/* Editorial destination grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.12,
          }}
          className="mt-14 grid auto-rows-[310px] gap-5 sm:auto-rows-[340px] md:grid-cols-2 lg:grid-cols-4"
        >
          {destinations.map((destination) => {
            const sizeClasses =
              destination.size === "large"
                ? "md:row-span-2 lg:col-span-2"
                : destination.size === "wide"
                  ? "md:col-span-2 lg:col-span-2"
                  : "";

            return (
              <motion.a
                key={destination.name}
                href={destination.href}
                onClick={(event) =>
                  handleNavigation(event, destination.href)
                }
                variants={cardVariants}
                whileHover={{
                  y: -8,
                }}
                className={`group relative isolate overflow-hidden rounded-[2rem] bg-slate-900 shadow-[0_20px_55px_rgba(15,23,42,0.14)] ${sizeClasses}`}
              >
                {/* Destination image */}
                <img
                  src={destination.image}
                  alt={`${destination.name} travel destination`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />

                {/* Cinematic overlays */}
                <div className="absolute inset-0 bg-slate-950/5 transition-colors duration-700 group-hover:bg-slate-950/20" />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/15 to-transparent" />

                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/25 via-transparent to-transparent opacity-70" />

                {/* Soft light effect */}
                <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-300/0 blur-3xl transition-all duration-700 group-hover:bg-amber-300/20" />

                {/* Top details */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-6">
                  <span className="rounded-full border border-white/20 bg-slate-950/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-white shadow-lg backdrop-blur-xl">
                    {destination.location}
                  </span>

                  <span className="flex h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white opacity-0 backdrop-blur-xl transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    ✦
                  </span>
                </div>

                {/* Bottom content */}
                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-300 sm:text-xs">
                    {destination.type}
                  </p>

                  <div className="mt-3 flex items-end justify-between gap-5">
                    <div>
                      <h3
                        className={`font-bold tracking-[-0.03em] ${
                          destination.size === "large"
                            ? "text-4xl sm:text-5xl"
                            : "text-3xl"
                        }`}
                      >
                        {destination.name}
                      </h3>

                      <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-700 group-hover:mt-3 group-hover:max-h-20 group-hover:opacity-100">
                        <p className="max-w-md text-sm leading-6 text-white/75">
                          Discover curated stays, memorable experiences and
                          holidays created especially for you.
                        </p>
                      </div>
                    </div>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-xl backdrop-blur-xl transition-all duration-500 group-hover:rotate-45 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-slate-950">
                      ↗
                    </div>
                  </div>
                </div>

                {/* Animated border */}
                <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-white/10 transition-colors duration-700 group-hover:border-amber-300/50" />

                {/* Bottom shine */}
                <div className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-transparent via-amber-300 to-transparent transition-all duration-700 group-hover:w-full" />
              </motion.a>
            );
          })}
        </motion.div>

        {/* Visual inspiration strip */}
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
          className="relative mt-6 overflow-hidden rounded-[2rem] bg-slate-950"
        >
          <img
            src="https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=2000&q=90"
            alt="Beautiful mountain travel landscape"
            loading="lazy"
            className="h-[320px] w-full object-cover transition-transform duration-[1800ms] hover:scale-105 sm:h-[380px]"
          />

          <div className="absolute inset-0 bg-slate-950/25" />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/45 to-transparent" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-2xl px-7 py-10 text-white sm:px-12 lg:px-16">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
                Travel inspiration
              </p>

              <h3 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Some places are not meant to be imagined.
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                They are meant to be explored, experienced and remembered for
                a lifetime.
              </p>

              <a
                href="/domestic"
                onClick={(event) =>
                  handleNavigation(event, "/domestic")
                }
                className="group mt-7 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-amber-300 hover:bg-amber-400 hover:text-slate-950"
              >
                Begin exploring

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}