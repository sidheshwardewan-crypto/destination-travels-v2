"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { usePageTransition } from "@/components/TransitionProvider";

const fallbackGallery = [
  {
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=90",
    destination: "Andaman",
    caption: "Where the ocean feels endless",
    size: "md:col-span-2 md:row-span-2",
    href: "/domestic/andaman",
  },
  {
    image:
      "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=90",
    destination: "Europe",
    caption: "Journeys made together",
    size: "",
    href: "/international",
  },
  {
    image:
      "https://images.pexels.com/photos/29494222/pexels-photo-29494222/free-photo-of-scenic-ladakh-mountain-road-with-snow-capped-peaks.jpeg?auto=compress&cs=tinysrgb&w=1400",
    destination: "Ladakh",
    caption: "Roads that lead beyond",
    size: "",
    href: "/domestic/ladakh",
  },
  {
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=90",
    destination: "Goa",
    caption: "Sunsets worth remembering",
    size: "",
    href: "/domestic/goa",
  },
  {
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=90",
    destination: "Himachal Pradesh",
    caption: "Into the mountains",
    size: "",
    href: "/domestic/himachal-pradesh",
  },
  {
    image:
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1600&q=90",
    destination: "International Escapes",
    caption: "Stories from around the world",
    size: "md:col-span-2",
    href: "/international",
  },
  {
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=90",
    destination: "Bali",
    caption: "Slow mornings and island dreams",
    size: "",
    href: "/international/bali",
  },
  {
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=90",
    destination: "Dubai",
    caption: "Luxury in every direction",
    size: "",
    href: "/international/dubai",
  },
];

const galleryContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const galleryItem = {
  hidden: {
    opacity: 0,
    y: 40,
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

export default function Gallery() {
  const { navigate, transitioning } = usePageTransition();
  const [gallery, setGallery] = useState(fallbackGallery);
  const [galleryHeading, setGalleryHeading] = useState("Travel inspiration");

  useEffect(() => {
    const loadGallery = async () => {
      const [{ data: items }, { data: section }] = await Promise.all([
        supabase
          .from("gallery_items")
          .select("id,image,destination,caption,size,href,published,sort_order")
          .eq("published", true)
          .order("sort_order", { ascending: true }),
        supabase
          .from("homepage_sections")
          .select("content")
          .eq("section_key", "gallery")
          .maybeSingle(),
      ]);

      if (items && items.length > 0) {
        setGallery(
          items.map((item) => ({
            image: item.image,
            destination: item.destination,
            caption: item.caption,
            size: item.size || "",
            href: item.href || "/",
          }))
        );
      }

      const heading = (section?.content as { heading?: string } | null)?.heading;
      if (heading) setGalleryHeading(heading);
    };

    loadGallery();
  }, []);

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
      id="gallery"
      className="relative isolate overflow-hidden bg-white py-24 sm:py-28"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute -left-48 top-24 h-[34rem] w-[34rem] rounded-full bg-amber-100/70 blur-[140px]" />

      <div className="pointer-events-none absolute -right-48 bottom-20 h-[34rem] w-[34rem] rounded-full bg-sky-100/70 blur-[145px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-amber-500" />

              <p className="text-xs font-bold uppercase tracking-[0.35em] text-amber-600 sm:text-sm">
                Travel moments
              </p>
            </div>

            <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-6xl">
              {galleryHeading}
              <span className="block text-amber-500">
                a story worth living.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Beautiful landscapes, unforgettable escapes and travel moments
              that stay with you forever.
            </p>
          </div>

          <a
            href="/gallery"
            onClick={(event) => handleNavigation(event, "/gallery")}
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-900 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-slate-950 hover:bg-slate-950 hover:text-white hover:shadow-xl"
          >
            View full gallery

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>

        {/* Gallery */}
        <motion.div
          variants={galleryContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="mt-14 grid auto-rows-[250px] grid-cols-1 gap-5 sm:grid-cols-2 md:auto-rows-[270px] md:grid-cols-4"
        >
          {gallery.map((item) => (
            <motion.a
              key={`${item.destination}-${item.caption}`}
              href={item.href}
              onClick={(event) => handleNavigation(event, item.href)}
              variants={galleryItem}
              whileHover={{ y: -7 }}
              className={`group relative isolate overflow-hidden rounded-[2rem] bg-slate-900 shadow-[0_18px_50px_rgba(15,23,42,0.12)] ${item.size}`}
            >
              <img
                src={item.image}
                alt={`${item.destination} travel experience`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-slate-950/5 transition-colors duration-700 group-hover:bg-slate-950/20" />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/15 to-transparent" />

              {/* Badge */}
              <div className="absolute left-5 top-5">
                <span className="rounded-full border border-white/20 bg-slate-950/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-white backdrop-blur-xl">
                  Travel memory
                </span>
              </div>

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-amber-300 sm:text-xs">
                  {item.destination}
                </p>

                <div className="mt-2 flex items-end justify-between gap-4">
                  <div>
                    <h3
                      className={`font-bold leading-tight tracking-[-0.025em] ${
                        item.size.includes("row-span-2")
                          ? "text-3xl sm:text-4xl"
                          : "text-xl sm:text-2xl"
                      }`}
                    >
                      {item.caption}
                    </h3>

                    <p className="mt-2 max-h-0 overflow-hidden text-sm leading-6 text-white/70 opacity-0 transition-all duration-700 group-hover:max-h-16 group-hover:opacity-100">
                      A beautiful moment from a journey designed to be
                      remembered.
                    </p>
                  </div>

                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-lg opacity-0 backdrop-blur-xl transition-all duration-500 group-hover:rotate-45 group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-slate-950 group-hover:opacity-100">
                    ↗
                  </span>
                </div>
              </div>

              <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-white/10 transition-colors duration-700 group-hover:border-amber-300/50" />
            </motion.a>
          ))}
        </motion.div>

        {/* Instagram section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mt-8 overflow-hidden rounded-[2rem] bg-[#211a16]"
        >
          <div className="grid min-h-[330px] lg:grid-cols-[1fr_1.15fr]">
            <div className="relative z-10 flex items-center px-7 py-12 text-white sm:px-10 lg:px-14">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
                  Follow the journey
                </p>

                <h3 className="mt-4 max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  More inspiration, beautiful places and travel stories.
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
                  Follow Destination Travels and discover new ideas for your
                  next escape.
                </p>

                <a
                  href="https://www.instagram.com/destinationtravels01/?hl=en"
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-7 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 px-7 py-4 text-sm font-bold text-[#211a16] shadow-[0_14px_35px_rgba(217,119,6,0.25)] transition-all duration-500 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_20px_50px_rgba(217,119,6,0.4)]"
                >
                  Follow on Instagram

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            </div>

            {/* Image collage */}
            <div className="grid grid-cols-3 gap-2 p-3 lg:p-4">
              <div className="overflow-hidden rounded-[1.4rem]">
                <img
                  src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=90"
                  alt="Mountain travel inspiration"
                  loading="lazy"
                  className="h-full min-h-64 w-full object-cover transition-transform duration-[1400ms] hover:scale-110"
                />
              </div>

              <div className="grid gap-2">
                <div className="overflow-hidden rounded-[1.4rem]">
                  <img
                    src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=700&q=90"
                    alt="Desert travel inspiration"
                    loading="lazy"
                    className="h-32 w-full object-cover transition-transform duration-[1400ms] hover:scale-110 sm:h-40"
                  />
                </div>

                <div className="overflow-hidden rounded-[1.4rem]">
                  <img
                    src="https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=700&q=90"
                    alt="Tropical resort inspiration"
                    loading="lazy"
                    className="h-32 w-full object-cover transition-transform duration-[1400ms] hover:scale-110 sm:h-40"
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded-[1.4rem]">
                <img
                  src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=700&q=90"
                  alt="Scenic outdoor travel"
                  loading="lazy"
                  className="h-full min-h-64 w-full object-cover transition-transform duration-[1400ms] hover:scale-110"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}