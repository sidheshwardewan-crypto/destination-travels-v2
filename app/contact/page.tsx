export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-28 text-white">
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
            Contact Destination Travels
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
            Let’s plan your
            <span className="block text-amber-400">next holiday.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
            Tell us where you want to go, when you want to travel and what kind
            of experience you’re looking for.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          {/* Contact Details */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              Get In Touch
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
              We’re here to help you travel better.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Contact us for domestic holidays, international packages, hotel
              bookings, flights, visa assistance and customised travel plans.
            </p>

            <div className="mt-10 space-y-5">
              <a
                href="tel:+919418041414"
                className="block rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:border-amber-400 hover:bg-white hover:shadow-lg"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-500">
                  Call Us
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-900">
                  +91 94180 41414
                </p>
              </a>

              <a
                href="https://wa.me/919418041414"
                target="_blank"
                rel="noreferrer"
                className="block rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:border-amber-400 hover:bg-white hover:shadow-lg"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-500">
                  WhatsApp
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-900">
                  Chat With Our Travel Team
                </p>
              </a>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-500">
                  Office
                </p>

                <p className="mt-2 text-xl font-bold text-slate-900">
                  Dharamshala, Himachal Pradesh
                </p>
              </div>
            </div>
          </div>

          {/* Enquiry Card */}
          <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
              Start Planning
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Get your personalised holiday plan.
            </h2>

            <p className="mt-5 leading-7 text-slate-300">
              Share a few details and continue the conversation with us on
              WhatsApp.
            </p>

            <div className="mt-8 space-y-4">
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
              />

              <input
                type="tel"
                placeholder="Phone number"
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
              />

              <input
                type="text"
                placeholder="Destination you’re interested in"
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
              />

              <input
                type="text"
                placeholder="Tentative travel dates"
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
              />

              <textarea
                rows={4}
                placeholder="Tell us about your trip"
                className="w-full resize-none rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
              />

              <a
                href="https://wa.me/919418041414?text=Hi%2C%20I%20want%20help%20planning%20a%20holiday."
                target="_blank"
                rel="noreferrer"
                className="block w-full rounded-full bg-amber-400 px-6 py-4 text-center font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-amber-300"
              >
                Continue 
              </a>
            </div>

            <p className="mt-5 text-center text-xs leading-5 text-slate-400">
              We’ll help you with destination ideas, hotels, packages and travel
              planning.
            </p>
          </div>
        </div>
      </section>

      {/* Final Strip */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
          <h2 className="text-3xl font-bold text-slate-900">
            Domestic or international — your next journey starts here.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Reach out to our team and let’s turn your travel idea into a
            personalised holiday.
          </p>
        </div>
      </section>
    </main>
  );
}