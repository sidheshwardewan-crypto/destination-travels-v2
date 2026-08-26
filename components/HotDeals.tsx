"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import HotDealEnquiryModal from "@/components/HotDealEnquiryModal";

export type HotDeal = {
  id: number;
  destination: string;
  title: string;
  price: string;
  duration: string | null;
  departure_from: string | null;
  hotel: string | null;
  room: string | null;
  validity: string | null;
  image_url: string | null;
  flights_included: boolean;
  breakfast_included: boolean;
  private_transfers: boolean;
  highlights: string[] | null;
  featured: boolean;
  active: boolean;
  sort_order: number;
  spotlight_badge?: string | null;
  promo_label?: string | null;
  hero_line?: string | null;
  cta_text?: string | null;
};

export default function HotDeals() {
  const [deals, setDeals] = useState<HotDeal[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDeal, setSelectedDeal] = useState<HotDeal | null>(null);
  const [whatsapp, setWhatsapp] = useState("919418041414");

  useEffect(() => {
    const loadDeals = async () => {
      const [{ data: dealData, error: dealError }, { data: settingsData }] =
        await Promise.all([
          supabase
            .from("hot_deals")
            .select("*")
            .eq("active", true)
            .eq("featured", true)
            .order("sort_order", { ascending: true })
            .limit(3),
          supabase
            .from("site_settings")
            .select("whatsapp")
            .eq("id", 1)
            .maybeSingle(),
        ]);

      if (dealError) {
        console.error("Unable to load hot deals:", dealError);
      } else {
        setDeals(dealData ?? []);
      }

      if (settingsData?.whatsapp) setWhatsapp(settingsData.whatsapp);
      setLoading(false);
    };

    loadDeals();
  }, []);

  const visibleDeals = useMemo(() => deals.slice(0, 3), [deals]);

  if (!loading && visibleDeals.length === 0) return null;

  const openEnquiry = (deal: HotDeal) => {
    setSelectedDeal(deal);

    if (typeof window !== "undefined" && "gtag" in window) {
      (window as any).gtag("event", "hot_deal_enquiry_start", {
        deal_id: deal.id,
        destination: deal.destination,
        deal_title: deal.title,
        price: deal.price,
      });
    }
  };

  return (
    <>
      <section
        id="hot-deals"
        className="relative scroll-mt-24 overflow-hidden bg-[#fffaf0] py-16 sm:py-20"
      >
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-amber-100/80 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-amber-500" />
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-700">
                  Hot right now
                </p>
              </div>

              <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-[#071329] sm:text-5xl">
                Limited-time escapes.
                <span className="block text-amber-500">
                  Too good to stay quiet.
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                Live offers handpicked by our travel team — premium stays,
                flights and experiences at exceptional value.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-amber-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
              </span>
              Live offers
            </div>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-3">
            {loading
              ? [1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="min-h-[540px] animate-pulse rounded-[2rem] bg-white"
                  />
                ))
              : visibleDeals.map((deal) => {
                  const featureLines = [
                    deal.flights_included ? "Flights included" : null,
                    deal.breakfast_included ? "Breakfast included" : null,
                    deal.private_transfers ? "Private transfers" : null,
                  ].filter(Boolean) as string[];

                  const customHighlights = Array.isArray(deal.highlights)
                    ? deal.highlights.slice(0, 4)
                    : [];

                  const allHighlights = [
                    ...featureLines,
                    ...customHighlights,
                  ].slice(0, 6);

                  return (
                    <article
                      key={deal.id}
                      className="group relative overflow-hidden rounded-[2rem] border border-[#eadfc9] bg-white shadow-[0_24px_70px_rgba(15,23,42,0.10)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_32px_90px_rgba(15,23,42,0.16)]"
                    >
                      <div className="relative h-72 overflow-hidden bg-[#071329]">
                        {deal.image_url ? (
                          <img
                            src={deal.image_url}
                            alt={deal.destination}
                            className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-sm font-semibold text-white/50">
                            Add an image from Admin
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-[#071329]/90 via-[#071329]/10 to-transparent" />

                        <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                          <span className="rounded-full border border-white/20 bg-[#071329]/55 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-xl">
                            🔥 {deal.spotlight_badge || "Hot right now"}
                          </span>
                          {deal.promo_label && (
                            <span className="rounded-full bg-amber-300 px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-[#071329]">
                              {deal.promo_label}
                            </span>
                          )}
                        </div>

                        <div className="absolute bottom-5 left-5 right-5 text-white">
                          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">
                            {deal.destination}
                          </p>
                          <h3 className="mt-2 text-3xl font-bold">{deal.title}</h3>
                        </div>
                      </div>

                      <div className="p-6 sm:p-7">
                        <div className="flex items-end justify-between gap-4">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                              Starting from
                            </p>
                            <p className="mt-1 text-3xl font-black text-[#071329]">
                              {deal.price}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              Per person · subject to availability
                            </p>
                          </div>

                          {deal.duration && (
                            <div className="rounded-2xl bg-amber-50 px-4 py-3 text-right">
                              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700">
                                Duration
                              </p>
                              <p className="mt-1 text-sm font-bold text-[#071329]">
                                {deal.duration}
                              </p>
                            </div>
                          )}
                        </div>

                        {deal.hero_line && (
                          <p className="mt-5 rounded-2xl border border-amber-100 bg-amber-50/70 px-4 py-3 text-sm font-bold leading-6 text-[#071329]">
                            {deal.hero_line}
                          </p>
                        )}

                        <div className="mt-5 grid gap-2">
                          {deal.departure_from && (
                            <p className="text-sm font-semibold text-slate-700">
                              ✈️ Ex {deal.departure_from}
                            </p>
                          )}
                          {deal.hotel && (
                            <p className="text-sm font-semibold text-slate-700">
                              🏨 {deal.hotel}
                              {deal.room ? ` · ${deal.room}` : ""}
                            </p>
                          )}
                          {deal.validity && (
                            <p className="text-sm font-semibold text-slate-700">
                              🗓️ {deal.validity}
                            </p>
                          )}
                        </div>

                        {allHighlights.length > 0 && (
                          <div className="mt-6 grid gap-3 border-t border-slate-100 pt-5">
                            {allHighlights.map((highlight, index) => (
                              <div
                                key={`${deal.id}-${index}`}
                                className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                              >
                                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-700">
                                  ✓
                                </span>
                                <span>{highlight}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => openEnquiry(deal)}
                          className="group/button mt-7 flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-[#071329] px-6 py-4 text-sm font-bold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-400 hover:text-[#071329]"
                        >
                          Enquire Now
                          <span className="transition-transform duration-300 group-hover/button:translate-x-1">
                            →
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
          </div>

          {!loading && visibleDeals.length > 0 && (
            <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-slate-400">
              Prices are starting rates and can vary by travel date, group size,
              airfare and live availability. Final quote is shared after enquiry.
            </p>
          )}
        </div>
      </section>

      <HotDealEnquiryModal
        deal={selectedDeal}
        whatsapp={whatsapp}
        onClose={() => setSelectedDeal(null)}
      />
    </>
  );
}