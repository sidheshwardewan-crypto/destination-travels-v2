export default function EducationalToursPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section
        className="relative flex min-h-[78vh] items-end overflow-hidden bg-slate-950 text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=90')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="absolute inset-0 bg-slate-950/35" />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/20" />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 lg:px-10">
          <p className="text-sm font-bold uppercase tracking-[0.35em] text-amber-400">
            Educational Tours
          </p>

          <h1 className="mt-5 max-w-5xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
            Learning beyond
            <span className="block text-amber-400">the classroom.</span>
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200 md:text-xl">
            Safe, enriching and thoughtfully planned educational journeys for
            schools, colleges and student groups.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
              School Groups
            </span>

            <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
              College Tours
            </span>

            <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-xl">
              Custom Itineraries
            </span>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-500">
              Purposeful travel
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-slate-950 md:text-5xl">
              Educational journeys designed to inspire curiosity.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              We plan educational tours that combine learning, discovery,
              culture and memorable experiences while keeping safety and smooth
              coordination at the centre of every journey.
            </p>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Programs can be customised according to student age, group size,
              destination, academic focus, budget and travel duration.
            </p>
          </div>

          <div
            className="min-h-[480px] overflow-hidden rounded-[2rem] bg-cover bg-center shadow-2xl"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=90')",
            }}
          />
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-[#fffaf0] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-500">
              Why schools choose us
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-950 md:text-5xl">
              Planned with care from start to finish.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "✓",
                title: "Safety First",
                text: "Thoughtful planning, reliable transport and trusted accommodation for student groups.",
              },
              {
                icon: "◎",
                title: "Custom Programs",
                text: "Tour plans can be shaped around learning goals, age groups and school requirements.",
              },
              {
                icon: "✦",
                title: "Educational Experiences",
                text: "Museums, heritage sites, nature experiences, workshops and cultural learning.",
              },
              {
                icon: "⌂",
                title: "Group Accommodation",
                text: "Comfortable stays selected according to group size, budget and destination.",
              },
              {
                icon: "↗",
                title: "Smooth Coordination",
                text: "Transport, sightseeing and group movement planned to keep the journey organised.",
              },
              {
                icon: "☎",
                title: "Travel Support",
                text: "Assistance before and during the tour whenever support is required.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[1.8rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-xl font-bold text-amber-700">
                  {item.icon}
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
            Plan an educational journey
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
            Planning a school or college tour?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Share your group size, destination ideas, travel dates and budget.
            We’ll help you create a practical and memorable student journey.
          </p>

          <a
            href="https://wa.me/919418041414?text=Hi%2C%20I%20would%20like%20to%20plan%20an%20educational%20tour."
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-amber-400 px-8 py-4 font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300"
          >
            Plan Educational Tour
            <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}