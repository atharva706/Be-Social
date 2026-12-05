import { Link } from "react-router-dom";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BarChart3Icon,
  CalendarClockIcon,
  CheckCircle2Icon,
  ClockIcon,
  TrendingUpIcon,
} from "lucide-react";
import { PLATFORMS } from "../assets/assets";
import { MountFade, Reveal } from "./ui/Motion";

const PREVIEW_STATS = [
  { label: "Scheduled Posts", value: "12", meta: "+3 this week" },
  { label: "Published", value: "48", meta: "99.4% on time" },
  { label: "Connected Accounts", value: "4", meta: "All synced" },
  { label: "Time Saved", value: "6.5h", meta: "This month" },
];

const PREVIEW_ACTIVITY = [
  {
    title: "Product launch thread published to LinkedIn & X",
    status: "Published",
    time: "2m ago",
    tone: "success" as const,
  },
  {
    title: "AI Composer generated 3 caption variants with visuals",
    status: "Ready",
    time: "18m ago",
    tone: "primary" as const,
  },
  {
    title: "Weekly developer digest queued for tomorrow at 9:00 AM",
    status: "Scheduled",
    time: "1h ago",
    tone: "neutral" as const,
  },
];

const WEEKLY_CADENCE = [
  { day: "Mon", posts: 3, height: "48%" },
  { day: "Tue", posts: 5, height: "82%" },
  { day: "Wed", posts: 4, height: "64%" },
  { day: "Thu", posts: 6, height: "96%" },
  { day: "Fri", posts: 4, height: "68%" },
  { day: "Sat", posts: 2, height: "34%" },
  { day: "Sun", posts: 3, height: "50%" },
];

const CHANNEL_INSIGHTS = [
  { name: "LinkedIn", share: 42, count: "20 posts" },
  { name: "Instagram", share: 28, count: "13 posts" },
  { name: "Twitter / X", share: 20, count: "10 posts" },
  { name: "Facebook", share: 10, count: "5 posts" },
];

