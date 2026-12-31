import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckIcon } from "lucide-react";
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
      className="py-20 sm:py-24 bg-[#F8FAFC] border-t border-[#E2E8F0]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1D68F5] mb-3">
              Pricing
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12]">
              <span className="text-[#0F172A]">Simple, predictable </span>
              <span className="text-[#2575FC]">pricing.</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-[#475569] leading-relaxed">
              Start free and upgrade only when your publishing volume grows.
            </p>
          </div>

          {/* Billing cadence toggle */}
          <div className="inline-flex items-center self-start gap-1 p-1 rounded-xl bg-[#E2E8F0]/75 border border-[#CBD5E1]/70">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={[
                "px-4 py-1.5 rounded-lg text-[13px] font-semibold transition-all cursor-pointer",
                !annual
                  ? "bg-white text-[#0F172A] shadow-[0_1px_3px_rgba(15,23,42,0.08)]"
                  : "text-[#475569] hover:text-[#0F172A]",
              ].join(" ")}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={[
                "px-4 py-1.5 rounded-lg text-[13px] font-semibold transition-all inline-flex items-center gap-2 cursor-pointer",
                annual
                  ? "bg-white text-[#0F172A] shadow-[0_1px_3px_rgba(15,23,42,0.08)]"
                  : "text-[#475569] hover:text-[#0F172A]",
              ].join(" ")}
            >
              Annual
              <span className="text-[11px] font-semibold text-[#1D68F5]">Save 20%</span>
            </button>
          </div>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {PLANS.map((plan) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <StaggerItem key={plan.name} className="flex">
                <div
                  className={[
                    "w-full flex flex-col justify-between rounded-xl p-7 bg-white border transition-all duration-200",
                    plan.featured
                      ? "border-[#2575FC] ring-1 ring-[#2575FC] shadow-[0_14px_36px_rgba(37,117,252,0.13)]"
                      : "border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)]",
                  ].join(" ")}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="inline-flex items-center rounded-full bg-[#EFF6FF] text-[#1D68F5] px-2.5 py-0.5 text-[11px] font-semibold">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span className="font-display text-4xl font-bold tracking-[-0.03em] text-[#0F172A] tabular-nums">
                        ${price}
                      </span>
                      <span className="text-sm text-[#64748B]">
                        {price === 0 ? "forever" : "/ month"}
                      </span>
                    </div>

                    <ul className="mt-6 pt-6 border-t border-[#E2E8F0] space-y-3">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[#334155]"
                        >
                          <CheckIcon
                            className="size-4 shrink-0 mt-0.5 text-[#2575FC]"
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
                      className={[
                        "w-full inline-flex items-center justify-center h-11 px-5 rounded-[8px] text-[13.5px] font-semibold transition-all duration-150 active:scale-[0.98]",
                        plan.featured
                          ? "bg-[#2575FC] hover:bg-[#1A63E0] text-white shadow-[0_4px_12px_rgba(37,117,252,0.26)]"
                          : "bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#1D68F5] border border-[#CBD5E1] hover:border-[#2575FC]/40",
                      ].join(" ")}
                    >
                      {plan.cta}
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
