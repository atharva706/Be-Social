import {
  ActivityIcon,
  CalendarDaysIcon,
  ImageIcon,
  Share2Icon,
  SlidersHorizontalIcon,
  Wand2Icon,
} from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "./ui/Motion";

const FEATURES = [
  {
    icon: Wand2Icon,
    title: "AI Post Composer",
    description:
      "Turn a quick prompt into platform-ready posts with tone controls for professional, casual, or launch announcements.",
  },
  {
    icon: ImageIcon,
    title: "Built-In Visuals",
    description:
      "Generate matching imagery or attach your own media directly inside the composer before queueing.",
  },
  {
    icon: CalendarDaysIcon,
    title: "Precision Scheduling",
    description:
      "Pick exact publish dates and times across time zones so your audience hears from you consistently.",
  },
  {
    icon: Share2Icon,
    title: "Multi-Platform Publishing",
    description:
      "Publish simultaneously to LinkedIn, X / Twitter, Instagram, and Facebook from a single unified draft.",
  },
  {
    icon: SlidersHorizontalIcon,
    title: "Account Management",
    description:
      "Connect, sync, and monitor all your social profiles in one tidy hub with instant connection status.",
  },
  {
    icon: ActivityIcon,
    title: "Live Activity Feed",
    description:
      "Track every scheduled, published, and synced post in real time with a clean audit trail.",
  },
];

const INSIGHTS = [
  { value: "4 Channels", label: "LinkedIn, X, Instagram & Facebook unified" },
  { value: "3× Faster", label: "From blank prompt to publish-ready draft" },
  { value: "99.4%", label: "Scheduled posts delivered right on time" },
  { value: "6+ hrs/wk", label: "Average creator time saved on formatting" },
];

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-24 bg-white border-t border-[#1D2124]/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Key product insights strip */}
        <Reveal className="mb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {INSIGHTS.map((item) => (
              <div
                key={item.value}
                className="rounded-xl p-5 bg-[#F4F3F0]/80 border border-[#1D2124]/8 text-left"
              >
                <div className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#5448C7]">
                  {item.value}
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#6F6F6F] leading-snug">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="max-w-2xl mb-12">
          <p className="text-[13px] font-medium text-[#5448C7] tracking-[-0.01em] mb-3">
            Features
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.1]">
            <span className="text-[#1D2124]">Everything you need </span>
            <span className="text-[#60615B]">to stay consistent.</span>
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[#6F6F6F] leading-relaxed">
            Built for creators, founders, and lean marketing teams who want high-craft output
            without tab overload.
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature) => (
            <StaggerItem key={feature.title}>
              <div className="h-full flex flex-col rounded-xl p-6 bg-[#FDFDFD] border border-[#1D2124]/10 shadow-[0_1px_2px_rgba(29,33,36,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(29,33,36,0.07)] hover:border-[#1D2124]/18">
                <div className="size-10 rounded-[10px] bg-[#5448C7]/10 text-[#5448C7] flex items-center justify-center mb-5">
                  <feature.icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#1D2124] tracking-[-0.02em]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-[#6F6F6F] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
