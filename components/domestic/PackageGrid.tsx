"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const WISHLIST_KEY = "destination-travels-wishlist";

const fallbackPackages = [
  {
    destination: "Himachal Pradesh",
    title: "Enchanting Himachal",
    duration: "5 Days / 4 Nights",
    price: "₹18,999",
    badge: "Best Seller",
    idealFor: "Families & Couples",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
    highlights: ["Scenic stays", "Local sightseeing", "Private transfers"],
    href: "/domestic/himachal-pradesh",
    mood: "Mountains · Nature · Adventure",
  },
  {
    destination: "Goa",
    title: "The Goan Escape",
    duration: "4 Days / 3 Nights",
    price: "₹15,999",
    badge: "Family Favourite",
    idealFor: "Families & Friends",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",
    highlights: ["Beach resort", "Breakfast included", "Sightseeing tour"],
    href: "/domestic/goa",
    mood: "Beach · Relaxation · Fun",
  },
  {
    destination: "Leh–Ladakh",
    title: "Land of High Passes",
    duration: "6 Days / 5 Nights",
    price: "₹27,999",
    badge: "Adventure Pick",
    idealFor: "Friends & Explorers",
    image:
      "https://images.pexels.com/photos/34998365/pexels-photo-34998365/free-photo-of-scenic-road-through-ladakh-mountains-in-summer.jpeg?auto=compress&cs=tinysrgb&w=1600",
    highlights: ["Mountain stays", "Local experiences", "Scenic transfers"],
    href: "/domestic/ladakh",
    mood: "Adventure · Road Trip · Mountains",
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

type PackageCard = (typeof fallbackPackages)[number];

export default function PackageGrid() {
  const [packages, setPackages] =
    useState<PackageCard[]>(fallbackPackages);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [wishlistReady, setWishlistReady] = useState(false);
  const [sectionContent, setSectionContent] = useState({
    eyebrow: "Curated holidays",
    heading: "Holidays designed around",
    highlight: " how you travel.",
    text:
      "Thoughtfully planned journeys with comfortable stays, memorable experiences and room to make every trip your own.",
    button: "Create a custom holiday",
  });

  useEffect(() => {
    const loadPackages = async () => {
      const { data, error } = await supabase
        .from("packages")
        .select("slug,name,image,duration,price,ideal_for,highlights,published")
        .eq("category", "domestic")
        .eq("published", true);

      if (error || !data) {
        console.error("Could not load domestic package cards:", error);
        return;
      }

      setPackages((current) =>
        current.map((card) => {
          const slug = card.href.split("/").pop();
          const item = data.find((row) => row.slug === slug);

          if (!item) return card;

          const simpleHighlights = Array.isArray(item.highlights)
            ? item.highlights
                .map((highlight) => {
                  if (typeof highlight === "string") return highlight;
                  if (
                    highlight &&
                    typeof highlight === "object" &&
                    "title" in highlight
                  ) {
                    return String(
                      (highlight as { title?: string }).title || ""
                    );
                  }
                  return "";
                })
                .filter(Boolean)
                .slice(0, 3)
            : card.highlights;

          return {
            ...card,
            destination: item.name || card.destination,
            duration: item.duration || card.duration,
            price: item.price || card.price,
            idealFor: item.ideal_for || card.idealFor,
            image: item.image || card.image,
            highlights:
              simpleHighlights.length > 0
                ? simpleHighlights
                : card.highlights,
          };
        })
      );
    };

    loadPackages();
  }, []);

  useEffect(() => {
    const loadSection = async () => {
      const { data, error } = await supabase
        .from("page_content")
        .select("content")
        .eq("page_key", "domestic")
        .single();

      if (error) {
        console.error("Domestic package section CMS load failed:", error);
        return;
      }

      const page = (data?.content ?? {}) as Record<string, any>;

      setSectionContent((current) => ({
        ...current,
        eyebrow: page.package_eyebrow || current.eyebrow,
        heading: page.package_heading || current.heading,
        highlight: page.package_highlight || current.highlight,
        text: page.package_text || current.text,
        button: page.package_button || current.button,
      }));
    };

    loadSection();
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

  const toggleWishlist = (tourPackage: PackageCard) => {
    if (!wishlistReady) return;

    const isSaved = wishlist.some(
      (item) => item.href === tourPackage.href
    );

    const wishlistItem: WishlistItem = {
      destination: tourPackage.destination,
      title: tourPackage.title,
      duration: tourPackage.duration,
      badge: tourPackage.badge,
      price: tourPackage.price,
      image: tourPackage.image,
      href: tourPackage.href,
      mood: tourPackage.mood,
    };

    const nextWishlist = isSaved
      ? wishlist.filter((item) => item.href !== tourPackage.href)
      : [...wishlist, wishlistItem];

    setWishlist(nextWishlist);

    try {
      window.localStorage.setItem(
        WISHLIST_KEY,
        JSON.stringify(nextWishlist)
      );

      window.dispatchEvent(new Event("wishlist-updated"));
    } catch {
      // Keep the UI usable even if localStorage is unavailable.
    }
  };

  return (
    <section
      id="domestic-packages"
      className="relative overflow-hidden bg-white py-24"
    >
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-sky-100/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-amber-500" />

            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-500">
              {sectionContent.eyebrow}
            </p>

            <span className="h-px w-10 bg-amber-500" />
          </div>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
            {sectionContent.heading}
            <span className="text-amber-500">{sectionContent.highlight}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            {sectionContent.text}
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {packages.map((tourPackage) => {
            const isSaved = wishlist.some(
              (item) => item.href === tourPackage.href
            );

            return (
              <article
                key={tourPackage.title}
                className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={tourPackage.image}
                    alt={tourPackage.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                  <div className="absolute left-5 top-5 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-950 shadow-lg">
                    {tourPackage.badge}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(tourPackage)}
                    aria-label={
                      isSaved
                        ? `Remove ${tourPackage.title} from wishlist`
                        : `Save ${tourPackage.title} to wishlist`
                    }
                    aria-pressed={isSaved}
                    className={`absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border text-xl backdrop-blur-md transition-all duration-300 hover:scale-110 ${
                      isSaved
                        ? "border-rose-300 bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-[0_8px_25px_rgba(244,63,94,0.35)]"
                        : "border-white/30 bg-slate-950/25 text-white hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
                    }`}
                  >
                    {isSaved ? "♥" : "♡"}
                  </button>

                  <div className="absolute bottom-5 left-5 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
                      {tourPackage.destination}
                    </p>

                    <h3 className="mt-2 text-2xl font-bold">
                      {tourPackage.title}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700">
                      📅 {tourPackage.duration}
                    </span>

                    <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700">
                      👥 {tourPackage.idealFor}
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3">
                    {tourPackage.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex items-center gap-3 text-sm text-slate-600"
                      >
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 text-xs text-amber-700">
                          ✓
                        </span>

                        {highlight}
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto border-t border-slate-200 pt-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                          Starting from
                        </p>

                        <div className="mt-1 flex items-end gap-2">
                          <p className="text-3xl font-bold tracking-tight text-slate-950">
                            {tourPackage.price}
                          </p>

                          <p className="pb-1 text-xs text-slate-400">
                            per person
                          </p>
                        </div>
                      </div>

                      <a
                        href={tourPackage.href}
                        className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-lg text-slate-900 transition-all duration-300 hover:-translate-y-1 hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                        aria-label={`View ${tourPackage.title}`}
                      >
                        <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                          ↗
                        </span>
                      </a>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <a
                        href={tourPackage.href}
                        className="flex min-h-[54px] items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-center text-sm font-semibold text-slate-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-950 hover:bg-slate-50"
                      >
                        View Package
                      </a>

                      <a
                        href={`${tourPackage.href}?planner=open`}
                        className="group flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-400 hover:text-slate-950 hover:shadow-lg"
                      >
                        Plan This Trip
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="/#trip-planner"
            className="group inline-flex items-center gap-3 rounded-full border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-950 hover:bg-slate-950 hover:text-white hover:shadow-xl"
          >
            {sectionContent.button}

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}