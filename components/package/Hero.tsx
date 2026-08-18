interface PackageHeroProps {
  name: string;
  location: string;
  titleLineOne: string;
  titleLineTwo: string;
  description: string;
  image: string;
  duration: string;
  price: string;
  whatsappMessage: string;
}

export default function Hero({
  name,
  location,
  titleLineOne,
  titleLineTwo,
  description,
  image,
  duration,
  price,
  whatsappMessage,
}: PackageHeroProps) {
  const whatsappUrl = `https://wa.me/919418041414?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section
      className="relative flex min-h-[88vh] items-end overflow-hidden"
      style={{
        backgroundImage: `url('${image}')`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-36 md:pb-20">
        <div className="max-w-3xl text-white">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-md">
            <span className="text-amber-300">✦</span>
            {location}
          </div>

          <h1 className="mt-6 text-5xl font-bold leading-tight md:text-7xl">
            {titleLineOne}
            <span className="block text-amber-300">{titleLineTwo}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 md:text-xl">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
            <span className="text-lg text-amber-300">★★★★★</span>
            <span className="font-semibold">4.9</span>
            <span className="text-white/60">Trusted by happy travellers</span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <div className="rounded-full border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-md">
              {duration}
            </div>

            <div className="rounded-full border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-md">
              Private Transfers
            </div>

            <div className="rounded-full border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-md">
              Breakfast Included
            </div>

            <div className="rounded-full border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-md">
              Fully Customisable
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-white/60">
                Starting from
              </p>

              <div className="mt-2 flex items-end gap-2">
                <span className="text-4xl font-bold text-amber-300">
                  {price}
                </span>

                <span className="pb-1 text-white/60">per person</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center rounded-full bg-amber-400 px-7 py-4 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-amber-300"
              >
                Get Custom Quote
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/20"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 text-center text-white/60 md:block">
        <p className="text-xs uppercase tracking-[0.25em]">
          Explore {name}
        </p>

        <div className="mx-auto mt-2 h-8 w-px bg-white/40" />
      </div>
    </section>
  );
}