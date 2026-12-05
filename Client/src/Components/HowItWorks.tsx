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
        <div className="relative overflow-hidden rounded-2xl sm:rounded-[22px] home-stone-gradient py-16 sm:py-22">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none home-grain-overlay" />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-2xl mb-12">
              <p className="text-[13px] font-medium text-[#5448C7] tracking-[-0.01em] mb-3">
                How it works
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.1]">
                <span className="text-[#1D2124]">From idea to published </span>
                <span className="text-[#60615B]">in three steps.</span>
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#6F6F6F] leading-relaxed">
                A streamlined workflow designed to cut hours of manual formatting and posting every week.
              </p>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {STEPS.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="h-full rounded-xl p-6 bg-[#FDFDFD] border border-[#1D2124]/10 shadow-[0_2px_10px_rgba(29,33,36,0.04)] flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <div className="size-10 rounded-[10px] bg-[#ECEBE7] border border-[#1D2124]/8 text-[#5448C7] flex items-center justify-center">
                        <item.icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-semibold tracking-widest text-[#6F6F6F] tabular-nums">
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#1D2124] tracking-[-0.02em]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#6F6F6F] leading-relaxed">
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
