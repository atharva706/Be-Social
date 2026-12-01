import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign In", to: "/login" },
      { label: "Create Account", to: "/signup" },
      { label: "Dashboard", to: "/dashboard" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Security", href: "#security" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--ds-bg-surface)] border-t border-[var(--ds-border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2.5 mb-4 text-[var(--ds-text-primary)] hover:opacity-90 transition-opacity"
            >
              <img src={logo} alt="Be Social logo" className="size-6 rounded-md object-contain" />
              <span className="font-display font-bold text-lg tracking-tight">Be Social</span>
            </Link>
            <p className="text-sm text-[var(--ds-text-secondary)] leading-relaxed max-w-xs">
              The AI-powered social media workspace that helps creators and teams publish
              consistently with less effort.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ds-text-muted)] mb-4">
                {column.title}
              </h3>
              <ul className="space-y-2.5">
                {column.links.map((item) => (
                  <li key={item.label}>
                    {"to" in item && item.to ? (
                      <Link
                        to={item.to}
                        className="text-sm text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        className="text-sm text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)] transition-colors"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-[var(--ds-border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--ds-text-muted)]">
            © {new Date().getFullYear()} Be Social. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#privacy"
              className="text-xs text-[var(--ds-text-muted)] hover:text-[var(--ds-text-primary)] transition-colors"
            >
              Privacy
            </a>
            <a
              href="#terms"
              className="text-xs text-[var(--ds-text-muted)] hover:text-[var(--ds-text-primary)] transition-colors"
            >
              Terms
            </a>
            <Link
              to="/login"
              className="text-xs text-[var(--ds-text-muted)] hover:text-[var(--ds-text-primary)] transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
