import { CalendarCheck2Icon, Link2Icon, SparklesIcon } from "lucide-react";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";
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
    <section
      id="how-it-works"
      className="py-20 sm:py-24 bg-[var(--ds-bg-surface)] border-y border-[var(--ds-border-subtle)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mx-auto text-center mb-14">
          <Badge variant="accent" className="mb-4">
            How it works
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ds-text-primary)]">
            From idea to published in three steps
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--ds-text-secondary)] leading-relaxed">
            A streamlined workflow designed to cut hours of manual formatting and posting every week.
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item) => (
            <StaggerItem key={item.step}>
              <Card className="h-full bg-[var(--ds-bg-canvas)] flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <div className="size-10 rounded-lg bg-[var(--ds-bg-surface)] border border-[var(--ds-border-subtle)] text-[var(--ds-primary-text)] flex items-center justify-center shadow-[var(--ds-shadow-sm)]">
                    <item.icon className="size-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold tracking-widest text-[var(--ds-text-muted)] tabular-nums">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[var(--ds-text-primary)] tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--ds-text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
