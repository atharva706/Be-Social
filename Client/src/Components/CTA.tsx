import { Link } from "react-router-dom";
import { ArrowRightIcon } from "lucide-react";
import { Badge } from "./ui/Badge";
import { buttonClasses } from "./ui/Button";
import { Reveal } from "./ui/Motion";

export default function CTA() {
  return (
    <section className="py-20 sm:py-24 bg-[var(--ds-bg-canvas)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative rounded-2xl overflow-hidden px-6 py-14 sm:px-14 sm:py-20 text-center bg-[var(--ds-bg-surface)] border border-[var(--ds-primary-border)] shadow-[var(--ds-shadow-md)]">
            {/* Subtle corner radial accents */}
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 size-80 rounded-full pointer-events-none bg-[radial-gradient(circle,var(--ds-primary-soft)_0%,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-24 size-72 rounded-full pointer-events-none bg-[radial-gradient(circle,var(--ds-accent-soft)_0%,transparent_70%)]"
            />

            <div className="relative max-w-2xl mx-auto">
              <Badge variant="primary" className="mb-6">
                Ready to grow?
              </Badge>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--ds-text-primary)] leading-[1.12]">
                Automate your social media{" "}
                <span className="text-[var(--ds-primary-text)]">today</span>
              </h2>

              <p className="mt-5 text-base sm:text-lg text-[var(--ds-text-secondary)] leading-relaxed">
                Join creators and teams who rely on Be Social to draft better posts, stay on
                schedule, and grow their audience without the daily scramble.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/signup"
                  className={buttonClasses({
                    variant: "primary",
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  Get Started Free
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href="#pricing"
                  className={buttonClasses({
                    variant: "secondary",
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  View Pricing
                </a>
              </div>

              <p className="mt-5 text-xs font-medium text-[var(--ds-text-muted)]">
                No credit card required · Cancel anytime
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
