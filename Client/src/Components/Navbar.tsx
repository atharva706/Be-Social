import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MenuIcon, XIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

const NAV_ITEMS = [
  { id: "features", label: "Features", href: "#features" },
  { id: "how-it-works", label: "How it works", href: "#how-it-works" },
  { id: "testimonials", label: "Testimonials", href: "#testimonials" },
  { id: "pricing", label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const { user } = useAuth();
  const prefersReduced = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const offset = 120;
      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset && rect.bottom > offset) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-50 transition-all duration-200",
        "bg-white/95 backdrop-blur-md",
        scrolled ? "border-b border-[#1D2124]/10" : "border-b border-transparent",
      ].join(" ")}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4"
      >
        {/* Minimal Editorial Wordmark */}
        <Link
          to="/"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
            setMobileOpen(false);
          }}
          className="font-display text-xl sm:text-[21px] font-bold tracking-[-0.03em] text-[#1D2124] hover:opacity-80 transition-opacity"
        >
          BeSocial.
        </Link>

        {/* Centered Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={[
                  "text-[13.5px] font-medium transition-colors duration-150",
                  isActive
                    ? "text-[#1D2124]"
                    : "text-[#545652] hover:text-[#1D2124]",
                ].join(" ")}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="flex items-center gap-3">
          {user ? (
            <Link
              to="/dashboard"
              className="hidden sm:inline-flex items-center justify-center h-9 px-5 rounded-[10px] bg-[#5448C7] hover:bg-[#463AB6] text-white text-[13px] font-medium shadow-[0_1px_2px_rgba(84,72,199,0.2)] transition-all duration-150 active:scale-[0.98]"
            >
              Dashboard
            </Link>
          ) : (
            <div className="hidden sm:flex items-center gap-5">
              <Link
                to="/login"
                className="text-[13.5px] font-medium text-[#545652] hover:text-[#1D2124] transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center justify-center h-9 px-5 rounded-[10px] bg-[#5448C7] hover:bg-[#463AB6] text-white text-[13px] font-medium shadow-[0_1px_2px_rgba(84,72,199,0.2)] transition-all duration-150 active:scale-[0.98]"
              >
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex items-center justify-center size-9 rounded-[10px] border border-[#1D2124]/12 bg-[#FDFDFD] text-[#1D2124] hover:bg-[#ECEBE7] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <XIcon className="size-4" aria-hidden="true" />
            ) : (
              <MenuIcon className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReduced ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="md:hidden border-t border-[#1D2124]/10 bg-white shadow-[0_12px_30px_rgba(29,33,36,0.08)]"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={[
                      "block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "text-[#5448C7] bg-[#5448C7]/8"
                        : "text-[#545652] hover:text-[#1D2124] hover:bg-[#ECEBE7]/60",
                    ].join(" ")}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="pt-3 mt-3 border-t border-[#1D2124]/10 flex flex-col gap-2">
                {user ? (
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="w-full inline-flex items-center justify-center h-10 px-5 rounded-[10px] bg-[#5448C7] hover:bg-[#463AB6] text-white text-sm font-medium transition-colors"
                  >
                    Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="w-full inline-flex items-center justify-center h-10 px-5 rounded-[10px] border border-[#1D2124]/12 bg-[#FDFDFD] text-[#1D2124] text-sm font-medium hover:bg-[#ECEBE7]/60 transition-colors"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMobileOpen(false)}
                      className="w-full inline-flex items-center justify-center h-10 px-5 rounded-[10px] bg-[#5448C7] hover:bg-[#463AB6] text-white text-sm font-medium transition-colors"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
