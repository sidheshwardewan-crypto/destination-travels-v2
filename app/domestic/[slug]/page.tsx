import Hero from "@/components/package/Hero";
import TripPlanner from "@/components/TripPlanner";
import { notFound } from "next/navigation";

const packageData = {
  "himachal-pradesh": {
    name: "Himachal Pradesh",
    location: "Himachal Pradesh, India",
    titleLineOne: "Enchanting",
    titleLineTwo: "Himachal",
    heroDescription:
      "A beautifully planned mountain escape featuring scenic drives, comfortable stays and unforgettable experiences across Himachal Pradesh.",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=2000&q=90",
    duration: "5 Days / 4 Nights",
    price: "₹18,999",
    idealFor: "Couples and Families",
    heading: "Discover the beauty of Himachal Pradesh",
    description:
      "Enjoy a relaxing mountain holiday with scenic drives, comfortable hotel stays and beautiful sightseeing experiences.",
    highlightsDescription:
      "A balanced mountain holiday with comfort, sightseeing and enough flexibility to customise the experience.",
    inclusions: [
      "Comfortable hotel stay",
      "Private transfers",
      "Daily breakfast",
      "Local sightseeing",
      "Flexible customisation",
      "Travel assistance",
    ],
    highlights: [
      {
        icon: "🏔️",
        title: "Scenic Mountain Views",
        text: "Enjoy beautiful valleys, mountain roads and peaceful natural surroundings.",
      },
      {
        icon: "🏨",
        title: "Comfortable Stays",
        text: "Choose hotels according to your preferred budget and comfort.",
      },
      {
        icon: "🚗",
        title: "Private Transfers",
        text: "Travel comfortably with planned private transport.",
      },
      {
        icon: "☕",
        title: "Relaxed Experience",
        text: "A well-paced holiday for couples, families and groups.",
      },
      {
        icon: "🗺️",
        title: "Customisable Plan",
        text: "Modify your trip around dates, budget and preferences.",
      },
      {
        icon: "📞",
        title: "Travel Assistance",
        text: "Support before and during your holiday.",
      },
    ],
  },

  andaman: {
    name: "Andaman",
    location: "Andaman Islands, India",
    titleLineOne: "Escape to",
    titleLineTwo: "Andaman",
    heroDescription:
      "Discover turquoise waters, white-sand beaches and tropical island experiences.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=90",
    duration: "6 Days / 5 Nights",
    price: "₹27,999",
    idealFor: "Couples, Families and Honeymooners",
    heading: "Experience the tropical beauty of Andaman",
    description:
      "Enjoy beautiful beaches, ferry journeys, island sightseeing and comfortable stays.",
    highlightsDescription:
      "A tropical island escape combining beaches, nature and relaxation.",
    inclusions: [
      "Comfortable hotel stay",
      "Airport transfers",
      "Daily breakfast",
      "Island sightseeing",
      "Ferry transfers",
      "Travel assistance",
    ],
    highlights: [
      {
        icon: "🏝️",
        title: "Beautiful Islands",
        text: "Explore tropical islands surrounded by clear blue water.",
      },
      {
        icon: "🌊",
        title: "Pristine Beaches",
        text: "Relax on peaceful beaches and enjoy memorable sunsets.",
      },
      {
        icon: "🤿",
        title: "Water Activities",
        text: "Add snorkelling, scuba diving and other activities.",
      },
      {
        icon: "⛴️",
        title: "Island Transfers",
        text: "Travel between popular islands by ferry.",
      },
      {
        icon: "🏨",
        title: "Comfortable Stays",
        text: "Choose hotels or resorts around your budget.",
      },
      {
        icon: "📞",
        title: "Travel Assistance",
        text: "Support throughout your Andaman trip.",
      },
    ],
  },

  goa: {
    name: "Goa",
    location: "Goa, India",
    titleLineOne: "Beachside",
    titleLineTwo: "Goa",
    heroDescription:
      "Enjoy golden beaches, lively markets and memorable coastal experiences.",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=2000&q=90",
    duration: "4 Days / 3 Nights",
    price: "₹15,999",
    idealFor: "Families, Couples and Friends",
    heading: "Relax, explore and enjoy the spirit of Goa",
    description:
      "Experience beaches, sightseeing, cafés and plenty of time to unwind.",
    highlightsDescription:
      "A fun coastal escape combining beaches, sightseeing and relaxation.",
    inclusions: [
      "Comfortable hotel stay",
      "Airport or railway transfers",
      "Daily breakfast",
      "North Goa sightseeing",
      "South Goa sightseeing",
      "Travel assistance",
    ],
    highlights: [
      {
        icon: "🏖️",
        title: "Beautiful Beaches",
        text: "Spend time at Goa's popular beaches.",
      },
      {
        icon: "🌅",
        title: "Memorable Sunsets",
        text: "Enjoy beautiful evenings beside the Arabian Sea.",
      },
      {
        icon: "🚗",
        title: "Local Sightseeing",
        text: "Explore churches, markets and viewpoints.",
      },
      {
        icon: "🍽️",
        title: "Food and Cafés",
        text: "Discover Goa's lively food scene.",
      },
      {
        icon: "🏨",
        title: "Flexible Stays",
        text: "Choose from family hotels and beach resorts.",
      },
      {
        icon: "📞",
        title: "Travel Assistance",
        text: "Support throughout your Goa holiday.",
      },
    ],
  },

  ladakh: {
    name: "Leh Ladakh",
    location: "Ladakh, India",
    titleLineOne: "Adventure in",
    titleLineTwo: "Ladakh",
    heroDescription:
      "Journey through dramatic mountains, high-altitude roads and Himalayan landscapes.",
    image:
      "https://images.pexels.com/photos/17650347/pexels-photo-17650347/free-photo-of-valley-in-kashmir-and-ladakh.jpeg?auto=compress&cs=tinysrgb&w=2200",
    duration: "6 Days / 5 Nights",
    price: "₹27,999",
    idealFor: "Adventure Lovers, Couples and Groups",
    heading: "Discover the extraordinary landscapes of Ladakh",
    description:
      "Experience scenic drives, mountain passes, monasteries and high-altitude lakes.",
    highlightsDescription:
      "An unforgettable Himalayan adventure combining scenery and culture.",
    inclusions: [
      "Comfortable hotel stay",
      "Airport transfers",
      "Daily breakfast and dinner",
      "Local sightseeing",
      "Planned road transfers",
      "Travel assistance",
    ],
    highlights: [
      {
        icon: "🏔️",
        title: "High-Altitude Landscapes",
        text: "Explore dramatic mountains and open valleys.",
      },
      {
        icon: "🛣️",
        title: "Iconic Road Journeys",
        text: "Travel famous mountain routes.",
      },
      {
        icon: "🏞️",
        title: "Beautiful Lakes",
        text: "Visit spectacular high-altitude lakes.",
      },
      {
        icon: "🛕",
        title: "Monasteries and Culture",
        text: "Discover Ladakhi heritage and traditions.",
      },
      {
        icon: "🚙",
        title: "Adventure Transfers",
        text: "Planned transfers for Ladakh terrain.",
      },
      {
        icon: "📞",
        title: "Travel Assistance",
        text: "Support throughout your Ladakh journey.",
      },
    ],
  },

  kerala: {
    name: "Kerala",
    location: "Kerala, India",
    titleLineOne: "Escape to",
    titleLineTwo: "Kerala",
    heroDescription:
      "Drift through peaceful backwaters, lush green landscapes and beautiful tropical scenery.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=2000&q=90",
    duration: "6 Days / 5 Nights",
    price: "₹24,999",
    idealFor: "Families, Couples and Honeymooners",
    heading: "Discover the peaceful beauty of Kerala",
    description:
      "Experience tranquil backwaters, hill country, tropical landscapes and comfortable stays.",
    highlightsDescription:
      "A refreshing South Indian escape combining nature, culture and relaxation.",
    inclusions: [
      "Comfortable hotel stay",
      "Private transfers",
      "Daily breakfast",
      "Local sightseeing",
      "Backwater experience",
      "Travel assistance",
    ],
    highlights: [
      {
        icon: "🌴",
        title: "Tropical Landscapes",
        text: "Travel through lush greenery and coconut palms.",
      },
      {
        icon: "🛶",
        title: "Kerala Backwaters",
        text: "Experience Kerala's famous waterways.",
      },
      {
        icon: "⛰️",
        title: "Hill Country",
        text: "Explore tea gardens and scenic viewpoints.",
      },
      {
        icon: "🏨",
        title: "Relaxing Stays",
        text: "Choose hotels, resorts and memorable backwater stays.",
      },
      {
        icon: "🚗",
        title: "Private Transfers",
        text: "Travel comfortably between destinations.",
      },
      {
        icon: "📞",
        title: "Travel Assistance",
        text: "Support throughout your Kerala holiday.",
      },
    ],
  },

  rajasthan: {
    name: "Rajasthan",
    location: "Rajasthan, India",
    titleLineOne: "Royal",
    titleLineTwo: "Rajasthan",
    heroDescription:
      "Discover magnificent forts, royal palaces, deserts and colourful culture.",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=2000&q=90",
    duration: "7 Days / 6 Nights",
    price: "₹29,999",
    idealFor: "Families, Couples, Friends and Groups",
    heading: "Journey through the royal heart of India",
    description:
      "Explore Rajasthan through forts, palaces, markets, desert landscapes and cultural experiences.",
    highlightsDescription:
      "A journey combining royal heritage, architecture and desert experiences.",
    inclusions: [
      "Comfortable hotel stay",
      "Private transfers",
      "Daily breakfast",
      "City sightseeing",
      "Heritage experiences",
      "Travel assistance",
    ],
    highlights: [
      {
        icon: "🏰",
        title: "Forts and Palaces",
        text: "Discover spectacular royal architecture.",
      },
      {
        icon: "🐪",
        title: "Desert Experiences",
        text: "Experience Rajasthan's famous desert landscapes.",
      },
      {
        icon: "✨",
        title: "Royal Heritage",
        text: "Explore cities shaped by royal history.",
      },
      {
        icon: "🛍️",
        title: "Markets and Culture",
        text: "Discover colourful bazaars and local traditions.",
      },
      {
        icon: "🚗",
        title: "Scenic Road Journey",
        text: "Travel comfortably between famous cities.",
      },
      {
        icon: "📞",
        title: "Travel Assistance",
        text: "Support throughout your Rajasthan journey.",
      },
    ],
  },
};

