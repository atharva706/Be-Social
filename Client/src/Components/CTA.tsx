import { Link } from "react-router-dom";
import { ArrowDownIcon, ArrowUpRightIcon } from "lucide-react";
import { Reveal } from "./ui/Motion";

export default function CTA() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="px-2.5 sm:px-4 lg:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl sm:rounded-[22px] home-stone-gradient">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none home-grain-overlay" />

            <div className="relative max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-22">
              <p className="text-[13px] font-medium text-[#60615B] tracking-[-0.01em] mb-4">
                Ready to publish smarter?
              </p>

              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06] max-w-2xl">
                <span className="block text-[#1D2124]">Automate your social media</span>
                <span className="block text-[#60615B]">with BeSocial.</span>
              </h2>

              <p className="mt-5 text-[15px] sm:text-base text-[#6F6F6F] max-w-xl leading-relaxed">
                Join creators and teams who rely on Be Social to draft better posts, stay on
                schedule, and grow their audience without the daily scramble.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[10px] bg-[#5448C7] hover:bg-[#463AB6] text-white text-[13.5px] font-medium shadow-[0_2px_10px_rgba(84,72,199,0.22)] transition-all duration-150 active:scale-[0.98]"
                >
                  Start building
                  <ArrowUpRightIcon className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[10px] bg-[#FDFDFD] hover:bg-white text-[#1D2124] border border-[#1D2124]/8 text-[13.5px] font-medium shadow-[0_1px_2px_rgba(29,33,36,0.05)] transition-all duration-150 active:scale-[0.98]"
                >
                  View pricing
                  <ArrowDownIcon className="size-3.5 text-[#545652]" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-12 pt-5 border-t border-[#1D2124]/10 text-[11.5px] font-medium text-[#6F6F6F]">
                No credit card required · Free plan available · Cancel anytime
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
