import Hero from "@/components/package/Hero";
import TripPlanner from "@/components/TripPlanner";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

type PackageHighlight = {
  icon: string;
  title: string;
  text: string;
};

type DomesticPackage = {
  name: string;
  location: string | null;
  title_line_one: string | null;
  title_line_two: string | null;
  hero_description: string | null;
  image: string | null;
  duration: string | null;
  price: string | null;
  ideal_for: string | null;
  heading: string | null;
  description: string | null;
  highlights_description: string | null;
  inclusions: string[] | null;
  highlights: PackageHighlight[] | null;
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

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error("Supabase environment variables are missing.");
    notFound();
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  const { data, error } = await supabase
    .from("packages")
    .select(
      `
        name,
        location,
        title_line_one,
        title_line_two,
        hero_description,
        image,
        duration,
        price,
        ideal_for,
        heading,
        description,
        highlights_description,
        inclusions,
        highlights
      `
    )
    .eq("slug", slug)
    .eq("category", "domestic")
    .eq("published", true)
    .maybeSingle();

  if (error) {
    console.error("Error loading domestic package:", error);
    notFound();
  }

  if (!data) {
    notFound();
  }

  const packageData = data as DomesticPackage;

  const inclusions = Array.isArray(packageData.inclusions)
    ? packageData.inclusions
    : [];

  const highlights = Array.isArray(packageData.highlights)
    ? packageData.highlights
    : [];

  const whatsappMessage = `Hi, I am interested in the ${packageData.name} package. Please share complete details and a customised quotation.`;

  return (
    <main className="bg-slate-50">
      <Hero
        name={packageData.name}
        location={packageData.location || ""}
        titleLineOne={packageData.title_line_one || packageData.name}
        titleLineTwo={packageData.title_line_two || ""}
        description={packageData.hero_description || ""}
        image={packageData.image || ""}
        duration={packageData.duration || ""}
        price={packageData.price || ""}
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
                {packageData.heading ||
                  `Discover ${packageData.name}`}
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                {packageData.description}
              </p>

              <p className="mt-5 text-lg leading-8 text-slate-600">
                The final travel plan can be customised according to your
                dates, budget, hotel preference and pickup location.
              </p>

              {inclusions.length > 0 && (
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {inclusions.map((item, index) => (
                    <div
                      key={`${item}-${index}`}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-5 font-medium text-slate-700"
                    >
                      <span className="mr-3 text-amber-500">✓</span>
                      {item}
                    </div>
                  ))}
                </div>
              )}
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
                    {packageData.duration || "Customisable"}
                  </p>
                </div>

                <div className="border-b border-white/10 pb-4">
                  <p className="text-sm text-white/50">
                    Starting Price
                  </p>

                  <p className="mt-1 text-2xl font-bold text-amber-300">
                    {packageData.price || "On request"}
                  </p>
                </div>

                <div className="border-b border-white/10 pb-4">
                  <p className="text-sm text-white/50">Ideal For</p>

                  <p className="mt-1 text-lg font-semibold">
                    {packageData.ideal_for || "All travellers"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-white/50">Itinerary</p>

                  <p className="mt-1 text-lg font-semibold">
                    Available on request
                  </p>
                </div>
              </div>

              <TripPlanner destination={packageData.name} />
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
              {packageData.highlights_description}
            </p>
          </div>

          {highlights.length > 0 && (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {highlights.map((item, index) => (
                <div
                  key={`${item.title}-${index}`}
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
          )}
        </div>
      </section>
    </main>
  );
}