interface PackagePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function PackagePage({
  params,
}: PackagePageProps) {
  const { slug } = await params;

  const data = packageData[slug as keyof typeof packageData];

  if (!data) {
    notFound();
  }

  const whatsappMessage = `Hi, I am interested in the ${data.name} package. Please share complete details and a customised quotation.`;

  return (
    <main className="bg-slate-50">
      <Hero
        name={data.name}
        location={data.location}
        titleLineOne={data.titleLineOne}
        titleLineTwo={data.titleLineTwo}
        description={data.heroDescription}
        image={data.image}
        duration={data.duration}
        price={data.price}
        whatsappMessage={whatsappMessage}
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">
                About This Package
              </p>

              <h2 className="mt-4 text-4xl font-bold text-slate-900">
                {data.heading}
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                {data.description}
              </p>

              <p className="mt-5 text-lg leading-8 text-slate-600">
                The final travel plan can be customised according to your dates,
                budget, hotel preference and pickup location.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {data.inclusions.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5 font-medium text-slate-700"
                  >
                    <span className="mr-3 text-amber-500">✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div
              id="enquiry"
              className="h-fit rounded-3xl bg-slate-900 p-8 text-white shadow-xl"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
                Package Details
              </p>

              <div className="mt-7 space-y-5">
                <div className="border-b border-white/10 pb-4">
                  <p className="text-sm text-white/50">Duration</p>
                  <p className="mt-1 text-lg font-semibold">
                    {data.duration}
                  </p>
                </div>

                <div className="border-b border-white/10 pb-4">
                  <p className="text-sm text-white/50">Starting Price</p>
                  <p className="mt-1 text-2xl font-bold text-amber-300">
                    {data.price}
                  </p>
                </div>

                <div className="border-b border-white/10 pb-4">
                  <p className="text-sm text-white/50">Ideal For</p>
                  <p className="mt-1 text-lg font-semibold">
                    {data.idealFor}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-white/50">Itinerary</p>
                  <p className="mt-1 text-lg font-semibold">
                    Available on request
                  </p>
                </div>
              </div>

              <TripPlanner destination={data.name} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">
              Package Highlights
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              What makes this holiday special
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              {data.highlightsDescription}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="text-4xl">{item.icon}</div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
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
    </main>
  );
}