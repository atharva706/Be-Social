import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ActivityIcon,
  CalendarPlusIcon,
  CheckCircleIcon,
  ClockIcon,
  RefreshCwIcon,
  SendIcon,
  Share2Icon,
  TrendingUpIcon,
  Wand2Icon,
} from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Badge } from "../Components/ui/Badge";
import { Button, buttonClasses } from "../Components/ui/Button";
import { Card } from "../Components/ui/Card";
import { EmptyState } from "../Components/ui/EmptyState";
import { Skeleton } from "../Components/ui/Skeleton";

interface DashboardPost {
  status?: string;
}

interface DashboardAccount {
  status?: string;
}

interface DashboardActivity {
  _id?: string;
  actionType?: string;
  description?: string;
  createdAt: string;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function Dashboard() {
  const { isLoading: authLoading, isAuthenticated, user } = useAuth();
  const [stats, setStats] = useState({
    scheduled: 0,
    published: 0,
    connectedAccounts: 0,
  });
  const [activities, setActivities] = useState<DashboardActivity[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const statCards = [
    {
      label: "Scheduled Posts",
      value: stats.scheduled,
      icon: ClockIcon,
      trend: "In queue",
    },
    {
      label: "Published Posts",
      value: stats.published,
      icon: CheckCircleIcon,
      trend: "All time",
    },
    {
      label: "Connected Accounts",
      value: stats.connectedAccounts,
      icon: Share2Icon,
      trend: "Active",
    },
  ];

  const loadDashboard = useCallback(async () => {
    try {
      const [postRes, accountRes, activityRes] = await Promise.all([
        api.get("/api/posts"),
        api.get("/api/accounts"),
        api.get("/api/activity"),
      ]);
      const posts: DashboardPost[] = Array.isArray(postRes.data) ? postRes.data : [];
      const accounts: DashboardAccount[] = Array.isArray(accountRes.data) ? accountRes.data : [];

      setStats({
        scheduled: posts.filter((p) => p.status === "scheduled").length,
        published: posts.filter((p) => p.status === "published").length,
        connectedAccounts: accounts.filter((a) => a.status === "connected").length,
      });
      setActivities(Array.isArray(activityRes.data) ? activityRes.data : []);
      setFetchError(null);
    } catch (error: unknown) {
      console.log(error);
      setFetchError("Unable to load dashboard insights right now.");
    } finally {
      setLoadingData(false);
    }
  }, []);

  const handleRetry = () => {
    setLoadingData(true);
    setFetchError(null);
    void loadDashboard();
  };

  useEffect(() => {
    if (authLoading || !isAuthenticated) return;
    let cancelled = false;
    const run = async () => {
      if (!cancelled) {
        await loadDashboard();
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [authLoading, isAuthenticated, loadDashboard]);

  const firstName = user?.name?.trim().split(/\s+/)[0];

  return (
    <div className="space-y-8">
      {/* Welcome Bar */}
      <div className="relative overflow-hidden rounded-2xl home-stone-gradient border border-[var(--ds-border-subtle)] p-6 sm:p-7">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none home-grain-overlay" />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--ds-text-primary)]">
              {getGreeting()}
              {firstName ? (
                <span className="text-[var(--ds-text-display-muted)]">, {firstName}</span>
              ) : (
                ""
              )}
            </h2>
            <p className="text-[var(--ds-text-secondary)] text-sm mt-1">
              Here&apos;s what is happening across your connected social channels today.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/ai-composer"
              className={buttonClasses({ variant: "secondary", size: "sm" })}
            >
              <Wand2Icon className="size-4 text-[var(--ds-primary-text)]" aria-hidden="true" />
              AI Composer
            </Link>
            <Link
              to="/schedule"
              className={buttonClasses({ variant: "primary", size: "sm" })}
            >
              <CalendarPlusIcon className="size-4" aria-hidden="true" />
              Schedule Post
            </Link>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {loadingData
          ? Array.from({ length: 3 }).map((_, idx) => (
              <Card key={idx} className="space-y-4">
                <div className="flex items-center justify-between">
                  <Skeleton className="size-10 rounded-lg" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-8 w-16" />
                  <Skeleton className="h-4 w-28" />
                </div>
              </Card>
            ))
          : statCards.map((card, idx) => (
              <Card key={card.label} interactive className="flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <div
                    className={[
                      "size-10 rounded-[10px] flex items-center justify-center",
                      idx === 0
                        ? "bg-[#EFF6FF] text-[#2575FC] dark:bg-blue-500/15 dark:text-blue-400"
                        : idx === 1
                        ? "bg-[#D1FAE5] text-[#059669] dark:bg-emerald-500/15 dark:text-emerald-400"
                        : "bg-[#FEF3C7] text-[#D97706] dark:bg-amber-500/15 dark:text-amber-400",
                    ].join(" ")}
                  >
                    <card.icon className="size-5" aria-hidden="true" />
                  </div>
                  <Badge variant="neutral">
                    <TrendingUpIcon className="size-3 text-[var(--ds-primary-text)]" aria-hidden="true" />
                    {card.trend}
                  </Badge>
                </div>

                <div>
                  <div className="font-display text-3xl font-bold tracking-tight text-[var(--ds-text-primary)] tabular-nums">
                    {card.value}
                  </div>
                  <p className="text-sm text-[var(--ds-text-muted)] mt-0.5">{card.label}</p>
                </div>
              </Card>
            ))}
      </div>

      {/* Activity Feed */}
      <Card padding="none" className="overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--ds-border-subtle)]">
          <div className="flex items-center gap-2.5">
            <ActivityIcon className="size-4 text-[var(--ds-primary-text)]" aria-hidden="true" />
            <h3 className="font-display text-base font-semibold text-[var(--ds-text-primary)]">
              Recent Activity
            </h3>
          </div>
          <Badge variant="neutral">{activities.length} events</Badge>
        </div>

        {loadingData ? (
          <div className="divide-y divide-[var(--ds-border-subtle)]">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="flex items-center gap-4 px-6 py-4">
                <Skeleton className="size-9 rounded-xl shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : fetchError ? (
          <EmptyState
            icon={<ActivityIcon className="size-6" aria-hidden="true" />}
            title="Could not load activity"
            description={fetchError}
            action={
              <Button variant="secondary" size="sm" onClick={handleRetry}>
                <RefreshCwIcon className="size-3.5" aria-hidden="true" />
                Retry
              </Button>
            }
          />
        ) : activities.length === 0 ? (
          <EmptyState
            icon={<ActivityIcon className="size-6" aria-hidden="true" />}
            title="No activity yet"
            description="Connect your social accounts and schedule a post to start seeing live events here."
            action={
              <Link
                to="/schedule"
                className={buttonClasses({ variant: "primary", size: "sm" })}
              >
                Create your first post
              </Link>
            }
          />
        ) : (
          <div className="divide-y divide-[var(--ds-border-subtle)]">
            {activities.map((act, idx) => (
              <div
                key={act._id || idx}
                className="flex items-start gap-4 px-6 py-4 hover:bg-[var(--ds-bg-surface-muted)]/50 transition-colors"
              >
                <div className="size-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text)]">
                  <SendIcon className="size-4" aria-hidden="true" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <Badge variant="success">Published</Badge>
                    <span className="text-xs text-[var(--ds-text-muted)] shrink-0 tabular-nums">
                      {new Date(act.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--ds-text-secondary)] leading-relaxed">
                    {act.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

export default Dashboard;
