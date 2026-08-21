"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { usePageTransition } from "@/components/TransitionProvider";
import { supabase } from "@/lib/supabase";

const fallbackPackages = [
  {
    destination: "Himachal Pradesh",
    title: "Enchanting Himachal",
    duration: "5 Days / 4 Nights",
    badge: "Best Seller",
    price: "₹18,999",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1600&q=90",
    href: "/domestic/himachal-pradesh",
    mood: "Mountains · Nature",
  },
  {
    destination: "Goa",
    title: "Goa Beach Escape",
    duration: "4 Days / 3 Nights",
    badge: "Family Favourite",
    price: "₹15,999",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=90",
    href: "/domestic/goa",
    mood: "Beach · Relaxation",
  },
  {
    destination: "Dubai",
    title: "Luxury Dubai",
    duration: "6 Days / 5 Nights",
    badge: "Luxury Escape",
    price: "₹54,999",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=90",
    href: "/international/dubai",
    mood: "Luxury · Experiences",
  },
  {
    destination: "Thailand",
    title: "Amazing Thailand",
    duration: "5 Days / 4 Nights",
    badge: "Most Booked",
    price: "₹32,999",
    image:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1600&q=90",
    href: "/international/thailand",
    mood: "Culture · Islands",
  },
  {
    destination: "Bali",
    title: "Romantic Bali",
    duration: "6 Days / 5 Nights",
    badge: "Honeymoon Special",
    price: "₹49,999",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=90",
    href: "/international/bali",
    mood: "Romance · Wellness",
  },
  {
    destination: "Leh · Ladakh",
    title: "Adventure Ladakh",
    duration: "6 Days / 5 Nights",
    badge: "Adventure",
    price: "₹27,999",
    image:
      "https://images.pexels.com/photos/34998365/pexels-photo-34998365/free-photo-of-scenic-road-through-ladakh-mountains-in-summer.jpeg?auto=compress&cs=tinysrgb&w=1600",
    href: "/domestic/ladakh",
    mood: "Adventure · Road Trip",
  },
];

const inclusions = [
  { icon: "🏨", label: "Hotels" },
  { icon: "🍽️", label: "Breakfast" },
  { icon: "🚗", label: "Transfers" },
  { icon: "📍", label: "Sightseeing" },
];

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 48,
    scale: 0.97,
    filter: "blur(5px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};


type PackageCard = (typeof fallbackPackages)[number];
type WishlistItem = PackageCard;

const WISHLIST_KEY = "destination-travels-wishlist";

