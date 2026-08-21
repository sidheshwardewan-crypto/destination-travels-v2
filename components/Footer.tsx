


"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const iconClassName = "h-5 w-5";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 3.75 10.4 8a1.5 1.5 0 0 1-.35 1.7l-1.3 1.3a15.5 15.5 0 0 0 4.25 4.25l1.3-1.3a1.5 1.5 0 0 1 1.7-.35l4.25 1.9a1.5 1.5 0 0 1 .85 1.45V19a2 2 0 0 1-2 2C10.16 21 3 13.84 3 5a2 2 0 0 1 2-2h2.05a1.5 1.5 0 0 1 1.45.75Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 7 7.5 6 7.5-6" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName} aria-hidden="true">
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3.5 20l1.15-4.15A8.5 8.5 0 1 1 20.5 11.5Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 8.25c.2 2.8 3 5.6 5.8 5.8l1.15-1.4a.9.9 0 0 1 1.15-.2l1.2.7" />
    </svg>
  );
}

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Domestic Tours", href: "/domestic" },
      { label: "International Tours", href: "/international" },
      { label: "Honeymoon Packages", href: "/travel-styles/honeymoon" },
      { label: "Group Tours", href: "/travel-styles/group-tours" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Flight Bookings", href: "/contact" },
      { label: "Hotel Bookings", href: "/contact" },
      { label: "Visa Assistance", href: "/contact" },
      { label: "Taxi Services", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Plan My Holiday", href: "/#trip-planner" },
      { label: "Google Reviews", href: "/#testimonials" },
    ],
  },
];



