import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeftIcon, MoonIcon, SunIcon } from "lucide-react";
import logo from "../assets/logo.png";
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
    <div className="relative min-h-screen bg-[var(--ds-bg-canvas)] text-[var(--ds-text-primary)] flex flex-col justify-center p-4 sm:p-6 overflow-hidden">
      {/* Subtle red ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[640px] h-[360px] pointer-events-none bg-[radial-gradient(ellipse_at_center,var(--ds-primary-soft)_0%,transparent_70%)]"
      />

      {/* Top utility bar */}
      <div className="relative z-10 w-full max-w-md mx-auto mb-4 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ds-text-muted)] hover:text-[var(--ds-text-primary)] transition-colors"
        >
          <ArrowLeftIcon className="size-3.5" aria-hidden="true" />
          Back to home
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="inline-flex items-center justify-center size-8 rounded-lg border border-[var(--ds-border-subtle)] bg-[var(--ds-bg-surface)] text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)] hover:bg-[var(--ds-bg-surface-muted)] transition-colors cursor-pointer"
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
            <Link to="/" className="group flex items-center gap-2.5 mb-4">
              <span className="size-9 rounded-xl bg-[var(--ds-primary-soft)] border border-[var(--ds-primary-border)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <img src={logo} alt="Be Social logo" className="size-5.5 object-contain" />
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight">
                Be <span className="text-[var(--ds-primary-text)]">Social</span>
              </span>
            </Link>

            <h1 className="font-display text-xl font-bold tracking-tight text-[var(--ds-text-primary)]">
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
  );
}
