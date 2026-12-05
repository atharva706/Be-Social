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
      className="py-20 sm:py-24 bg-[#F4F3F0] border-t border-[#1D2124]/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[#5448C7] tracking-[-0.01em] mb-3">
              Pricing
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.1]">
              <span className="text-[#1D2124]">Simple, predictable </span>
              <span className="text-[#60615B]">pricing.</span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-[#6F6F6F] leading-relaxed">
              Start free and upgrade only when your publishing volume grows.
            </p>
          </div>

          {/* Billing cadence toggle */}
          <div className="inline-flex items-center self-start gap-1 p-1 rounded-[12px] bg-[#E5E4E0] border border-[#1D2124]/10">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={[
                "px-4 py-1.5 rounded-[9px] text-[13px] font-medium transition-all cursor-pointer",
                !annual
                  ? "bg-[#FDFDFD] text-[#1D2124] shadow-[0_1px_2px_rgba(29,33,36,0.06)]"
                  : "text-[#545652] hover:text-[#1D2124]",
              ].join(" ")}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={[
                "px-4 py-1.5 rounded-[9px] text-[13px] font-medium transition-all inline-flex items-center gap-2 cursor-pointer",
                annual
                  ? "bg-[#FDFDFD] text-[#1D2124] shadow-[0_1px_2px_rgba(29,33,36,0.06)]"
                  : "text-[#545652] hover:text-[#1D2124]",
              ].join(" ")}
            >
              Annual
              <span className="text-[11px] font-semibold text-[#5448C7]">Save 20%</span>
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
                    "w-full flex flex-col justify-between rounded-xl p-7 bg-[#FDFDFD] border transition-all duration-200",
                    plan.featured
                      ? "border-[#5448C7] ring-1 ring-[#5448C7] shadow-[0_14px_34px_rgba(84,72,199,0.12)]"
                      : "border-[#1D2124]/10 shadow-[0_1px_2px_rgba(29,33,36,0.04)]",
                  ].join(" ")}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#1D2124]">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="inline-flex items-center rounded-full bg-[#5448C7]/10 text-[#5448C7] px-2.5 py-0.5 text-[11px] font-semibold">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm text-[#6F6F6F] leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span className="font-display text-4xl font-bold tracking-[-0.03em] text-[#1D2124] tabular-nums">
                        ${price}
                      </span>
                      <span className="text-sm text-[#6F6F6F]">
                        {price === 0 ? "forever" : "/ month"}
                      </span>
                    </div>

                    <ul className="mt-6 pt-6 border-t border-[#1D2124]/10 space-y-3">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[#545652]"
                        >
                          <CheckIcon
                            className="size-4 shrink-0 mt-0.5 text-[#5448C7]"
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
                        "w-full inline-flex items-center justify-center h-11 px-5 rounded-[10px] text-[13.5px] font-medium transition-all duration-150 active:scale-[0.98]",
                        plan.featured
                          ? "bg-[#5448C7] hover:bg-[#463AB6] text-white shadow-[0_2px_8px_rgba(84,72,199,0.22)]"
                          : "bg-[#F4F3F0] hover:bg-[#ECEBE7] text-[#1D2124] border border-[#1D2124]/10",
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
