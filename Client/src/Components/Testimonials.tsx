import { QuoteIcon } from "lucide-react";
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
    <section id="testimonials" className="py-20 sm:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1D68F5] mb-3">
            Testimonials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12]">
            <span className="text-[#0F172A]">Trusted by creators </span>
            <span className="text-[#2575FC]">and modern teams.</span>
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[#475569] leading-relaxed">
            See how solo builders and marketing teams keep their channels active without burnout.
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item) => (
            <StaggerItem key={item.author}>
              <div className="h-full flex flex-col justify-between rounded-xl p-6 bg-white border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(37,117,252,0.08)] hover:border-[#2575FC]/35">
                <div>
                  <QuoteIcon
                    className="size-5 text-[#2575FC] opacity-85 mb-4"
                    aria-hidden="true"
                  />
                  <blockquote className="text-sm sm:text-[15px] text-[#0F172A] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="size-9 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[#1D68F5] font-semibold text-xs flex items-center justify-center shrink-0"
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#0F172A] truncate">
                      {item.author}
                    </div>
                    <div className="text-xs text-[#64748B] truncate">{item.role}</div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
