export default function DomesticCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-28 text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <div className="inline-flex items-center gap-3 rounded-full border border-amber-300/20 bg-amber-300/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
          ✦ Your Journey Starts Here
        </div>

        <h2 className="mt-8 text-4xl font-bold leading-tight md:text-6xl">
          Let's create your
          <span className="block text-amber-300">
            perfect Indian holiday.
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/70">
          Whether you're dreaming of snow-capped mountains, peaceful backwaters,
          tropical beaches or royal palaces, we'll design a holiday that's
          tailored just for you.
        </p>

        <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="/#trip-planner"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-amber-400 px-8 py-5 text-lg font-semibold text-slate-950 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300"
          >
            Plan My Holiday

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>

          <a
            href="https://wa.me/919418041414"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-5 text-lg font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:bg-white/10"
          >
            Chat on WhatsApp

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              💬
            </span>
          </a>
        </div>

        <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">
          <div>
            <h3 className="text-3xl font-bold text-amber-300">29+</h3>
            <p className="mt-2 text-sm uppercase tracking-[0.15em] text-white/50">
              Years of Experience
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-amber-300">100+</h3>
            <p className="mt-2 text-sm uppercase tracking-[0.15em] text-white/50">
              Holiday Packages
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-amber-300">24/7</h3>
            <p className="mt-2 text-sm uppercase tracking-[0.15em] text-white/50">
              Travel Support
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}