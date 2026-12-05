import { Link } from "react-router-dom";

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
    <footer className="bg-white border-t border-[#1D2124]/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-block font-display font-bold text-xl tracking-[-0.03em] text-[#1D2124] hover:opacity-80 transition-opacity mb-3"
            >
              BeSocial.
            </Link>
            <p className="text-sm text-[#6F6F6F] leading-relaxed max-w-xs">
              The AI-powered social media workspace that helps creators and teams publish
              consistently with less effort.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6F6F6F] mb-4">
                {column.title}
              </h3>
              <ul className="space-y-2.5">
                {column.links.map((item) => (
                  <li key={item.label}>
                    {"to" in item && item.to ? (
                      <Link
                        to={item.to}
                        className="text-sm text-[#545652] hover:text-[#1D2124] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        className="text-sm text-[#545652] hover:text-[#1D2124] transition-colors"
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
        <div className="pt-6 border-t border-[#1D2124]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#6F6F6F]">
            © {new Date().getFullYear()} BeSocial. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#privacy"
              className="text-xs text-[#6F6F6F] hover:text-[#1D2124] transition-colors"
            >
              Privacy
            </a>
            <a
              href="#terms"
              className="text-xs text-[#6F6F6F] hover:text-[#1D2124] transition-colors"
            >
              Terms
            </a>
            <Link
              to="/login"
              className="text-xs text-[#6F6F6F] hover:text-[#1D2124] transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
