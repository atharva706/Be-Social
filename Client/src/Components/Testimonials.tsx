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
          <p className="text-[13px] font-medium text-[#5448C7] tracking-[-0.01em] mb-3">
            Testimonials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.1]">
            <span className="text-[#1D2124]">Trusted by creators </span>
            <span className="text-[#60615B]">and modern teams.</span>
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-[#6F6F6F] leading-relaxed">
            See how solo builders and marketing teams keep their channels active without burnout.
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item) => (
            <StaggerItem key={item.author}>
              <div className="h-full flex flex-col justify-between rounded-xl p-6 bg-[#FDFDFD] border border-[#1D2124]/10 shadow-[0_1px_2px_rgba(29,33,36,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(29,33,36,0.07)] hover:border-[#1D2124]/18">
                <div>
                  <QuoteIcon
                    className="size-5 text-[#5448C7] opacity-80 mb-4"
                    aria-hidden="true"
                  />
                  <blockquote className="text-sm sm:text-[15px] text-[#1D2124] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 pt-5 border-t border-[#1D2124]/10 flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="size-9 rounded-full bg-[#ECEBE7] text-[#1D2124] font-semibold text-xs flex items-center justify-center shrink-0"
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#1D2124] truncate">
                      {item.author}
                    </div>
                    <div className="text-xs text-[#6F6F6F] truncate">{item.role}</div>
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
