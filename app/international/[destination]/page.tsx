import TripPlanner from "@/components/TripPlanner";

const destinationData = {
  dubai: {
    name: "Dubai",
    tagline: "Luxury, adventure and iconic city experiences.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2000&q=90",
    description:
      "Experience Dubai’s futuristic skyline, luxury shopping, desert adventures, world-famous attractions and Arabian hospitality.",
    duration: "4 Nights / 5 Days",
    price: "₹54,999",
    highlights: [
      "Dubai city tour",
      "Burj Khalifa entry",
      "Desert safari with dinner",
      "Dhow cruise with dinner",
      "Airport transfers",
      "Daily breakfast",
    ],
  },
spain: {
    name: "Zindagi Na Milegi Dobara",
    tagline: "A cinematic Spain road trip made for unforgettable memories.",
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=2000&q=90",
    description:
      "Experience Spain through an unforgettable road-trip inspired journey featuring vibrant cities, coastal drives, Spanish culture, food, adventure and memorable moments with friends.",
    duration: "7 Nights / 8 Days",
    price: "₹1,29,999",
    highlights: [
      "Barcelona city experience",
      "Scenic Spain road journey",
      "Valencia exploration",
      "Seville and Andalusia",
      "Madrid sightseeing",
      "Customisable road-trip itinerary",
    ],
  },
  
  thailand: {
    name: "Thailand",
    tagline: "Beaches, nightlife and vibrant city experiences.",
    image:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=2000&q=90",
    description:
      "Experience Thailand’s tropical islands, energetic cities, cultural landmarks and exciting nightlife.",
    duration: "5 Nights / 6 Days",
    price: "₹32,999",
    highlights: [
      "Bangkok city tour",
      "Pattaya Coral Island",
      "Alcazar show",
      "Temple sightseeing",
      "Airport transfers",
      "Daily breakfast",
    ],
  },

  singapore: {
    name: "Singapore",
    tagline: "Modern attractions and unforgettable family holidays.",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=2000&q=90",
    description:
      "Explore Singapore’s modern skyline, family attractions, cultural neighbourhoods and world-famous landmarks.",
    duration: "4 Nights / 5 Days",
    price: "₹44,999",
    highlights: [
      "Singapore city tour",
      "Sentosa Island",
      "Universal Studios",
      "Gardens by the Bay",
      "Airport transfers",
      "Daily breakfast",
    ],
  },

  vietnam: {
    name: "Vietnam",
    tagline: "Culture, cuisine and breathtaking landscapes.",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=2000&q=90",
    description:
      "Travel through Vietnam’s historic cities, natural landscapes, traditional markets and culinary experiences.",
    duration: "6 Nights / 7 Days",
    price: "₹46,999",
    highlights: [
      "Hanoi city tour",
      "Halong Bay cruise",
      "Local cultural experiences",
      "Guided sightseeing",
      "Airport transfers",
      "Daily breakfast",
    ],
  },

  malaysia: {
    name: "Malaysia",
    tagline: "City attractions, islands and multicultural experiences.",
    image:
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=2000&q=90",
    description:
      "Enjoy Malaysia’s exciting cities, island escapes, family attractions and diverse cultural experiences.",
    duration: "5 Nights / 6 Days",
    price: "₹39,999",
    highlights: [
      "Kuala Lumpur city tour",
      "Genting Highlands",
      "Batu Caves",
      "Cable car experience",
      "Airport transfers",
      "Daily breakfast",
    ],
  },
bali: {
    name: "Bali",
    tagline: "Temples, beaches and romantic island escapes.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=2000&q=90",
    description:
      "Discover Bali through peaceful temples, tropical beaches, cultural experiences and beautiful luxury resorts.",
    duration: "5 Nights / 6 Days",
    price: "₹49,999",
    highlights: [
      "Ubud sightseeing",
      "Kintamani volcano tour",
      "Tanah Lot Temple",
      "Water sports experience",
      "Private airport transfers",
      "Daily breakfast",
    ],
  },
  maldives: {
    name: "Maldives",
    tagline: "Overwater villas, turquoise lagoons and private island romance.",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=2000&q=90",
    description:
      "Escape to the Maldives for crystal-clear lagoons, beautiful resorts, private beaches and unforgettable romantic experiences designed for complete relaxation.",
    duration: "4 Nights / 5 Days",
    price: "₹89,999",
    highlights: [
      "Luxury island resort stay",
      "Overwater villa options",
      "Daily breakfast",
      "Speedboat or seaplane transfers",
      "Romantic beach experiences",
      "Customisable honeymoon upgrades",
    ],
  },

  paris: {
    name: "Paris",
    tagline: "Timeless romance, elegant streets and iconic city experiences.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2000&q=90",
    description:
      "Experience Paris through romantic evenings, iconic landmarks, charming neighbourhoods, elegant cafés and unforgettable moments in one of the world's most celebrated cities.",
    duration: "4 Nights / 5 Days",
    price: "₹94,999",
    highlights: [
      "Eiffel Tower experience",
      "Seine River cruise",
      "Paris city sightseeing",
      "Romantic evening experiences",
      "Airport transfers",
      "Daily breakfast",
    ],
  },


  europe: {
    name: "Classic Europe",
    tagline: "Paris, Switzerland and Italy in one timeless journey.",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=2000&q=90",
    description:
      "Discover some of Europe’s most iconic destinations through a beautifully planned journey combining romantic cities, alpine landscapes, scenic routes and unforgettable cultural experiences.",
    duration: "9 Nights / 10 Days",
    price: "₹1,79,999",
    highlights: [
      "Paris sightseeing",
      "Swiss Alps experience",
      "Lucerne and Interlaken",
      "Venice exploration",
      "Rome city tour",
      "Customisable European itinerary",
    ],
  },
};

