"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const WISHLIST_KEY = "destination-travels-wishlist";

const fallbackDestinations = [
  {
    name: "Himachal Pradesh",
    tagline: "Mountains, valleys and peaceful escapes",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
    size: "md:col-span-2 md:row-span-2",
    href: "/domestic/himachal-pradesh",
    price: "₹18,999",
    duration: "5 Days / 4 Nights",
    badge: "Mountain Escape",
    mood: "Mountains · Nature · Adventure",
  },
  {
    name: "Kerala",
    tagline: "Backwaters, greenery and coastal calm",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=85",
    size: "",
    href: "/domestic/kerala",
    price: "₹24,999",
    duration: "6 Days / 5 Nights",
    badge: "South India",
    mood: "Backwaters · Nature · Wellness",
  },
  {
    name: "Rajasthan",
    tagline: "Royal palaces, deserts and timeless stories",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=85",
    size: "",
    href: "/domestic/rajasthan",
    price: "₹29,999",
    duration: "7 Days / 6 Nights",
    badge: "Heritage Escape",
    mood: "Palaces · Desert · Culture",
  },
  {
    name: "Goa",
    tagline: "Golden beaches and slow tropical days",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85",
    size: "",
    href: "/domestic/goa",
    price: "₹15,999",
    duration: "4 Days / 3 Nights",
    badge: "Beach Favourite",
    mood: "Beach · Relaxation · Fun",
  },
  {
    name: "Andaman",
    tagline: "Crystal-clear waters and tropical island escapes",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85",
    size: "",
    href: "/domestic/andaman",
    price: "₹27,999",
    duration: "6 Days / 5 Nights",
    badge: "Island Escape",
    mood: "Islands · Beaches · Adventure",
  },
  {
    name: "Ladakh",
    tagline: "High-altitude adventures and dramatic landscapes",
    image:
      "https://images.pexels.com/photos/34998365/pexels-photo-34998365/free-photo-of-scenic-road-through-ladakh-mountains-in-summer.jpeg?auto=compress&cs=tinysrgb&w=1600",
    size: "md:col-span-2",
    href: "/domestic/ladakh",
    price: "₹27,999",
    duration: "6 Days / 5 Nights",
    badge: "Adventure",
    mood: "Road Trip · Mountains · Adventure",
  },
];

type DestinationCard = (typeof fallbackDestinations)[number];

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

export default function DestinationGrid() {
  const [destinations, setDestinations] =
    useState<DestinationCard[]>(fallbackDestinations);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [sectionContent, setSectionContent] = useState({
    eyebrow: "Explore India",
    heading: "Beautiful places.",
    highlight: "Unforgettable experiences.",
    text:
      "Discover handpicked destinations across India, each offering its own culture, scenery and way of travelling.",
    button: "View holiday packages",
  });

  useEffect(() => {
    const loadPackages = async () => {
      const { data, error } = await supabase
        .from("packages")
        .select("slug,name,tagline,image,duration,price,published")
        .eq("category", "domestic")
        .eq("published", true);

      if (error || !data) {
        console.error("Could not load domestic destination cards:", error);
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
            tagline: pkg.tagline || card.tagline,
            image: pkg.image || card.image,
            duration: pkg.duration || card.duration,
            price: pkg.price || card.price,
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
        console.error("Domestic destination section CMS load failed:", error);
        return;
      }

      const page = (data?.content ?? {}) as Record<string, any>;

      setSectionContent((current) => ({
        ...current,
        eyebrow: page.secondary_heading || current.eyebrow,
        heading: page.section_heading || current.heading,
        highlight: page.section_highlight || current.highlight,
        text: page.section_text || current.text,
        button: page.destination_button || current.button,
      }));
    };

    loadSection();
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setWishlist(parsed);
        }
      }
    } catch {
      setWishlist([]);
    }
  }, []);

  const toggleWishlist = (
    event: React.MouseEvent<HTMLButtonElement>,
    destination: DestinationCard
  ) => {
    event.preventDefault();
    event.stopPropagation();

    const isSaved = wishlist.some(
      (item) => item.href === destination.href
    );

    const wishlistItem: WishlistItem = {
      destination: destination.name,
      title: destination.name,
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
    } catch {}
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky-100/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-amber-500" />

              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-500">
                {sectionContent.eyebrow}
              </p>
            </div>

            <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
              {sectionContent.heading}
              <span className="block text-amber-500">
                {sectionContent.highlight}
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              {sectionContent.text}
            </p>
          </div>

          <a
            href="#domestic-packages"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-950 hover:bg-slate-950 hover:text-white"
          >
            {sectionContent.button}

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        <div className="mt-14 grid auto-rows-[280px] grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
          {destinations.map((destination) => {
            const isSaved = wishlist.some(
              (item) => item.href === destination.href
            );

            return (
              <Link
                key={destination.href}
                href={destination.href}
                className={`group relative isolate overflow-hidden rounded-[2rem] bg-slate-900 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${destination.size}`}
              >
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-slate-950/10 transition duration-500 group-hover:bg-slate-950/25" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                <button
                  type="button"
                  onClick={(event) =>
                    toggleWishlist(event, destination)
                  }
                  aria-label={
                    isSaved
                      ? `Remove ${destination.name} from wishlist`
                      : `Save ${destination.name} to wishlist`
                  }
                  className={`absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border text-lg backdrop-blur-xl transition-all duration-300 hover:scale-110 ${
                    isSaved
                      ? "border-rose-300 bg-gradient-to-br from-rose-500 to-pink-500 text-white"
                      : "border-white/20 bg-slate-950/30 text-white hover:bg-rose-50 hover:text-rose-500"
                  }`}
                >
                  {isSaved ? "♥" : "♡"}
                </button>

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
                    Discover
                  </p>

                  <div className="mt-2 flex items-end justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold">
                        {destination.name}
                      </h3>

                      <p className="mt-2 max-w-sm text-sm leading-6 text-white/70">
                        {destination.tagline}
                      </p>
                    </div>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-lg backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-amber-400 group-hover:text-slate-950">
                      ↗
                    </span>
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-white/10 transition duration-500 group-hover:border-amber-300/40" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}