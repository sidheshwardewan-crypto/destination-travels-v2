"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const WISHLIST_KEY = "destination-travels-wishlist";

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

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_KEY);

      if (saved) {
        setWishlist(JSON.parse(saved));
      }
    } catch {
      setWishlist([]);
    } finally {
      setReady(true);
    }
  }, []);

  const removeFromWishlist = (href: string) => {
    const nextWishlist = wishlist.filter((item) => item.href !== href);

    setWishlist(nextWishlist);

    try {
      window.localStorage.setItem(
        WISHLIST_KEY,
        JSON.stringify(nextWishlist)
      );

      window.dispatchEvent(new Event("wishlist-updated"));
    } catch {}
  };

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf0]">
        <p className="text-lg font-semibold text-slate-600">
          Loading your wishlist...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffaf0]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-rose-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-sm font-bold uppercase tracking-[0.35em] text-rose-300">
            Your Wishlist
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
            Trips worth
            <span className="block bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
              dreaming about.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Save the journeys you love and come back whenever you’re ready to
            turn them into real travel plans.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-xl">
            <span className="text-rose-300">♥</span>

            <span className="font-semibold">
              {wishlist.length} saved{" "}
              {wishlist.length === 1 ? "trip" : "trips"}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {wishlist.length === 0 ? (
            <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-3xl text-rose-500">
                ♡
              </div>

              <h2 className="mt-6 text-3xl font-bold text-slate-950">
                Your wishlist is waiting.
              </h2>

              <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-600">
                Explore our featured holidays and tap the heart on any trip you
                want to save for later.
              </p>

              <Link
                href="/"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-slate-950 px-7 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-rose-500"
              >
                Explore holidays
                <span>→</span>
              </Link>
            </div>
          ) : (
            <>
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.3em] text-rose-500">
                    Saved journeys
                  </p>

                  <h2 className="mt-3 text-4xl font-bold text-slate-950 md:text-5xl">
                    Your travel shortlist.
                  </h2>
                </div>

                <Link
                  href="/"
                  className="inline-flex w-fit items-center gap-3 rounded-full border border-slate-300 bg-white px-6 py-3 font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                >
                  Keep exploring
                  <span>→</span>
                </Link>
              </div>

              <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                {wishlist.map((item) => (
                  <article
                    key={item.href}
                    className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_18px_55px_rgba(15,23,42,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_75px_rgba(15,23,42,0.15)]"
                  >
                    <div className="relative h-72 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/15 to-transparent" />

                      <span className="absolute left-5 top-5 rounded-full bg-amber-400 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-950">
                        {item.badge}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFromWishlist(item.href)}
                        aria-label={`Remove ${item.title} from wishlist`}
                        className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-rose-300 bg-gradient-to-br from-rose-500 to-pink-500 text-lg text-white shadow-[0_8px_25px_rgba(244,63,94,0.35)] transition-all duration-300 hover:scale-110"
                      >
                        ♥
                      </button>

                      <div className="absolute bottom-6 left-6 right-6 text-white">
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
                          {item.mood}
                        </p>

                        <h3 className="mt-2 text-3xl font-bold">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm text-white/65">
                          {item.destination}
                        </p>
                      </div>
                    </div>

                    <div className="p-7">
                      <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
                        <span className="text-sm font-semibold text-slate-600">
                          {item.duration}
                        </span>

                        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-700">
                          Customisable
                        </span>
                      </div>

                      <div className="mt-6">
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                          Starting from
                        </p>

                        <p className="mt-1 text-4xl font-bold tracking-tight text-slate-950">
                          {item.price}
                        </p>

                        <p className="mt-2 text-xs text-slate-500">
                          Indicative price based on two adults travelling together.
                        </p>
                      </div>

                      <Link
                        href={item.href}
                        className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-slate-950 px-6 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-rose-500"
                      >
                        View saved trip
                        <span>→</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}