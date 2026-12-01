import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckIcon } from "lucide-react";
import { Badge } from "./ui/Badge";
import { buttonClasses } from "./ui/Button";
import { Card } from "./ui/Card";
import { Reveal, StaggerGroup, StaggerItem } from "./ui/Motion";

const PLANS = [
  {
    name: "Starter",
    description: "For solo creators getting started with consistent scheduling.",
    monthlyPrice: 0,
    annualPrice: 0,
    cta: "Start for free",
    featured: false,
    features: [
      "Up to 2 connected social accounts",
      "15 scheduled posts per month",
      "AI caption assistant",
      "Real-time activity feed",
    ],
  },
  {
    name: "Pro",
    description: "For growing creators and marketers automating multiple channels.",
    monthlyPrice: 19,
    annualPrice: 15,
    cta: "Get Started",
    featured: true,
    features: [
      "Up to 10 connected social accounts",
      "Unlimited scheduled posts",
      "AI Composer with image generation",
      "Multi-platform cross-posting",
      "Priority publishing queue",
    ],
  },
  {
    name: "Team",
    description: "For agencies and teams managing brand presence at scale.",
    monthlyPrice: 49,
    annualPrice: 39,
    cta: "Start Team Trial",
    featured: false,
    features: [
      "Unlimited social accounts",
      "Unlimited AI drafts & media",
      "Shared content calendar",
      "Dedicated account sync support",
    ],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section
      id="pricing"
      className="py-20 sm:py-24 bg-[var(--ds-bg-surface)] border-t border-[var(--ds-border-subtle)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mx-auto text-center mb-12">
          <Badge variant="primary" className="mb-4">
            Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ds-text-primary)]">
            Simple, predictable pricing
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--ds-text-secondary)] leading-relaxed">
            Start free and upgrade only when your publishing volume grows.
          </p>

          {/* Billing cadence toggle */}
          <div className="mt-7 inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--ds-bg-surface-muted)] border border-[var(--ds-border-subtle)]">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={[
                "px-4 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer",
                !annual
                  ? "bg-[var(--ds-bg-surface)] text-[var(--ds-text-primary)] shadow-[var(--ds-shadow-sm)]"
                  : "text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)]",
              ].join(" ")}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={[
                "px-4 py-1.5 rounded-lg text-sm font-medium transition-all inline-flex items-center gap-2 cursor-pointer",
                annual
                  ? "bg-[var(--ds-bg-surface)] text-[var(--ds-text-primary)] shadow-[var(--ds-shadow-sm)]"
                  : "text-[var(--ds-text-secondary)] hover:text-[var(--ds-text-primary)]",
              ].join(" ")}
            >
              Annual
              <span className="text-[11px] font-semibold text-[var(--ds-accent)]">Save 20%</span>
            </button>
          </div>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PLANS.map((plan) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <StaggerItem key={plan.name} className="flex">
                <Card
                  padding="lg"
                  className={[
                    "w-full flex flex-col justify-between bg-[var(--ds-bg-canvas)]",
                    plan.featured
                      ? "border-[var(--ds-primary)] ring-1 ring-[var(--ds-primary)] shadow-[var(--ds-shadow-md)]"
                      : "",
                  ].join(" ")}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-[var(--ds-text-primary)]">
                        {plan.name}
                      </h3>
                      {plan.featured && <Badge variant="primary">Most Popular</Badge>}
                    </div>

                    <p className="mt-2 text-sm text-[var(--ds-text-secondary)] leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span className="text-4xl font-bold tracking-tight text-[var(--ds-text-primary)] tabular-nums">
                        ${price}
                      </span>
                      <span className="text-sm text-[var(--ds-text-muted)]">
                        {price === 0 ? "forever" : "/ month"}
                      </span>
                    </div>

                    <ul className="mt-6 pt-6 border-t border-[var(--ds-border-subtle)] space-y-3">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[var(--ds-text-secondary)]"
                        >
                          <CheckIcon
                            className="size-4 shrink-0 mt-0.5 text-[var(--ds-accent)]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Link
                      to="/signup"
                      className={buttonClasses({
                        variant: plan.featured ? "primary" : "secondary",
                        size: "md",
                        className: "w-full",
                      })}
                    >
                      {plan.cta}
                    </Link>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
