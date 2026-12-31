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
  const iconTones = [
    "bg-[#EFF6FF] text-[#2575FC]",
    "bg-[#FEF3C7] text-[#D97706]",
    "bg-[#FCE7F3] text-[#DB2777]",
    "bg-[#D1FAE5] text-[#059669]",
    "bg-[#EEF2FF] text-[#4F46E5]",
    "bg-[#E0F2FE] text-[#0284C7]",
  ];

  return (
    <section id="features" className="py-20 sm:py-24 bg-white border-t border-[#E2E8F0]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Key product insights strip */}
        <Reveal className="mb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {INSIGHTS.map((item) => (
              <div
                key={item.value}
                className="rounded-xl p-5 bg-[#F8FAFC] border border-[#E2E8F0] text-left shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
              >
                <div className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#2575FC]">
                  {item.value}
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-snug">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1D68F5] mb-3">
            Features
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12]">
            <span className="text-[#0F172A]">Everything you need </span>
            <span className="text-[#2575FC]">to stay consistent.</span>
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[#475569] leading-relaxed">
            Built for creators, founders, and lean marketing teams who want high-craft output
            without tab overload.
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, idx) => (
            <StaggerItem key={feature.title}>
              <div className="h-full flex flex-col rounded-xl p-6 bg-white border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(37,117,252,0.08)] hover:border-[#2575FC]/35">
                <div
                  className={[
                    "size-10 rounded-[10px] flex items-center justify-center mb-5",
                    iconTones[idx % iconTones.length],
                  ].join(" ")}
                >
                  <feature.icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0F172A] tracking-[-0.015em]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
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
