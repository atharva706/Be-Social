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
      {/* Crisp Sky-Blue Portal Hero Frame */}
      <div className="px-2.5 sm:px-4 lg:px-6 pt-3">
        <div className="relative overflow-hidden rounded-2xl border border-[#DBE7FA] home-portal-hero shadow-[0_8px_28px_rgba(37,117,252,0.06)]">
          <div className="relative max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 pt-14 sm:pt-20 lg:pt-22 pb-8 sm:pb-10">
            <MountFade delay={0}>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full home-portal-pill text-[11px] font-semibold uppercase tracking-[0.06em] text-white shadow-[0_2px_8px_rgba(37,99,235,0.28)]">
                The all-in-one AI social assistant
              </span>
            </MountFade>

            <MountFade delay={0.05}>
              <h1 className="mt-5 font-display text-[2.35rem] sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.03em] leading-[1.08] max-w-3xl">
                <span className="block text-[#0F172A]">Elevate your reach</span>
                <span className="block text-[#2575FC]">with Be Social.</span>
              </h1>
            </MountFade>

            <MountFade delay={0.1}>
              <p className="mt-5 text-[15px] sm:text-base text-[#475569] max-w-lg leading-[1.65]">
                The AI-powered social workspace helping creators and teams grow their audience.
                Compose posts, generate visuals, and schedule across every channel.
              </p>
            </MountFade>

            <MountFade delay={0.15}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[8px] bg-[#2575FC] hover:bg-[#1A63E0] text-white text-[13.5px] font-semibold shadow-[0_4px_12px_rgba(37,117,252,0.28)] transition-all duration-150 active:scale-[0.98]"
                >
                  Start building
                  <ArrowUpRightIcon className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[8px] bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] hover:border-[#2575FC]/45 hover:text-[#1D68F5] text-[13.5px] font-semibold shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition-all duration-150 active:scale-[0.98]"
                >
                  Explore features
                  <ArrowDownIcon className="size-3.5 text-[#2575FC]" aria-hidden="true" />
                </a>
              </div>
            </MountFade>

            {/* Bottom architectural hairline bar */}
            <MountFade delay={0.2}>
              <div className="mt-14 sm:mt-18 pt-5 border-t border-[#CBD5E1]/70 flex flex-wrap items-center justify-between gap-4 text-[12px] font-medium text-[#64748B]">
                <span>AI Publishing Studio · LinkedIn, X, Instagram &amp; Facebook</span>
                <a
                  href="#workspace-preview"
                  className="inline-flex items-center gap-1.5 text-[#1D68F5] hover:text-[#0F172A] transition-colors font-semibold"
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
      <div id="workspace-preview" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-16 sm:pb-20">
        <Reveal>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Works seamlessly across channels
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {PLATFORMS.map((platform) => (
                <div
                  key={platform.id}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-medium text-[#334155]"
                >
                  <platform.icon className="size-3.5 text-[#2575FC]" aria-hidden="true" />
                  <span>{platform.name}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white shadow-[0_18px_46px_rgba(15,23,42,0.08)]">
            {/* Browser chrome */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-[#CBD5E1]" />
                <span className="size-2.5 rounded-full bg-[#CBD5E1]" />
                <span className="size-2.5 rounded-full bg-[#CBD5E1]" />
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3.5 py-1 rounded-md bg-white border border-[#E2E8F0] text-[11px] font-medium text-[#64748B]">
                app.be-social.io/dashboard
              </div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#1D68F5]">
                <span className="size-2 rounded-full bg-[#10B981]" />
                Live Insights
              </div>
            </div>

            {/* Preview body */}
            <div className="p-4 sm:p-6 lg:p-7 bg-[#F8FAFC]">
              {/* KPI row — styled with multi-hue portal accent dots matching reference dashboard */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5">
                {PREVIEW_STATS.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className="rounded-xl p-4 bg-white border border-[#E2E8F0] text-left shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        aria-hidden="true"
                        className={[
                          "size-2.5 rounded-full",
                          idx === 0
                            ? "bg-[#2575FC] ring-4 ring-[#DBEAFE]"
                            : idx === 1
                            ? "bg-[#F59E0B] ring-4 ring-[#FEF3C7]"
                            : idx === 2
                            ? "bg-[#EC4899] ring-4 ring-[#FCE7F3]"
                            : "bg-[#10B981] ring-4 ring-[#D1FAE5]",
                        ].join(" ")}
                      />
                    </div>
                    <div className="text-xs font-medium text-[#64748B]">{stat.label}</div>
                    <div className="mt-1 flex items-baseline justify-between gap-2">
                      <span className="font-display text-2xl font-bold text-[#0F172A] tabular-nums">
                        {stat.value}
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-[#2575FC]">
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
                <div className="lg:col-span-2 rounded-xl bg-white border border-[#E2E8F0] p-4 sm:p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <BarChart3Icon className="size-4 text-[#2575FC]" aria-hidden="true" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                          Weekly Cadence
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1D68F5]">
                        <ClockIcon className="size-3" aria-hidden="true" />
                        Peak: Thu 9 AM
                      </span>
                    </div>

                    {/* Mini bar chart */}
                    <div className="h-24 flex items-end gap-2 pt-2 pb-1">
                      {WEEKLY_CADENCE.map((bar) => (
                        <div key={bar.day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                          <div className="w-full bg-[#EFF6FF] rounded-md h-full flex items-end overflow-hidden">
                            <div
                              className="w-full rounded-md bg-gradient-to-t from-[#2575FC] to-[#38BDF8]"
                              style={{ height: bar.height }}
                              title={`${bar.day}: ${bar.posts} posts`}
                            />
                          </div>
                          <span className="text-[10px] font-medium text-[#64748B]">
                            {bar.day}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Channel distribution */}
                  <div className="pt-3 border-t border-[#E2E8F0] space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Channel Mix
                    </div>
                    {CHANNEL_INSIGHTS.map((ch) => (
                      <div key={ch.name} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#0F172A]">{ch.name}</span>
                          <span className="text-[#64748B] tabular-nums">
                            {ch.share}% · {ch.count}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#EFF6FF] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#2575FC]"
                            style={{ width: `${ch.share}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Activity feed */}
                <div className="lg:col-span-3 rounded-xl bg-white border border-[#E2E8F0] p-4 sm:p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="flex items-center gap-2">
                        <CalendarClockIcon className="size-4 text-[#2575FC]" aria-hidden="true" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                          Recent Activity
                        </span>
                      </div>
                      <span className="text-xs font-medium text-[#64748B]">
                        Automated queue
                      </span>
                    </div>

                    <div className="divide-y divide-[#E2E8F0]">
                      {PREVIEW_ACTIVITY.map((item) => (
                        <div
                          key={item.title}
                          className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <CheckCircle2Icon
                              className="size-4 shrink-0 text-[#2575FC]"
                              aria-hidden="true"
                            />
                            <span className="text-sm text-[#0F172A] font-medium truncate">
                              {item.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 shrink-0 pl-6 sm:pl-0">
                            <span
                              className={[
                                "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                                item.tone === "primary"
                                  ? "bg-[#EFF6FF] text-[#1D68F5]"
                                  : item.tone === "success"
                                  ? "bg-[#ECFDF5] text-[#059669]"
                                  : "bg-[#F1F5F9] text-[#475569]",
                              ].join(" ")}
                            >
                              {item.status}
                            </span>
                            <span className="text-xs text-[#64748B] tabular-nums">
                              {item.time}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick insight callout */}
                  <div className="mt-4 pt-3.5 border-t border-[#E2E8F0] rounded-lg bg-[#EFF6FF]/60 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#334155]">
                      <strong className="font-semibold text-[#0F172A]">Insight:</strong>{" "}
                      Posts published between 8:30–10:00 AM averaged 2.1x higher consistency this month.
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#2575FC] text-white px-2.5 py-0.5 text-[11px] font-semibold">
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
