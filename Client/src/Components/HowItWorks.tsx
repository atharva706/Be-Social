import { CalendarCheck2Icon, Link2Icon, SparklesIcon } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "./ui/Motion";

const STEPS = [
  {
    step: "01",
    icon: Link2Icon,
    title: "Connect your channels",
    description:
      "Authorize your LinkedIn, X, Instagram, and Facebook accounts securely in seconds from the Accounts hub.",
  },
  {
    step: "02",
    icon: SparklesIcon,
    title: "Compose with AI",
    description:
      "Describe what you want to share, choose your tone, and generate polished copy and visuals ready for review.",
  },
  {
    step: "03",
    icon: CalendarCheck2Icon,
    title: "Schedule & publish",
    description:
      "Select target platforms, pick your publish time, and let Be Social deliver every post automatically.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-6 sm:py-8 bg-white">
      <div className="px-2.5 sm:px-4 lg:px-6">
        <div className="relative overflow-hidden rounded-2xl home-portal-navy py-16 sm:py-22 shadow-[0_16px_42px_rgba(6,32,75,0.2)]">
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl mb-12">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full home-portal-pill text-[11px] font-semibold uppercase tracking-[0.06em] text-white mb-4 shadow-[0_2px_10px_rgba(37,117,252,0.35)]">
                How it works
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12]">
                <span className="text-white">From idea to published </span>
                <span className="text-[#60A5FA]">in three steps.</span>
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#CBD5E1] leading-relaxed">
                A streamlined workflow designed to cut hours of manual formatting and posting every week.
              </p>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {STEPS.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="h-full rounded-xl p-6 bg-white border border-white/15 shadow-[0_12px_28px_rgba(3,12,30,0.28)] flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <div className="size-10 rounded-[10px] bg-[#EFF6FF] border border-[#DBEAFE] text-[#2575FC] flex items-center justify-center">
                        <item.icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[11px] font-semibold tracking-wider text-[#1D68F5] tabular-nums">
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#0F172A] tracking-[-0.015em]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
