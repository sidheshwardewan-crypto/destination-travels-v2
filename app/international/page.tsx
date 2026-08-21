"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const fallbackDestinations = [
  {
    name: "Dubai",
    title: "Luxury Dubai",
    duration: "6 Days / 5 Nights",
    mood: "Luxury · Experiences",
    description:
      "Luxury stays, desert adventures, iconic attractions and world-class shopping.",
    price: "₹54,999",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85",
    href: "/international/dubai",
    badge: "Luxury Escape",
  },

  {
    name: "Zindagi Na Milegi Dobara",
    title: "Zindagi Na Milegi Dobara",
    duration: "8 Days / 7 Nights",
    mood: "Spain · Road Trip · Friends",
    description:
      "A cinematic Spain road trip inspired by friendship, freedom, coastal drives and unforgettable experiences.",
    price: "₹1,29,999",
    image: "/images/znmd-spain.jpg",
    href: "/international/spain",
    badge: "Spain Road Trip",
  },

  {
    name: "Thailand",
    title: "Amazing Thailand",
    duration: "5 Days / 4 Nights",
    mood: "Culture · Islands",
    description:
      "Tropical beaches, lively cities, nightlife and unforgettable island escapes.",
    price: "₹32,999",
    image:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1400&q=85",
    href: "/international/thailand",
    badge: "Most Booked",
  },

  {
    name: "Bali",
    title: "Romantic Bali",
    duration: "6 Days / 5 Nights",
    mood: "Romance · Wellness",
    description:
      "Romantic resorts, peaceful temples, scenic landscapes and rich culture.",
    price: "₹49,999",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=85",
    href: "/international/bali",
    badge: "Honeymoon Favourite",
  },

  {
    name: "Singapore",
    title: "Singapore City Escape",
    duration: "5 Days / 4 Nights",
    mood: "City · Family · Attractions",
    description:
      "Modern attractions, family entertainment and unforgettable city experiences.",
    price: "₹44,999",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1400&q=85",
    href: "/international/singapore",
    badge: "Family Favourite",
  },

  {
    name: "Vietnam",
    title: "Vietnam Discovery",
    duration: "7 Days / 6 Nights",
    mood: "Culture · Food · Nature",
    description:
      "Historic cities, natural beauty, delicious cuisine and cultural journeys.",
    price: "₹46,999",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=85",
    href: "/international/vietnam",
    badge: "Culture & Nature",
  },

  {
    name: "Malaysia",
    title: "Malaysia Explorer",
    duration: "6 Days / 5 Nights",
    mood: "City · Islands",
    description:
      "City attractions, tropical islands and exciting multicultural holidays.",
    price: "₹39,999",
    image:
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1400&q=85",
    href: "/international/malaysia",
    badge: "City & Islands",
  },

  {
    name: "Classic Europe",
    title: "Classic Europe",
    duration: "10 Days / 9 Nights",
    mood: "Paris · Alps · Italy",
    description:
      "Experience Paris, Switzerland and Italy through iconic cities, alpine scenery and timeless European experiences.",
    price: "₹1,79,999",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1600&q=90",
    href: "/international/europe",
    badge: "Europe Favourite",
  },
];

type WishlistItem = {
  destination: string;
  title: string;
  duration: string;
  badge: string;
  price: string;
  image: string;
  href: string;
  mood: string;
};

const WISHLIST_KEY = "destination-travels-wishlist";

type DestinationCard = (typeof fallbackDestinations)[number];

