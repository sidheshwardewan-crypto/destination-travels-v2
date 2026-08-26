"use client";

import { motion } from "framer-motion";
import HotDeals from "@/components/HotDeals";
import Footer from "@/components/Footer";

export default function HotDealsPage() {
  return (
    <main className="min-h-screen bg-[#fffaf0]">
      <section className="relative overflow-hidden bg-[#071329] px-6 pb-20 pt-36 text-white sm:pb-24 sm:pt-40 lg:px-10">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-amber-400/10 blur-[120px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-sky-400/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-amber-300">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
              </span>
              Live Offers
            </div>

            <h1 className="mt-6 text-5xl font-black leading-[0.98] tracking-[-0.045em] sm:text-6xl md:text-7xl">
              Hot deals.
              <span className="block text-amber-300">
                Not ordinary packages.
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
              Short-window offers our travel team thinks are genuinely worth
              grabbing — flights, premium stays and curated experiences bundled
              at exceptional value.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-white/80">
              <span className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2">✈ Flights</span>
              <span className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2">🏨 Premium stays</span>
              <span className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2">🚘 Transfers</span>
              <span className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2">✨ Experiences</span>
            </div>
          </motion.div>
        </div>
      </section>

      <HotDeals />

      <Footer />
    </main>
  );
}