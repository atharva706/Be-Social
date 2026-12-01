import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon, MenuIcon, MoonIcon, SunIcon, XIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import logo from "../assets/logo.png";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { buttonClasses } from "./ui/Button";

const NAV_ITEMS = [
  { id: "features", label: "Features", href: "#features" },
  { id: "how-it-works", label: "How it works", href: "#how-it-works" },
  { id: "testimonials", label: "Testimonials", href: "#testimonials" },
  { id: "pricing", label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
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
        "backdrop-blur-md bg-[var(--ds-bg-glass)] border-b",
        scrolled
          ? "border-[var(--ds-border-subtle)] shadow-[var(--ds-shadow-sm)]"
          : "border-transparent",
      ].join(" ")}
    >
      {/* Subtle top brand hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[var(--ds-primary)] to-transparent opacity-80"
      />

      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Eye-catching Brand */}
        <Link
          to="/"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
            setMobileOpen(false);
          }}
          className="group flex items-center gap-2.5 rounded-xl py-1 pr-2 text-[var(--ds-text-primary)] transition-opacity"
        >
          <span className="size-9 rounded-xl bg-[var(--ds-primary-soft)] border border-[var(--ds-primary-border)] shadow-[var(--ds-shadow-sm)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <img src={logo} alt="Be Social logo" className="size-5.5 object-contain" />
          </span>
          <span className="flex items-center gap-1.5 font-display text-xl sm:text-[22px] font-extrabold tracking-tight leading-none">
            <span>Be</span>
            <span className="text-[var(--ds-primary-text)]">Social</span>
          </span>
        </Link>

        {/* Centered Desktop Nav Pill */}
        <div className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[var(--ds-bg-surface-muted)]/80 border border-[var(--ds-border-subtle)]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={[
                  "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150",
                  isActive
                    ? "bg-[var(--ds-bg-surface)] text-[var(--ds-primary-text)] shadow-[var(--ds-shadow-sm)]"
                    : "text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)]",
                ].join(" ")}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Desktop actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex items-center justify-center size-9 rounded-lg border border-[var(--ds-border-subtle)] bg-[var(--ds-bg-surface)] text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)] hover:bg-[var(--ds-bg-surface-muted)] transition-colors duration-150 cursor-pointer"
          >
            {theme === "dark" ? (
              <SunIcon className="size-4" aria-hidden="true" />
            ) : (
              <MoonIcon className="size-4" aria-hidden="true" />
            )}
          </button>

          {user ? (
            <Link
              to="/dashboard"
              className={buttonClasses({
                variant: "primary",
                size: "sm",
                className: "hidden sm:inline-flex rounded-full px-4",
              })}
            >
              Go to Dashboard
              <ArrowRightIcon className="size-3.5" aria-hidden="true" />
            </Link>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                to="/login"
                className={buttonClasses({ variant: "ghost", size: "sm", className: "rounded-full px-4" })}
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className={buttonClasses({ variant: "primary", size: "sm", className: "rounded-full px-4" })}
              >
                Get Started
                <ArrowRightIcon className="size-3.5" aria-hidden="true" />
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
            className="md:hidden inline-flex items-center justify-center size-9 rounded-lg border border-[var(--ds-border-subtle)] bg-[var(--ds-bg-surface)] text-[var(--ds-text-primary)] hover:bg-[var(--ds-bg-surface-muted)] transition-colors cursor-pointer"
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
            className="md:hidden border-t border-[var(--ds-border-subtle)] bg-[var(--ds-bg-surface)] shadow-[var(--ds-shadow-md)]"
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
                        ? "text-[var(--ds-primary-text)] bg-[var(--ds-primary-soft)]"
                        : "text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)] hover:bg-[var(--ds-bg-surface-muted)]",
                    ].join(" ")}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="pt-3 mt-3 border-t border-[var(--ds-border-subtle)] flex flex-col gap-2">
                {user ? (
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className={buttonClasses({ variant: "primary", size: "md", className: "w-full" })}
                  >
                    Go to Dashboard
                    <ArrowRightIcon className="size-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className={buttonClasses({ variant: "secondary", size: "md", className: "w-full" })}
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMobileOpen(false)}
                      className={buttonClasses({ variant: "primary", size: "md", className: "w-full" })}
                    >
                      Get Started
                      <ArrowRightIcon className="size-4" aria-hidden="true" />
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
