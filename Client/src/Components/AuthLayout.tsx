import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeftIcon, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { MountFade } from "./ui/Motion";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export default function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: AuthLayoutProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[var(--ds-bg-canvas)] text-[var(--ds-text-primary)] p-2.5 sm:p-4 lg:p-6 flex flex-col">
      <div className="relative flex-1 overflow-hidden rounded-2xl sm:rounded-[22px] home-stone-gradient flex flex-col justify-center px-4 py-10 sm:p-8">
        {/* Matte grain texture */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none home-grain-overlay" />

        {/* Top utility bar */}
        <div className="relative z-10 w-full max-w-md mx-auto mb-5 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)] transition-colors"
          >
            <ArrowLeftIcon className="size-3.5" aria-hidden="true" />
            Back to home
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex items-center justify-center size-8 rounded-[10px] border border-[var(--ds-border-subtle)] bg-[var(--ds-bg-surface)] text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)] hover:bg-[var(--ds-bg-surface-muted)] transition-colors cursor-pointer shadow-[var(--ds-shadow-sm)]"
          >
            {theme === "dark" ? (
              <SunIcon className="size-4" aria-hidden="true" />
            ) : (
              <MoonIcon className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Auth card */}
        <MountFade className="relative z-10 w-full max-w-md mx-auto">
          <div className="rounded-2xl bg-[var(--ds-bg-surface)] border border-[var(--ds-border-subtle)] shadow-[var(--ds-shadow-lg)] p-6 sm:p-8">
            <div className="flex flex-col items-center mb-7 text-center">
              <Link
                to="/"
                className="font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ds-text-primary)] hover:opacity-85 transition-opacity mb-3"
              >
                Be Social<span className="text-[var(--ds-primary)]">.</span>
              </Link>

              <h1 className="font-display text-xl font-bold tracking-[-0.025em] text-[var(--ds-text-primary)]">
                {title}
              </h1>
              <p className="text-sm text-[var(--ds-text-muted)] mt-1 leading-relaxed">
                {subtitle}
              </p>
            </div>

            {children}

            {footer && (
              <div className="mt-6 pt-5 border-t border-[var(--ds-border-subtle)] text-center text-sm text-[var(--ds-text-secondary)]">
                {footer}
              </div>
            )}
          </div>
        </MountFade>
      </div>
    </div>
  );
}