export default function Hero() {
  return (
    <section className="bg-white">
      {/* Editorial Warm-Stone Sunlit Hero Frame */}
      <div className="px-2.5 sm:px-4 lg:px-6 pt-1">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-[22px] home-stone-gradient">
          {/* Tactile matte grain overlay */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none home-grain-overlay" />

          <div className="relative max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 pt-16 sm:pt-24 lg:pt-28 pb-8 sm:pb-10">
            <MountFade delay={0}>
              <p className="text-[13px] sm:text-sm font-medium text-[#60615B] tracking-[-0.01em]">
                The all-in-one AI social assistant
              </p>
            </MountFade>

            <MountFade delay={0.05}>
              <h1 className="mt-4 font-display text-[2.5rem] sm:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.035em] leading-[1.04] max-w-3xl">
                <span className="block text-[#1D2124]">Elevate your reach</span>
                <span className="block text-[#60615B]">with BeSocial.</span>
              </h1>
            </MountFade>

            <MountFade delay={0.1}>
              <p className="mt-6 text-[15px] sm:text-base text-[#6F6F6F] max-w-lg leading-[1.6]">
                The AI-powered social workspace helping creators and teams grow their audience.
                Compose posts, generate visuals, and schedule across every channel.
              </p>
            </MountFade>

            <MountFade delay={0.15}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[10px] bg-[#5448C7] hover:bg-[#463AB6] text-white text-[13.5px] font-medium shadow-[0_2px_10px_rgba(84,72,199,0.24)] transition-all duration-150 active:scale-[0.98]"
                >
                  Start building
                  <ArrowUpRightIcon className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[10px] bg-[#FDFDFD] hover:bg-white text-[#1D2124] border border-[#1D2124]/8 text-[13.5px] font-medium shadow-[0_1px_2px_rgba(29,33,36,0.05)] transition-all duration-150 active:scale-[0.98]"
                >
                  Explore features
                  <ArrowDownIcon className="size-3.5 text-[#545652]" aria-hidden="true" />
                </a>
              </div>
            </MountFade>

            {/* Bottom architectural hairline bar */}
            <MountFade delay={0.2}>
              <div className="mt-16 sm:mt-24 pt-5 border-t border-[#1D2124]/10 flex flex-wrap items-center justify-between gap-4 text-[11.5px] font-medium text-[#6F6F6F]">
                <span>AI Publishing Studio · LinkedIn, X, Instagram &amp; Facebook</span>
                <a
                  href="#workspace-preview"
                  className="inline-flex items-center gap-1.5 text-[#6F6F6F] hover:text-[#1D2124] transition-colors"
                >
                  Scroll to explore
                  <ArrowDownIcon className="size-3" aria-hidden="true" />
                </a>
              </div>
            </MountFade>
          </div>
        </div>
      </div>

      {/* Supported Platforms + Workspace Preview */}
      <div id="workspace-preview" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-16 sm:pb-20">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-medium uppercase tracking-wider text-[#6F6F6F]">
              Works seamlessly across channels
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {PLATFORMS.map((platform) => (
                <div
                  key={platform.id}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[10px] bg-[#F4F3F0] border border-[#1D2124]/8 text-xs font-medium text-[#545652]"
                >
                  <platform.icon className="size-3.5 text-[#1D2124]" aria-hidden="true" />
                  <span>{platform.name}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="rounded-2xl overflow-hidden border border-[#1D2124]/10 bg-[#FDFDFD] shadow-[0_20px_50px_rgba(29,33,36,0.08)]">
            {/* Browser chrome */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#ECEBE7]/80 border-b border-[#1D2124]/10">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-[#1D2124]/20" />
                <span className="size-2.5 rounded-full bg-[#1D2124]/20" />
                <span className="size-2.5 rounded-full bg-[#1D2124]/20" />
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-[#1D2124]/8 text-[11px] font-medium text-[#6F6F6F]">
                app.besocial.io/dashboard
              </div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#5448C7]">
                <span className="size-1.5 rounded-full bg-[#5448C7]" />
                Live Insights
              </div>
            </div>

            {/* Preview body */}
            <div className="p-4 sm:p-6 lg:p-8 bg-[#F4F3F0]/60">
              {/* KPI row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5">
                {PREVIEW_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl p-4 bg-[#FDFDFD] border border-[#1D2124]/8 text-left shadow-[0_1px_2px_rgba(29,33,36,0.04)]"
                  >
                    <div className="text-xs font-medium text-[#6F6F6F]">{stat.label}</div>
                    <div className="mt-1.5 flex items-baseline justify-between gap-2">
                      <span className="font-display text-2xl font-bold text-[#1D2124] tabular-nums">
                        {stat.value}
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-[#5448C7]">
                        <TrendingUpIcon className="size-3" aria-hidden="true" />
                        {stat.meta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Insights + Activity split */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 text-left">
                {/* Weekly Cadence & Channel Insights */}
                <div className="lg:col-span-2 rounded-xl bg-[#FDFDFD] border border-[#1D2124]/8 p-4 sm:p-5 shadow-[0_1px_2px_rgba(29,33,36,0.04)] flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <BarChart3Icon className="size-4 text-[#5448C7]" aria-hidden="true" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#6F6F6F]">
                          Weekly Cadence
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5448C7]">
                        <ClockIcon className="size-3" aria-hidden="true" />
                        Peak: Thu 9 AM
                      </span>
                    </div>

                    {/* Mini bar chart */}
                    <div className="h-24 flex items-end gap-2 pt-2 pb-1">
                      {WEEKLY_CADENCE.map((bar) => (
                        <div key={bar.day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                          <div className="w-full bg-[#ECEBE7] rounded-md h-full flex items-end overflow-hidden">
                            <div
                              className="w-full rounded-md bg-[#5448C7] opacity-90"
                              style={{ height: bar.height }}
                              title={`${bar.day}: ${bar.posts} posts`}
                            />
                          </div>
                          <span className="text-[10px] font-medium text-[#6F6F6F]">
                            {bar.day}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Channel distribution */}
                  <div className="pt-3 border-t border-[#1D2124]/10 space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6F6F6F]">
                      Channel Mix
                    </div>
                    {CHANNEL_INSIGHTS.map((ch) => (
                      <div key={ch.name} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#1D2124]">{ch.name}</span>
                          <span className="text-[#6F6F6F] tabular-nums">
                            {ch.share}% · {ch.count}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#ECEBE7] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#5448C7]"
                            style={{ width: `${ch.share}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Activity feed */}
                <div className="lg:col-span-3 rounded-xl bg-[#FDFDFD] border border-[#1D2124]/8 p-4 sm:p-5 shadow-[0_1px_2px_rgba(29,33,36,0.04)] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="flex items-center gap-2">
                        <CalendarClockIcon className="size-4 text-[#5448C7]" aria-hidden="true" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#6F6F6F]">
                          Recent Activity
                        </span>
                      </div>
                      <span className="text-xs font-medium text-[#6F6F6F]">
                        Automated queue
                      </span>
                    </div>

                    <div className="divide-y divide-[#1D2124]/10">
                      {PREVIEW_ACTIVITY.map((item) => (
                        <div
                          key={item.title}
                          className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <CheckCircle2Icon
                              className="size-4 shrink-0 text-[#5448C7]"
                              aria-hidden="true"
                            />
                            <span className="text-sm text-[#1D2124] truncate">
                              {item.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 shrink-0 pl-6 sm:pl-0">
                            <span
                              className={[
                                "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                                item.tone === "primary"
                                  ? "bg-[#5448C7]/10 text-[#5448C7]"
                                  : item.tone === "success"
                                  ? "bg-[#16805A]/10 text-[#16805A]"
                                  : "bg-[#ECEBE7] text-[#545652]",
                              ].join(" ")}
                            >
                              {item.status}
                            </span>
                            <span className="text-xs text-[#6F6F6F] tabular-nums">
                              {item.time}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick insight callout */}
                  <div className="mt-4 pt-3.5 border-t border-[#1D2124]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#545652]">
                      <strong className="font-semibold text-[#1D2124]">Insight:</strong>{" "}
                      Posts published between 8:30–10:00 AM averaged 2.1x higher consistency this month.
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#5448C7]/10 text-[#5448C7] px-2.5 py-0.5 text-[11px] font-medium">
                      AI Recommended
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
