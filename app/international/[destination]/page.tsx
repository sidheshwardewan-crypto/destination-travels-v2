import TripPlanner from "@/components/TripPlanner";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

type InternationalPackage = {
  name: string;
  tagline: string | null;
  image: string | null;
  description: string | null;
  duration: string | null;
  price: string | null;
  highlights: string[] | null;
};

interface Props {
  params: Promise<{
    destination: string;
  }>;
}

export default async function DestinationPage({ params }: Props) {
  const { destination } = await params;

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
        tagline,
        image,
        description,
        duration,
        price,
        highlights
      `
    )
    .eq("slug", destination)
    .eq("category", "international")
    .eq("published", true)
    .maybeSingle();

  if (error) {
    console.error("Error loading international package:", error);
    notFound();
  }

  if (!data) {
    notFound();
  }

  const packageData = data as InternationalPackage;

  const highlights = Array.isArray(packageData.highlights)
    ? packageData.highlights
    : [];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative flex min-h-[75vh] items-end overflow-hidden bg-slate-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${packageData.image || ""}')`,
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
            {packageData.name}
          </h1>

          <p className="mt-5 max-w-2xl text-xl leading-8 text-slate-200">
            {packageData.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-md">
              {packageData.duration || "Custom duration"}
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
              Experience the best of {packageData.name}
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              {packageData.description}
            </p>

            <h3 className="mt-10 text-2xl font-bold text-slate-900">
              Package highlights
            </h3>

            {highlights.length > 0 && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {highlights.map((highlight, index) => (
                  <div
                    key={`${highlight}-${index}`}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-300 hover:bg-amber-50"
                  >
                    <p className="font-semibold text-slate-800">
                      <span className="mr-2 text-amber-500">✓</span>
                      {highlight}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Price + Planner */}
          <aside className="h-fit rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-amber-400">
              Starting from
            </p>

            <p className="mt-3 text-5xl font-bold">
              {packageData.price || "On request"}
            </p>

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

            <TripPlanner destination={packageData.name} />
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