export default function Footer() {
  const [settings, setSettings] = useState({
    phone: "+91 94180 41414",
    whatsapp: "919418041414",
    email: "destinationtravels@hotmail.com",
    office_address:
      "VPO Bagli, Tehsil Dharamshala, District Kangra, Himachal Pradesh",
    instagram: "https://www.instagram.com/destinationtravels01/?hl=en",
    facebook: "",
    youtube: "",
    footer_text:
      "Creating meaningful domestic and international travel experiences for families, couples, students and groups since 1996.",
  });

  useEffect(() => {
    const loadSettings = async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .eq("id", 1)
        .maybeSingle();

      if (error) {
        console.error("Footer settings load failed:", error);
        return;
      }

      if (data) {
        setSettings((current) => ({
          ...current,
          ...data,
          phone: data.phone || current.phone,
          whatsapp: data.whatsapp || current.whatsapp,
          email: data.email || current.email,
          office_address: data.office_address || current.office_address,
          instagram: data.instagram || current.instagram,
          footer_text: data.footer_text || current.footer_text,
        }));
      }
    };

    loadSettings();
  }, []);

  const cleanPhone = settings.phone.replace(/[^\d+]/g, "");

  const contactButtons = [
    {
      name: "WhatsApp",
      icon: <WhatsAppIcon />,
      href: `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
        "Hi, I would like help planning my holiday."
      )}`,
    },
    {
      name: "Email",
      icon: <MailIcon />,
      href: `mailto:${settings.email}`,
    },
    {
      name: "Instagram",
      icon: <InstagramIcon />,
      href: settings.instagram,
    },
    {
      name: "Google Maps",
      icon: <MapPinIcon />,
      href: "https://www.google.com/maps/place/Destination+Travels/@32.1545516,76.2965904,17z/data=!3m1!4b1!4m6!3m5!1s0x391b51faaec3128f:0xf9d5d6edbc0bd302!8m2!3d32.1545516!4d76.2965904!16s%2Fg%2F11rk4dky39",
    },
  ];

  return (
    <>
      {/* Final call-to-action */}
      <section
        id="contact"
        className="relative overflow-hidden bg-amber-400 py-20 text-slate-950"
      >
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-white/25 blur-3xl" />

        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="overflow-hidden rounded-[2.5rem] border border-slate-950/10 bg-white/15 px-7 py-14 text-center shadow-[0_24px_70px_rgba(15,23,42,0.15)] backdrop-blur-md md:px-12">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-slate-950/60" />

              <p className="text-sm font-semibold uppercase tracking-[0.35em]">
                Start planning today
              </p>

              <span className="h-px w-10 bg-slate-950/60" />
            </div>

            <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Let's turn your travel dreams into unforgettable memories.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-800">
              Tell us where you want to go, and we will create a holiday around
              your budget, interests and travel style.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
                  "Hi, I would like help planning my holiday."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-slate-950 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-slate-900 hover:shadow-2xl"
              >
                Plan my holiday

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-slate-950/70 bg-white/10 px-8 py-4 font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Contact us

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main footer */}
      <footer className="relative overflow-hidden bg-slate-950 py-16 text-white">
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[1.15fr_2fr]">
            {/* Brand and contact details */}
            <div>
              <a href="/" className="group inline-flex items-center">
                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white px-3 py-2 shadow-[0_12px_35px_rgba(0,0,0,0.25)] transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-[1.02] group-hover:border-amber-300/50 group-hover:shadow-[0_16px_42px_rgba(251,191,36,0.16)]">
                  <img
                    src="/images/destination-travels-logo.png"
                    alt="Destination Travels"
                    className="h-16 w-auto object-contain sm:h-20"
                  />
                </div>
              </a>

              <p className="mt-7 max-w-md leading-7 text-slate-400">
                {settings.footer_text}
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`tel:${cleanPhone}`}
                  className="group flex items-start gap-4 text-sm text-slate-300 transition hover:text-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] transition group-hover:border-amber-400/40 group-hover:bg-amber-400 group-hover:text-slate-950">
                    <PhoneIcon />
                  </span>

                  <span className="pt-2.5">{settings.phone}</span>
                </a>

                <a
                  href={`mailto:${settings.email}`}
                  className="group flex items-start gap-4 text-sm text-slate-300 transition hover:text-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] transition group-hover:border-amber-400/40 group-hover:bg-amber-400 group-hover:text-slate-950">
                    <MailIcon />
                  </span>

                  <span className="break-all pt-2.5">
                    {settings.email}
                  </span>
                </a>

                <a
                  href="https://www.google.com/maps/place/Destination+Travels/@32.1545516,76.2965904,17z/data=!3m1!4b1!4m6!3m5!1s0x391b51faaec3128f:0xf9d5d6edbc0bd302!8m2!3d32.1545516!4d76.2965904!16s%2Fg%2F11rk4dky39"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-4 text-sm leading-6 text-slate-300 transition hover:text-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] transition group-hover:border-amber-400/40 group-hover:bg-amber-400 group-hover:text-slate-950">
                    <MapPinIcon />
                  </span>

                  <span className="max-w-sm pt-2">
                    {settings.office_address}
                  </span>
                </a>
              </div>

              {/* Quick contact buttons */}
              <div className="mt-8 flex gap-3">
                {contactButtons.map((button) => (
                  <a
                    key={button.name}
                    href={button.href}
                    target={
                      button.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      button.href.startsWith("http")
                        ? "noreferrer"
                        : undefined
                    }
                    aria-label={button.name}
                    title={button.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] font-semibold text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950"
                  >
                    {button.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Footer links and enquiry box */}
            <div>
              <div className="grid gap-10 sm:grid-cols-3">
                {footerLinks.map((group) => (
                  <div key={group.title}>
                    <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white">
                      {group.title}
                    </h4>

                    <div className="mt-6 flex flex-col gap-4">
                      {group.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          className="group flex w-fit items-center gap-2 text-sm text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-amber-400"
                        >
                          <span className="h-px w-0 bg-amber-400 transition-all duration-300 group-hover:w-4" />

                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Enquiry card */}
              <div className="mt-12 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-md">
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
                      Need travel inspiration?
                    </p>

                    <h4 className="mt-3 text-2xl font-bold">
                      Let our travel team guide you.
                    </h4>

                    <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                      Share your dates, budget and travel preferences. We will
                      help you find the right destination and package.
                    </p>
                  </div>

                  <a
                    href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
                      "Hi, please help me choose a holiday destination."
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300"
                  >
                    Ask an expert

                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>


          <div className="mt-14 rounded-[1.8rem] border border-white/10 bg-white/[0.04] px-8 py-6 backdrop-blur-xl">
            <div className="flex flex-wrap items-center justify-center gap-4 text-center text-sm font-medium text-slate-300">
              <span className="text-amber-400">★★★★★</span>
              <span>4.9/5 Traveller Rating</span>
              <span className="hidden text-white/20 md:block">•</span>
              <span>30+ Years of Experience</span>
              <span className="hidden text-white/20 md:block">•</span>
              <span>10,000+ Happy Travellers</span>
              <span className="hidden text-white/20 md:block">•</span>
              <span>100+ Destinations</span>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-14 flex flex-col justify-between gap-5 border-t border-white/10 pt-8 text-sm text-slate-500 md:flex-row md:items-center">
            <p>© 2026 Destination Travels. All rights reserved.</p>

            <p>Designed for journeys worth remembering.</p>
          </div>
        </div>
      </footer>

    </>
  );
}