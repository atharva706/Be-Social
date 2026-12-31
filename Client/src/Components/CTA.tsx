import { Link } from "react-router-dom";
import { ArrowDownIcon, ArrowUpRightIcon } from "lucide-react";
import { Reveal } from "./ui/Motion";

export default function CTA() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="px-2.5 sm:px-4 lg:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-[#DBE7FA] home-portal-cta shadow-[0_8px_28px_rgba(37,117,252,0.06)]">
            <div className="relative max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full home-portal-pill text-[11px] font-semibold uppercase tracking-[0.06em] text-white mb-5 shadow-[0_2px_8px_rgba(37,99,235,0.24)]">
                Ready to publish smarter?
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] max-w-2xl">
                <span className="block text-[#0F172A]">Automate your social media</span>
                <span className="block text-[#2575FC]">with Be Social.</span>
              </h2>

              <p className="mt-5 text-[15px] sm:text-base text-[#475569] max-w-xl leading-relaxed">
                Join creators and teams who rely on Be Social to draft better posts, stay on
                schedule, and grow their audience without the daily scramble.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[8px] bg-[#2575FC] hover:bg-[#1A63E0] text-white text-[13.5px] font-semibold shadow-[0_4px_12px_rgba(37,117,252,0.28)] transition-all duration-150 active:scale-[0.98]"
                >
                  Start building
                  <ArrowUpRightIcon className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[8px] bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] hover:border-[#2575FC]/45 hover:text-[#1D68F5] text-[13.5px] font-semibold shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition-all duration-150 active:scale-[0.98]"
                >
                  View pricing
                  <ArrowDownIcon className="size-3.5 text-[#2575FC]" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-12 pt-5 border-t border-[#CBD5E1]/70 text-[12px] font-medium text-[#64748B]">
                No credit card required · Free plan available · Cancel anytime
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