export default function InternationalToursPage() {
  const [destinations, setDestinations] =
    useState<DestinationCard[]>(fallbackDestinations);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [wishlistReady, setWishlistReady] = useState(false);

  const [pageContent, setPageContent] = useState({
    hero_eyebrow: "International Holidays",
    hero_title: "Explore the world,",
    hero_highlight: "your way.",
    hero_description:
      "Handpicked international holidays built around your travel style, budget and dream destination.",
    hero_image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=90",
    secondary_heading: "Popular International Destinations",
    section_heading: "Where will you go next?",
    section_text:
      "Explore our most-loved destinations and choose the experience that matches your mood, budget and travel style.",
    cta_eyebrow: "Not Sure Where To Go?",
    cta_heading: "Let us design your perfect international holiday.",
    cta_text:
      "Share your dates, budget and travel style. We’ll suggest the right destination and create a personalised holiday plan for you.",
    cta_label: "Plan My International Trip",
    hero_primary_cta: "Explore Destinations",
    hero_secondary_cta: "Talk to a Travel Expert",
    hero_domestic_cta: "Explore Domestic",
  });

  const [whatsapp, setWhatsapp] = useState("919418041414");

  useEffect(() => {
    const loadPageContent = async () => {
      const [{ data: pageData, error: pageError }, { data: settingsData }] =
        await Promise.all([
          supabase
            .from("page_content")
            .select("content")
            .eq("page_key", "international")
            .single(),
          supabase
            .from("site_settings")
            .select("whatsapp")
            .eq("id", 1)
            .maybeSingle(),
        ]);

      if (pageError) {
        console.error("International CMS load failed:", pageError);
      }

      if (pageData?.content) {
        setPageContent((current) => ({
          ...current,
          ...(pageData.content as Record<string, string>),
        }));
      }

      if (settingsData?.whatsapp) {
        setWhatsapp(settingsData.whatsapp);
      }
    };

    loadPageContent();
  }, []);

  useEffect(() => {
    const loadPackages = async () => {
      const { data, error } = await supabase
        .from("packages")
        .select("slug,name,tagline,image,description,duration,price,published")
        .eq("category", "international")
        .eq("published", true);

      if (error || !data) {
        console.error("Could not load international package cards:", error);
        return;
      }

      setDestinations((current) =>
        current.map((card) => {
          const slug = card.href.split("/").pop();
          const pkg = data.find((item) => item.slug === slug);

          if (!pkg) return card;

          return {
            ...card,
            name: pkg.name || card.name,
            title: pkg.name || card.title,
            duration: pkg.duration || card.duration,
            description: pkg.description || pkg.tagline || card.description,
            price: pkg.price || card.price,
            image: pkg.image || card.image,
          };
        })
      );
    };

    loadPackages();
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);
        setWishlist(Array.isArray(parsed) ? parsed : []);
      }
    } catch {
      setWishlist([]);
    } finally {
      setWishlistReady(true);
    }
  }, []);

  const toggleWishlist = (destination: DestinationCard) => {
    if (!wishlistReady) return;

    const isSaved = wishlist.some((item) => item.href === destination.href);

    const wishlistItem: WishlistItem = {
      destination: destination.name,
      title: destination.title,
      duration: destination.duration,
      badge: destination.badge,
      price: destination.price,
      image: destination.image,
      href: destination.href,
      mood: destination.mood,
    };

    const nextWishlist = isSaved
      ? wishlist.filter((item) => item.href !== destination.href)
      : [...wishlist, wishlistItem];

    setWishlist(nextWishlist);

    try {
      window.localStorage.setItem(
        WISHLIST_KEY,
        JSON.stringify(nextWishlist)
      );

      window.dispatchEvent(new Event("wishlist-updated"));
    } catch {
      // Keep the interface usable even if localStorage is unavailable.
    }
  };

  return (
    <main className="min-h-screen bg-white">
      {/* HERO */}
      <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-slate-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${pageContent.hero_image}')`,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 lg:px-10">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
              {pageContent.hero_eyebrow}
            </p>

            <h1 className="mt-5 text-5xl font-bold leading-tight md:text-7xl">
              {pageContent.hero_title}
              <span className="block text-amber-400">{pageContent.hero_highlight}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
              {pageContent.hero_description}
            </p>

            {/* HERO BUTTONS */}
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#destinations"
                className="rounded-full bg-amber-400 px-8 py-4 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-amber-300"
              >
                {pageContent.hero_primary_cta}
              </a>

              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/20"
              >
                {pageContent.hero_secondary_cta}
              </a>

              <Link
                href="/domestic"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-amber-300/60 bg-amber-300/10 px-8 py-4 font-semibold text-amber-200 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:bg-amber-300 hover:text-slate-950"
              >
                {pageContent.hero_domestic_cta}

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="destinations" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-500">
              {pageContent.secondary_heading}
            </p>

            <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
              {pageContent.section_heading}
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              {pageContent.section_text}
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {destinations.map((destination) => {
              const isZNMD =
                destination.name === "Zindagi Na Milegi Dobara";
              const isSaved = wishlist.some(
                (item) => item.href === destination.href
              );

              return (
                <article
                  key={destination.name}
                  className={`group overflow-hidden rounded-[2rem] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                    isZNMD
                      ? "border-2 border-amber-400 shadow-[0_18px_55px_rgba(245,158,11,0.16)]"
                      : "border border-slate-200 shadow-sm"
                  }`}
                >
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />

                    <button
                      type="button"
                      onClick={() => toggleWishlist(destination)}
                      aria-label={
                        isSaved
                          ? `Remove ${destination.title} from wishlist`
                          : `Save ${destination.title} to wishlist`
                      }
                      aria-pressed={isSaved}
                      className={`absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border text-lg backdrop-blur-xl transition-all duration-300 hover:scale-110 ${
                        isSaved
                          ? "border-rose-300 bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-[0_8px_25px_rgba(244,63,94,0.35)]"
                          : "border-white/20 bg-slate-950/35 text-white hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
                      }`}
                    >
                      {isSaved ? "♥" : "♡"}
                    </button>

                    <span
                      className={`absolute left-5 top-5 rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] shadow-lg ${
                        isZNMD
                          ? "bg-amber-400 text-slate-950"
                          : "bg-white/90 text-slate-950 backdrop-blur-md"
                      }`}
                    >
                      {destination.badge}
                    </span>

                    {isZNMD && (
                      <span className="absolute right-5 top-20 rounded-full border border-white/20 bg-slate-950/50 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur-xl">
                        Featured
                      </span>
                    )}

                    <div className="absolute bottom-6 left-6 right-6">
                      {isZNMD && (
                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
                          The Spain Road Trip
                        </p>
                      )}

                      <h3 className="text-3xl font-bold leading-tight text-white md:text-4xl">
                        {destination.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-7">
                    <p className="leading-7 text-slate-600">
                      {destination.description}
                    </p>

                    <div className="mt-7 flex items-end justify-between gap-4 border-t border-slate-200 pt-6">
                      <div>
                        <p className="text-sm text-slate-500">
                          Starting from
                        </p>

                        <p className="mt-1 text-3xl font-bold text-slate-900">
                          {destination.price}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          Per person, based on 2 adults
                        </p>
                      </div>

                      <Link
                        href={destination.href}
                        className={`shrink-0 rounded-full px-5 py-3 text-sm font-semibold transition ${
                          isZNMD
                            ? "bg-amber-400 text-slate-950 hover:bg-amber-300"
                            : "bg-slate-950 text-white hover:bg-amber-400 hover:text-slate-950"
                        }`}
                      >
                        View Package
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-12 text-center text-sm leading-7 text-slate-500">
            *Prices are indicative and may vary depending on travel dates,
            hotel category, inclusions, availability and number of travellers.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
            {pageContent.cta_eyebrow}
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            {pageContent.cta_heading}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {pageContent.cta_text}
          </p>

          <a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
              "Hi, I want help planning an international holiday."
            )}`}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-block rounded-full bg-amber-400 px-8 py-4 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-amber-300"
          >
            {pageContent.cta_label}
          </a>
        </div>
      </section>
    </main>
  );
}