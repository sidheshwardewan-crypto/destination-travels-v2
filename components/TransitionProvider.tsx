"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";

type TransitionContextType = {
  navigate: (href: string) => void;
  transitioning: boolean;
};

const TransitionContext = createContext<TransitionContextType | null>(null);

export function TransitionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [transitioning, setTransitioning] = useState(false);
  const [targetHref, setTargetHref] = useState<string | null>(null);

  const navigate = useCallback(
    (href: string) => {
      if (transitioning) return;

      const currentUrl = `${window.location.pathname}${window.location.hash}`;

      if (href === currentUrl) return;

      setTargetHref(href);
      setTransitioning(true);

      window.setTimeout(() => {
        router.push(href);
      }, 420);
    },
    [router, transitioning]
  );

  useEffect(() => {
    if (!transitioning || !targetHref) return;

    const targetPath = targetHref.split("#")[0] || "/";
    const currentPath = pathname || "/";

    if (currentPath === targetPath) {
      const timer = window.setTimeout(() => {
        setTransitioning(false);
        setTargetHref(null);
      }, 220);

      return () => window.clearTimeout(timer);
    }
  }, [pathname, targetHref, transitioning]);

  return (
    <TransitionContext.Provider value={{ navigate, transitioning }}>
      {children}

      <AnimatePresence>
        {transitioning && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden"
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div
              className="absolute inset-0 bg-slate-950"
              variants={{
                hidden: {
                  scaleY: 0,
                  transformOrigin: "bottom",
                },
                visible: {
                  scaleY: 1,
                  transformOrigin: "bottom",
                },
                exit: {
                  scaleY: 0,
                  transformOrigin: "top",
                },
              }}
              transition={{
                duration: 0.42,
                ease: [0.76, 0, 0.24, 1],
              }}
            />

            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex flex-col items-center gap-4">
                <motion.div
                  className="h-10 w-10 rounded-full border-2 border-white/20 border-t-amber-400"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
                  Destination Travels
                </p>
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-0 left-0 h-1 w-full origin-left bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  const context = useContext(TransitionContext);

  if (!context) {
    throw new Error(
      "usePageTransition must be used inside TransitionProvider"
    );
  }

  return context;
}