import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MenuIcon, MoonIcon, SunIcon } from "lucide-react";
import Sidebar from "./Sidebar";
import { useTheme } from "../context/ThemeContext";
import { MountFade } from "./ui/Motion";

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "Overview of your scheduled posts and live activity",
  },
  "/accounts": {
    title: "Social Accounts",
    subtitle: "Connect and manage your publishing channels",
  },
  "/schedule": {
    title: "Post Scheduler",
    subtitle: "Compose posts and manage your publishing queue",
  },
  "/ai-composer": {
    title: "AI Composer",
    subtitle: "Generate captions and visuals with AI",
  },
};

const Layout = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const meta = PAGE_TITLES[location.pathname] || {
    title: "Be Social.",
    subtitle: "Manage and automate your social presence",
  };

  return (
    <div className="flex h-screen bg-[var(--ds-bg-canvas)] text-[var(--ds-text-primary)] overflow-hidden">
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-black/45 backdrop-blur-xs z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <Sidebar isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />

      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <header className="h-16 sm:h-[70px] shrink-0 bg-[var(--ds-bg-canvas)] border-b border-[var(--ds-border-subtle)] flex items-center justify-between px-4 md:px-8 gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center justify-center size-9 rounded-[10px] border border-[var(--ds-border-subtle)] bg-[var(--ds-bg-surface)] text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)] hover:bg-[var(--ds-bg-surface-muted)] cursor-pointer"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <MenuIcon className="size-5" aria-hidden="true" />
            </button>

            <div className="min-w-0">
              <h1 className="font-display text-base sm:text-lg font-bold tracking-[-0.025em] text-[var(--ds-text-primary)] truncate">
                {meta.title}
              </h1>
              <p className="text-xs text-[var(--ds-text-muted)] hidden sm:block truncate">
                {meta.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex items-center justify-center size-9 rounded-[10px] border border-[var(--ds-border-subtle)] bg-[var(--ds-bg-surface)] text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)] hover:bg-[var(--ds-bg-surface-muted)] transition-colors cursor-pointer shrink-0"
          >
            {theme === "dark" ? (
              <SunIcon className="size-4" aria-hidden="true" />
            ) : (
              <MoonIcon className="size-4" aria-hidden="true" />
            )}
          </button>
        </header>

        <main className="flex-1 overflow-auto p-4 sm:p-6 md:p-8 bg-[var(--ds-bg-stone-soft)]">
          <MountFade key={location.pathname} y={8} className="max-w-6xl mx-auto">
            <Outlet />
          </MountFade>
        </main>
      </div>
    </div>
  );
};

export default Layout;
