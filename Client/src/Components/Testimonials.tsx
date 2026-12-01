import { QuoteIcon } from "lucide-react";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";
import { Reveal, StaggerGroup, StaggerItem } from "./ui/Motion";

const TESTIMONIALS = [
  {
    quote:
      "We moved our entire weekly LinkedIn and X calendar into Be Social. The AI composer gives us clean first drafts that actually sound like our team.",
    author: "Ananya Sharma",
    role: "Head of Growth, StackPulse",
    initials: "AS",
  },
  {
    quote:
      "Having drafts, generated visuals, and scheduled queues in one calm interface cut our social publishing time from four hours to twenty minutes.",
    author: "Marcus Vance",
    role: "Founder, Relay Studio",
    initials: "MV",
  },
  {
    quote:
      "Simple, fast, and reliable. Connecting multiple client accounts and tracking what went live takes zero guesswork.",
    author: "Elena Rostova",
    role: "Independent Creator & Educator",
    initials: "ER",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-24 bg-[var(--ds-bg-canvas)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mx-auto text-center mb-14">
          <Badge variant="neutral" className="mb-4">
            Testimonials
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ds-text-primary)]">
            Trusted by creators and modern teams
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--ds-text-secondary)] leading-relaxed">
            See how solo builders and marketing teams keep their channels active without burnout.
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <StaggerItem key={item.author}>
              <Card interactive className="h-full flex flex-col justify-between">
                <div>
                  <QuoteIcon
                    className="size-5 text-[var(--ds-primary-text)] opacity-80 mb-4"
                    aria-hidden="true"
                  />
                  <blockquote className="text-sm sm:text-[15px] text-[var(--ds-text-primary)] leading-relaxed">
                    "{item.quote}"
                  </blockquote>
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--ds-border-subtle)] flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="size-9 rounded-full bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text)] font-semibold text-xs flex items-center justify-center shrink-0"
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--ds-text-primary)] truncate">
                      {item.author}
                    </div>
                    <div className="text-xs text-[var(--ds-text-muted)] truncate">{item.role}</div>
                  </div>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