interface Props {
  params: Promise<{
    destination: string;
  }>;
}

export default async function DestinationPage({ params }: Props) {
  const { destination } = await params;

  const data =
    destinationData[destination as keyof typeof destinationData];

  if (!data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <h1 className="text-5xl font-bold">Destination not found</h1>

          <p className="mt-4 text-slate-300">
            This destination page has not been added yet.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative flex min-h-[75vh] items-end overflow-hidden bg-slate-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${data.image}')`,
          }}
        />

        <div className="absolute inset-0 bg-slate-950/20" />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-36 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
            International holiday
          </p>

          <h1 className="mt-4 max-w-5xl text-5xl font-bold leading-tight md:text-7xl lg:text-8xl">
            {data.name}
          </h1>

          <p className="mt-5 max-w-2xl text-xl leading-8 text-slate-200">
            {data.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-md">
              {data.duration}
            </span>

            <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-md">
              Customisable Package
            </span>
          </div>
        </div>
      </section>

      {/* Package overview */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.5fr_0.8fr] lg:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
              Package overview
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Experience the best of {data.name}
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              {data.description}
            </p>

            <h3 className="mt-10 text-2xl font-bold text-slate-900">
              Package highlights
            </h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {data.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-300 hover:bg-amber-50"
                >
                  <p className="font-semibold text-slate-800">
                    <span className="mr-2 text-amber-500">✓</span>
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Price + Planner */}
          <aside className="h-fit rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-amber-400">
              Starting from
            </p>

            <p className="mt-3 text-5xl font-bold">{data.price}</p>

            <p className="mt-2 text-sm text-slate-400">
              Per person, based on 2 adults
            </p>

            <div className="my-7 h-px bg-white/10" />

            <div className="space-y-4 text-sm text-slate-300">
              <p>✓ Hotel accommodation</p>
              <p>✓ Daily breakfast</p>
              <p>✓ Airport transfers</p>
              <p>✓ Sightseeing</p>
              <p>✓ Customisation available</p>
            </div>

            <TripPlanner destination={data.name} />
          </aside>
        </div>
      </section>

      {/* Personalisation */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
            Personalised travel
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
            Your holiday, designed your way
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Travel dates, hotels, sightseeing and duration can be customised
            according to your budget and preferences.
          </p>
        </div>
      </section>
    </main>
  );
}