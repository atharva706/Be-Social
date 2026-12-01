import { Link } from "react-router-dom";
import {
  ArrowRightIcon,
  BarChart3Icon,
  CalendarClockIcon,
  CheckCircle2Icon,
  ClockIcon,
  SparklesIcon,
  TrendingUpIcon,
} from "lucide-react";
import { PLATFORMS } from "../assets/assets";
import { Badge } from "./ui/Badge";
import { buttonClasses } from "./ui/Button";
import { MountFade } from "./ui/Motion";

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
    tone: "accent" as const,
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
    <section className="relative overflow-hidden border-b border-[var(--ds-border-subtle)] bg-[var(--ds-bg-canvas)]">
      {/* Subtle architectural grid — dark theme only */}
      <div
        aria-hidden="true"
        className="hidden dark:block absolute inset-0 pointer-events-none opacity-35 bg-[linear-gradient(to_right,var(--ds-border-subtle)_1px,transparent_1px),linear-gradient(to_bottom,var(--ds-border-subtle)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_55%,transparent_100%)]"
      />

      {/* Restrained ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[440px] pointer-events-none bg-[radial-gradient(ellipse_at_center,var(--ds-primary-soft)_0%,transparent_70%)]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12 text-center">
        <MountFade delay={0}>
          <Badge variant="primary" className="mb-6">
            <SparklesIcon className="size-3.5" aria-hidden="true" />
            Be Social · AI-Powered Publishing
          </Badge>
        </MountFade>

        <MountFade delay={0.05}>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[var(--ds-text-primary)] leading-[1.08] max-w-4xl mx-auto">
            Schedule smarter.{" "}
            <span className="text-[var(--ds-primary-text)]">Grow faster.</span>
          </h1>
        </MountFade>

        <MountFade delay={0.1}>
          <p className="mt-6 text-base sm:text-lg text-[var(--ds-text-secondary)] max-w-2xl mx-auto leading-relaxed">
            Be Social lets you draft, schedule, and publish across every social channel from one
            calm workspace—backed by AI copywriting, visual generation, and live cadence insights.
          </p>
        </MountFade>

        <MountFade delay={0.14}>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/signup"
              className={buttonClasses({
                variant: "primary",
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              Start for free
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </Link>
            <a
              href="#how-it-works"
              className={buttonClasses({
                variant: "secondary",
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              See how it works
            </a>
          </div>
          <p className="mt-4 text-xs font-medium text-[var(--ds-text-muted)]">
            No credit card required · Free plan available · Cancel anytime
          </p>
        </MountFade>

        {/* Supported platforms bar */}
        <MountFade delay={0.18}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-[var(--ds-text-muted)]">
            <span className="uppercase tracking-wider text-[11px]">Works seamlessly with</span>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {PLATFORMS.map((platform) => (
                <div
                  key={platform.id}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--ds-bg-surface)] border border-[var(--ds-border-subtle)] text-[var(--ds-text-secondary)] shadow-[var(--ds-shadow-sm)]"
                >
                  <platform.icon className="size-3.5 text-[var(--ds-text-primary)]" aria-hidden="true" />
                  <span>{platform.name}</span>
                </div>
              ))}
            </div>
          </div>
        </MountFade>
      </div>

      {/* Product workspace preview with insights */}
      <MountFade delay={0.22} className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-t-2xl overflow-hidden border border-b-0 border-[var(--ds-border-subtle)] bg-[var(--ds-bg-surface)] shadow-[var(--ds-shadow-lg)]">
          {/* Browser chrome */}
          <div className="flex items-center justify-between px-4 py-3 bg-[var(--ds-bg-surface-muted)] border-b border-[var(--ds-border-subtle)]">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-rose-400/80" />
              <span className="size-2.5 rounded-full bg-amber-400/80" />
              <span className="size-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--ds-bg-surface)] border border-[var(--ds-border-subtle)] text-[11px] font-medium text-[var(--ds-text-muted)]">
              app.besocial.io/dashboard
            </div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--ds-accent)]">
              <span className="size-1.5 rounded-full bg-[var(--ds-accent)]" />
              Live Insights
            </div>
          </div>

          {/* Preview body */}
          <div className="p-4 sm:p-6 lg:p-8 bg-[var(--ds-bg-canvas)]">
            {/* KPI row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5">
              {PREVIEW_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl p-4 bg-[var(--ds-bg-surface)] border border-[var(--ds-border-subtle)] text-left shadow-[var(--ds-shadow-sm)]"
                >
                  <div className="text-xs font-medium text-[var(--ds-text-muted)]">{stat.label}</div>
                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <span className="font-display text-2xl font-bold text-[var(--ds-text-primary)] tabular-nums">
                      {stat.value}
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ds-accent)]">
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
              <div className="lg:col-span-2 rounded-xl bg-[var(--ds-bg-surface)] border border-[var(--ds-border-subtle)] p-4 sm:p-5 shadow-[var(--ds-shadow-sm)] flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <BarChart3Icon className="size-4 text-[var(--ds-primary-text)]" aria-hidden="true" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ds-text-muted)]">
                        Weekly Cadence
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ds-accent)]">
                      <ClockIcon className="size-3" aria-hidden="true" />
                      Peak: Thu 9 AM
                    </span>
                  </div>

                  {/* Mini bar chart */}
                  <div className="h-24 flex items-end gap-2 pt-2 pb-1">
                    {WEEKLY_CADENCE.map((bar) => (
                      <div key={bar.day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                        <div className="w-full bg-[var(--ds-bg-surface-muted)] rounded-md h-full flex items-end overflow-hidden">
                          <div
                            className="w-full rounded-md bg-[var(--ds-primary)] opacity-85"
                            style={{ height: bar.height }}
                            title={`${bar.day}: ${bar.posts} posts`}
                          />
                        </div>
                        <span className="text-[10px] font-medium text-[var(--ds-text-muted)]">
                          {bar.day}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Channel distribution */}
                <div className="pt-3 border-t border-[var(--ds-border-subtle)] space-y-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ds-text-muted)]">
                    Channel Mix
                  </div>
                  {CHANNEL_INSIGHTS.map((ch) => (
                    <div key={ch.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[var(--ds-text-secondary)]">{ch.name}</span>
                        <span className="text-[var(--ds-text-muted)] tabular-nums">
                          {ch.share}% · {ch.count}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[var(--ds-bg-surface-muted)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--ds-accent)]"
                          style={{ width: `${ch.share}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity feed */}
              <div className="lg:col-span-3 rounded-xl bg-[var(--ds-bg-surface)] border border-[var(--ds-border-subtle)] p-4 sm:p-5 shadow-[var(--ds-shadow-sm)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="flex items-center gap-2">
                      <CalendarClockIcon className="size-4 text-[var(--ds-primary-text)]" aria-hidden="true" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ds-text-muted)]">
                        Recent Activity
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[var(--ds-text-muted)]">
                      Automated queue
                    </span>
                  </div>

                  <div className="divide-y divide-[var(--ds-border-subtle)]">
                    {PREVIEW_ACTIVITY.map((item) => (
                      <div
                        key={item.title}
                        className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <CheckCircle2Icon
                            className="size-4 shrink-0 text-[var(--ds-primary-text)]"
                            aria-hidden="true"
                          />
                          <span className="text-sm text-[var(--ds-text-primary)] truncate">
                            {item.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 shrink-0 pl-6 sm:pl-0">
                          <Badge variant={item.tone}>{item.status}</Badge>
                          <span className="text-xs text-[var(--ds-text-muted)] tabular-nums">
                            {item.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick insight callout */}
                <div className="mt-4 pt-3.5 border-t border-[var(--ds-border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-[var(--ds-text-secondary)]">
                    <strong className="font-semibold text-[var(--ds-text-primary)]">Insight:</strong>{" "}
                    Posts published between 8:30–10:00 AM averaged 2.1x higher consistency this month.
                  </span>
                  <Badge variant="accent">AI Recommended</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MountFade>
    </section>
  );
}
