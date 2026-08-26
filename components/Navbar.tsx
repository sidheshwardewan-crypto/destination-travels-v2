"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { usePageTransition } from "@/components/TransitionProvider";

const navLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Domestic",
    href: "/domestic",
  },
  {
    name: "International",
    href: "/international",
  },
  {
    name: "Hot Deals",
    href: "/hot-deals",
  },
  {
    name: "Educational Tours",
    href: "/educational-tours",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }
  const { navigate, transitioning } = usePageTransition();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const updateWishlistCount = () => {
      try {
        const saved = window.localStorage.getItem(
          "destination-travels-wishlist"
        );

        if (!saved) {
          setWishlistCount(0);
          return;
        }

        const parsed = JSON.parse(saved);
        setWishlistCount(Array.isArray(parsed) ? parsed.length : 0);
      } catch {
        setWishlistCount(0);
      }
    };

    updateWishlistCount();

    window.addEventListener("wishlist-updated", updateWishlistCount);
    window.addEventListener("storage", updateWishlistCount);

    return () => {
      window.removeEventListener("wishlist-updated", updateWishlistCount);
      window.removeEventListener("storage", updateWishlistCount);
    };
  }, []);

  const handleNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();

    if (transitioning) return;

    setMenuOpen(false);

    if (!href.includes("#")) {
      navigate(href);
      return;
    }

    const [pagePath, sectionId] = href.split("#");

    if (pathname === pagePath || (pathname === "/" && pagePath === "/")) {
      const section = document.getElementById(sectionId);

      section?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      return;
    }

    navigate(href);
  };

  const handleTripPlanner = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault();

    if (transitioning) return;

    setMenuOpen(false);

    if (pathname === "/") {
      const planner = document.getElementById("trip-planner");

      planner?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      return;
    }

    navigate("/#trip-planner");
  };

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    if (href.includes("#")) {
      return false;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="fixed left-0 top-0 z-50 w-full px-4">
        <nav
          className={`mx-auto mt-4 flex max-w-7xl items-center justify-between rounded-full border px-5 py-3.5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 lg:px-7 ${
            scrolled
              ? "border-amber-300/15 bg-[#211a16]/94 shadow-[0_20px_65px_rgba(0,0,0,0.34)] backdrop-blur-2xl"
              : "border-white/15 bg-[#211a16]/72 shadow-[0_16px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={(event) => handleNavigation(event, "/")}
            className="group flex min-w-0 items-center"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white px-2 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.22)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-[1.02] group-hover:border-amber-300/50 group-hover:shadow-[0_14px_38px_rgba(251,191,36,0.18)]">
              <img
                src="/images/destination-travels-logo.png"
                alt="Destination Travels"
                className="h-10 w-auto object-contain sm:h-11"
              />
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(event) =>
                    handleNavigation(event, link.href)
                  }
                  className={`group relative isolate overflow-hidden rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-500 ${
                    active
                      ? "bg-amber-400/15 text-amber-300 shadow-[0_8px_24px_rgba(251,191,36,0.14)]"
                      : "text-white/80 hover:-translate-y-0.5 hover:bg-white/10 hover:text-amber-300 hover:shadow-[0_10px_30px_rgba(251,191,36,0.08)]"
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>

                  <span className="absolute inset-0 -z-10 scale-75 rounded-full bg-gradient-to-r from-transparent via-amber-300/12 to-transparent opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100" />

                  <span
                    className={`absolute bottom-1.5 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-amber-400 transition-all duration-500 ${
                      active ? "w-6" : "w-0 group-hover:w-8"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/wishlist"
              onClick={(event) => handleNavigation(event, "/wishlist")}
              aria-label={`Wishlist with ${wishlistCount} saved trips`}
              className="group relative flex h-11 items-center gap-2 rounded-full border border-rose-300/25 bg-white/10 px-4 text-sm font-bold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-300/60 hover:bg-rose-500/15"
            >
              <span className="text-lg text-rose-400">♥</span>
              <span>Wishlist</span>

              {wishlistCount > 0 && (
                <span className="flex min-w-6 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-pink-500 px-2 py-1 text-[10px] font-bold text-white shadow-[0_6px_18px_rgba(244,63,94,0.35)]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <a
              href="/#trip-planner"
              onClick={handleTripPlanner}
              className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 px-5 py-3 text-sm font-bold text-[#211a16] shadow-[0_14px_38px_rgba(217,119,6,0.28)] transition-all duration-500 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_22px_55px_rgba(217,119,6,0.42)]"
            >
              <span className="absolute inset-y-0 -left-20 w-16 skew-x-[-20deg] bg-white/55 blur-sm transition-all duration-700 group-hover:left-[120%]" />

              <span className="relative z-10">Plan My Trip</span>

              <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-6">
                ✈
              </span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-sm backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-amber-400/45 hover:bg-white/15 hover:text-amber-300 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="relative block h-5 w-5">
              <span
                className={`absolute left-0 top-1 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? "translate-y-1.5 rotate-45" : ""
                }`}
              />

              <span
                className={`absolute left-0 top-2.5 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />

              <span
                className={`absolute left-0 top-4 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/55 backdrop-blur-md transition-all duration-500 lg:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile menu */}
      <div
        id="mobile-navigation"
        className={`fixed left-4 right-4 top-24 z-50 overflow-hidden rounded-[2rem] border border-white/10 bg-[#211a16]/98 shadow-[0_28px_80px_rgba(0,0,0,0.42)] backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          menuOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-5 scale-95 opacity-0"
        }`}
      >
        <div className="relative p-5">
          <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-amber-400/12 blur-3xl" />

          <div className="relative flex flex-col gap-1">
            {navLinks.map((link, index) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(event) =>
                    handleNavigation(event, link.href)
                  }
                  style={{
                    transitionDelay: menuOpen
                      ? `${index * 45}ms`
                      : "0ms",
                  }}
                  className={`group flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold transition-all duration-300 ${
                    active
                      ? "bg-gradient-to-r from-amber-400 to-yellow-300 text-[#211a16] shadow-lg"
                      : "text-white hover:translate-x-1 hover:bg-white/10 hover:text-amber-300"
                  }`}
                >
                  <span>{link.name}</span>

                  <span
                    className={`transition-all duration-300 group-hover:translate-x-1 ${
                      active ? "opacity-100" : "opacity-50"
                    }`}
                  >
                    →
                  </span>
                </Link>
              );
            })}

            <Link
              href="/wishlist"
              onClick={(event) => handleNavigation(event, "/wishlist")}
              className="group mt-4 flex items-center justify-between rounded-2xl border border-rose-300/20 bg-rose-500/10 px-4 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:translate-x-1 hover:border-rose-300/50 hover:bg-rose-500/20"
            >
              <span className="flex items-center gap-3">
                <span className="text-xl text-rose-400">♥</span>
                Wishlist
              </span>

              <span className="flex min-w-7 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-pink-500 px-2.5 py-1 text-xs font-bold text-white">
                {wishlistCount}
              </span>
            </Link>

            <a
              href="/#trip-planner"
              onClick={handleTripPlanner}
              className="group relative mt-4 flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 px-6 py-4 text-center font-bold text-[#211a16] shadow-[0_12px_35px_rgba(217,119,6,0.25)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_18px_45px_rgba(217,119,6,0.38)]"
            >
              <span className="absolute inset-y-0 -left-20 w-16 skew-x-[-20deg] bg-white/55 blur-sm transition-all duration-700 group-hover:left-[120%]" />

              <span className="relative z-10">Plan My Trip</span>

              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ✈
              </span>
            </a>
          </div>

          <p className="relative mt-5 text-center text-xs font-semibold uppercase tracking-[0.22em] text-white/35">
            Your journey begins here
          </p>
        </div>
      </div>
    </>
  );
}