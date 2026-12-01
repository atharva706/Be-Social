import {
  ActivityIcon,
  CalendarDaysIcon,
  ImageIcon,
  Share2Icon,
  SlidersHorizontalIcon,
  Wand2Icon,
} from "lucide-react";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";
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
    <section id="features" className="py-20 sm:py-24 bg-[var(--ds-bg-canvas)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Key product insights strip */}
        <Reveal className="mb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {INSIGHTS.map((item) => (
              <Card key={item.value} padding="md" className="text-left">
                <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ds-primary-text)]">
                  {item.value}
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[var(--ds-text-secondary)] leading-snug">
                  {item.label}
                </p>
              </Card>
            ))}
          </div>
        </Reveal>

        <Reveal className="max-w-2xl mx-auto text-center mb-14">
          <Badge variant="neutral" className="mb-4">
            Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ds-text-primary)]">
            Everything you need to stay consistent
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--ds-text-secondary)] leading-relaxed">
            Built for creators, founders, and lean marketing teams who want high-craft output
            without tab overload.
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {FEATURES.map((feature) => (
            <StaggerItem key={feature.title}>
              <Card interactive className="h-full flex flex-col">
                <div className="size-10 rounded-lg bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text)] flex items-center justify-center mb-5">
                  <feature.icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--ds-text-primary)] tracking-tight">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--ds-text-secondary)] leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