export default function FeaturedPackages() {
  const { navigate, transitioning } = usePageTransition();
  const [packages, setPackages] =
    useState<PackageCard[]>(fallbackPackages);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [wishlistReady, setWishlistReady] = useState(false);

  useEffect(() => {
    const loadPackages = async () => {
      const { data, error } = await supabase
        .from("packages")
        .select("slug,category,name,image,duration,price,published")
        .eq("published", true);

      if (error || !data) {
        console.error("Could not load featured packages:", error);
        return;
      }

      setPackages((current) =>
        current.map((card) => {
          const slug = card.href.split("/").pop();
          const category = card.href.startsWith("/domestic/")
            ? "domestic"
            : "international";

          const pkg = data.find(
            (item) =>
              item.slug === slug &&
              item.category === category
          );

          if (!pkg) return card;

          return {
            ...card,
            destination: pkg.name || card.destination,
            duration: pkg.duration || card.duration,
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
        const parsed: WishlistItem[] = JSON.parse(saved);
        setWishlist(parsed.map((item) => item.href));
      }
    } catch {
      setWishlist([]);
    } finally {
      setWishlistReady(true);
    }
  }, []);

  const toggleWishlist = (pkg: WishlistItem) => {
    if (!wishlistReady) return;

    const isSaved = wishlist.includes(pkg.href);
    const nextWishlist = isSaved
      ? wishlist.filter((href) => href !== pkg.href)
      : [...wishlist, pkg.href];

    setWishlist(nextWishlist);

    try {
      const savedPackages = packages.filter((item) =>
        nextWishlist.includes(item.href)
      );

      window.localStorage.setItem(
        WISHLIST_KEY,
        JSON.stringify(savedPackages)
      );

      window.dispatchEvent(new Event("wishlist-updated"));
    } catch {
      // Keep the UI responsive even if localStorage is unavailable.
    }
  };


  const handleNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();

    if (!transitioning) {
      navigate(href);
    }
  };

  return (
    <section
      id="international"
      className="relative isolate overflow-hidden bg-[#fffaf0] py-24 sm:py-28"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -left-48 top-20 h-[32rem] w-[32rem] rounded-full bg-amber-200/40 blur-[135px]" />

      <div className="pointer-events-none absolute -right-52 bottom-10 h-[34rem] w-[34rem] rounded-full bg-sky-200/35 blur-[145px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-100/40 blur-[135px]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.4) 1px, transparent 1px)",
          backgroundSize: "82px 82px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-amber-500" />

              <p className="text-xs font-bold uppercase tracking-[0.35em] text-amber-600 sm:text-sm">
                Featured packages
              </p>
            </div>

            <h2 className="mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-6xl">
              Holidays made for
              <span className="block text-amber-500">
                unforgettable stories.
              </span>
            </h2>
          </div>

          <div className="flex max-w-xl flex-col gap-4">
            <p className="text-base leading-8 text-slate-600 sm:text-lg">
              Handpicked journeys combining beautiful stays, memorable
              experiences and the flexibility to make every holiday your own.
            </p>

            <a
              href="/wishlist"
              onClick={(event) => handleNavigation(event, "/wishlist")}
              className="group inline-flex w-fit items-center gap-3 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:bg-amber-400"
            >
              <span>Wishlist</span>

              <span className="rounded-full bg-slate-950 px-2.5 py-1 text-xs text-white">
                {wishlist.length}
              </span>

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </motion.div>

        {/* Package cards */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.08,
          }}
          className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3"
        >
          {packages.map((pkg) => {
            const isSaved = wishlist.includes(pkg.href);

            return (
            <motion.article
              key={pkg.title}
              variants={cardVariants}
              whileHover={{
                y: -10,
              }}
              className="group relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_18px_55px_rgba(15,23,42,0.09)] transition-colors duration-500 hover:border-amber-300/70 hover:shadow-[0_30px_80px_rgba(15,23,42,0.17)]"
            >
              {/* Image */}
              <div className="relative h-[310px] overflow-hidden">
                <img
                  src={pkg.image}
                  alt={`${pkg.title} travel package`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-slate-950/5 transition-colors duration-700 group-hover:bg-slate-950/15" />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/15 to-transparent" />

                <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-amber-300/0 blur-3xl transition-colors duration-700 group-hover:bg-amber-300/20" />

                {/* Badge */}
                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-amber-400 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-950 shadow-lg">
                  {pkg.badge}
                </span>

                {/* Heart */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(pkg)}
                  aria-label={
                    isSaved
                      ? `Remove ${pkg.title} from wishlist`
                      : `Save ${pkg.title} to wishlist`
                  }
                  aria-pressed={isSaved}
                  title={isSaved ? "Saved to wishlist" : "Add to wishlist"}
                  className={`absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border text-lg backdrop-blur-xl transition-all duration-300 hover:scale-110 ${
                   isSaved
  ? "border-rose-300 bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-[0_8px_25px_rgba(244,63,94,0.35)]"
  : "border-white/20 bg-slate-950/30 text-white hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
                  }`}
                >
                  <span
                    className={`transition-transform duration-300 ${
                      isSaved ? "scale-110" : "scale-100"
                    }`}
                  >
                    {isSaved ? "♥" : "♡"}
                  </span>
                </button>

                {/* Image content */}
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-300">
                    {pkg.mood}
                  </p>

                  <h3 className="mt-2 text-3xl font-bold tracking-[-0.03em]">
                    {pkg.title}
                  </h3>

                  <p className="mt-2 text-sm text-white/65">
                    {pkg.destination}
                  </p>
                </div>
              </div>

              {/* Card body */}
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-5">
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-600">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-lg">
                      ◷
                    </span>

                    <span>{pkg.duration}</span>
                  </div>

                  <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-700">
                    Customisable
                  </span>
                </div>

                {/* Inclusions */}
                <div className="mt-5 grid grid-cols-4 gap-2">
                  {inclusions.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col items-center justify-center rounded-2xl bg-slate-50 px-2 py-3 text-center transition-colors duration-500 group-hover:bg-amber-50"
                    >
                      <span className="text-lg">{item.icon}</span>

                      <span className="mt-1 text-[10px] font-semibold text-slate-600 sm:text-xs">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="mt-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                      Starting from
                    </p>

                    <div className="mt-1 flex items-end gap-2">
                      <p className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                        {pkg.price}
                      </p>

                      <span className="pb-1 text-xs text-slate-500">
                        per person
                      </span>
                    </div>
                  </div>

                  <a
  href={pkg.href}
  onClick={(event) => handleNavigation(event, pkg.href)}
  aria-label={`View ${pkg.title}`}
  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-lg text-slate-900 transition-all duration-500 hover:rotate-45 hover:border-amber-400 hover:bg-amber-400"
>
  ↗
</a>
                </div>

                <p className="mt-3 text-xs leading-5 text-slate-400">
                  Indicative price based on two adults travelling together.
                </p>

                {/* CTA */}
                <a
                  href={pkg.href}
                  onClick={(event) => handleNavigation(event, pkg.href)}
                  className="group/button relative mt-6 flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-slate-950 px-6 py-4 text-sm font-bold text-white shadow-lg transition-all duration-500 hover:-translate-y-0.5 hover:bg-amber-400 hover:text-slate-950 hover:shadow-[0_15px_35px_rgba(251,191,36,0.28)]"
                >
                  <span className="absolute inset-y-0 -left-20 w-16 skew-x-[-22deg] bg-white/35 blur-md transition-all duration-700 group-hover/button:left-[120%]" />

                  <span className="relative z-10">View package</span>

                  <span className="relative z-10 transition-transform duration-300 group-hover/button:translate-x-1">
                    →
                  </span>
                </a>
              </div>

              <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-transparent transition-colors duration-700 group-hover:border-amber-300/40" />
            </motion.article>
            );
          })}
        </motion.div>

        {/* Cinematic visual banner */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mt-8 overflow-hidden rounded-[2rem] bg-slate-950"
        >
          <img
            src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=2200&q=90"
            alt="Beautiful scenic journey"
            loading="lazy"
            className="h-[340px] w-full object-cover transition-transform duration-[1800ms] hover:scale-105 sm:h-[410px]"
          />

          <div className="absolute inset-0 bg-slate-950/25" />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/55 to-transparent" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-2xl px-7 py-10 text-white sm:px-12 lg:px-16">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
                Your journey, your way
              </p>

              <h3 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Can’t find exactly what you’re imagining?
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Tell us your dates, budget and travel style. We’ll create a
                personalised holiday designed especially for you.
              </p>

              <a
                href="/#trip-planner"
                className="group mt-7 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-amber-300 hover:bg-amber-400 hover:text-slate-950"
              >
                Design my holiday

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom note */}
        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.4,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mt-7 flex flex-col items-center justify-between gap-5 rounded-[1.7rem] border border-amber-300/30 bg-slate-950 px-6 py-6 text-center shadow-xl md:flex-row md:text-left"
        >
          <p className="max-w-3xl text-xs font-medium leading-6 text-slate-300 sm:text-sm">
            *Prices shown are indicative. Your final holiday price will depend on travel dates, hotel preference, inclusions and number of travellers.
          </p>

          <a
            href="/domestic"
            onClick={(event) => handleNavigation(event, "/domestic")}
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-amber-400 px-7 py-4 text-sm font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300"
          >
            View all packages

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}