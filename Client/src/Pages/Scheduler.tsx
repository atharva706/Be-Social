import React, { useCallback, useEffect, useState } from "react";
import { PLATFORMS } from "../assets/assets";
import {
  ArrowRightIcon,
  CalendarDaysIcon,
  CalendarIcon,
  ClockIcon,
  ImagePlusIcon,
  SendIcon,
  XIcon,
} from "lucide-react";
import api from "../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { Badge } from "../Components/ui/Badge";
import { Button } from "../Components/ui/Button";
import { Card } from "../Components/ui/Card";
import { EmptyState } from "../Components/ui/EmptyState";
import { Input } from "../Components/ui/Input";
import { Skeleton } from "../Components/ui/Skeleton";

interface ScheduledPost {
  _id: string;
  content: string;
  platforms: string[];
  mediaType?: "image" | "video";
  scheduledFor: string;
  status: string;
  errorMessage?: string;
  updatedAt: string;
}

const getErrorMsg = (error: unknown, fallback: string) => {
  if (typeof error === "object" && error !== null) {
    const err = error as { response?: { data?: { message?: string } }; message?: string };
    return err.response?.data?.message || err.message || fallback;
  }
  return fallback;
};

const Scheduler = () => {
  const { isLoading: authLoading, isAuthenticated } = useAuth();
  const [posts, setPosts] = useState<ScheduledPost[]>([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [content, setContent] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [mediaPreviewUrl, setMediaPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!mediaFile) return;
    const url = URL.createObjectURL(mediaFile);
    const frame = window.requestAnimationFrame(() => setMediaPreviewUrl(url));
    return () => {
      window.cancelAnimationFrame(frame);
      URL.revokeObjectURL(url);
      setMediaPreviewUrl(null);
    };
  }, [mediaFile]);

  const fetchPosts = useCallback(async () => {
    try {
      const { data } = await api.get("/api/posts");
      setPosts(data);
    } catch (error: unknown) {
      toast.error(getErrorMsg(error, "Failed to load posts"));
    } finally {
      setInitialLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authLoading || !isAuthenticated) return;
    let cancelled = false;

    const loadInitial = async () => {
      try {
        const { data } = await api.get("/api/posts");
        if (!cancelled) {
          setPosts(data);
        }
      } catch (error: unknown) {
        if (!cancelled) {
          toast.error(getErrorMsg(error, "Failed to load posts"));
        }
      } finally {
        if (!cancelled) {
          setInitialLoading(false);
        }
      }
    };

    void loadInitial();
    const interval = setInterval(() => void fetchPosts(), 10000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [authLoading, isAuthenticated, fetchPosts]);

  const scheduled = posts.filter(
    (p) => p.status === "scheduled" || p.status === "publishing",
  );
  const published = posts.filter(
    (p) => p.status === "published" || p.status === "failed",
  );

  const togglePlatform = (id: string) =>
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );

  const handleSchedule = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedPlatforms.length === 0) {
      toast.error("Select at least one platform");
      return;
    }
    if (!scheduledDate || !scheduledTime) {
      toast.error("Select date and time");
      return;
    }

    if (selectedPlatforms.includes("instagram") && !mediaFile) {
      toast.error("Instagram requires an image or video");
      return;
    }

    const parsedDate = new Date(`${scheduledDate}T${scheduledTime}`);
    if (isNaN(parsedDate.getTime())) {
      toast.error("Invalid date or time");
      return;
    }
    const scheduledFor = parsedDate.toISOString();

    const formData = new FormData();
    formData.append("content", content);
    formData.append("scheduledFor", scheduledFor);
    formData.append("status", "scheduled");
    formData.append("platforms", JSON.stringify(selectedPlatforms));

    if (mediaFile) formData.append("media", mediaFile);

    setLoading(true);

    try {
      await api.post("/api/posts", formData);

      toast.success("Post scheduled!");

      setContent("");
      setScheduledDate("");
      setScheduledTime("");
      setSelectedPlatforms([]);
      setMediaFile(null);
      await fetchPosts();
    } catch (error: unknown) {
      toast.error(getErrorMsg(error, "Failed to schedule post"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start">
      {/* Compose panel */}
      <div className="w-full lg:w-[440px] shrink-0">
        <Card>
          <div className="mb-5">
            <h2 className="font-display text-lg font-bold text-[var(--ds-text-primary)]">
              Compose Post
            </h2>
            <p className="text-xs text-[var(--ds-text-muted)] mt-0.5">
              Select target channels, write your post, and choose a publish time.
            </p>
          </div>

          <form onSubmit={handleSchedule} className="space-y-5">
            {/* Platforms */}
            <div>
              <span className="block text-xs font-semibold text-[var(--ds-text-muted)] uppercase tracking-wider mb-2.5">
                Platforms
              </span>
              <div className="flex flex-wrap gap-2">
                {PLATFORMS.map((p) => {
                  const active = selectedPlatforms.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      onClick={() => togglePlatform(p.id)}
                      type="button"
                      aria-pressed={active}
                      aria-label={p.name}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all duration-150 cursor-pointer ${
                        active
                          ? "bg-[var(--ds-primary-soft)] border-[var(--ds-primary-border)] text-[var(--ds-primary-text)]"
                          : "bg-[var(--ds-bg-surface)] border-[var(--ds-border-subtle)] text-[var(--ds-text-secondary)] hover:border-[var(--ds-border-strong)] hover:text-[var(--ds-text-primary)]"
                      }`}
                    >
                      <p.icon className="size-4 shrink-0" aria-hidden="true" />
                      <span>{p.name.split(" / ")[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="scheduler-content"
                  className="block text-xs font-semibold text-[var(--ds-text-muted)] uppercase tracking-wider"
                >
                  Content
                </label>
                <span
                  className={`text-xs font-medium tabular-nums ${
                    content.length > 270
                      ? "text-[var(--ds-primary-text)]"
                      : "text-[var(--ds-text-muted)]"
                  }`}
                >
                  {content.length}/280
                </span>
              </div>
              <textarea
                id="scheduler-content"
                required
                rows={5}
                placeholder="What would you like to share today?"
                className="w-full px-4 py-3 bg-[var(--ds-bg-surface-muted)] border border-[var(--ds-border-subtle)] rounded-xl text-[var(--ds-text-primary)] text-sm placeholder:text-[var(--ds-text-muted)] focus:outline-none focus:bg-[var(--ds-bg-surface)] focus:border-[var(--ds-primary)] focus:ring-2 focus:ring-[var(--ds-primary-soft)] transition-colors resize-none"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>

            {/* Media upload */}
            <div>
              <span className="block text-xs font-semibold text-[var(--ds-text-muted)] uppercase tracking-wider mb-2">
                Media (optional)
              </span>

              {mediaFile && mediaPreviewUrl ? (
                <div className="relative rounded-xl overflow-hidden border border-[var(--ds-border-subtle)] bg-[var(--ds-bg-surface-muted)]">
                  {mediaFile.type.startsWith("image/") ? (
                    <img
                      src={mediaPreviewUrl}
                      alt="Selected media preview"
                      className="w-full h-44 object-cover"
                    />
                  ) : (
                    <video
                      src={mediaPreviewUrl}
                      controls
                      className="w-full h-44 object-cover"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => setMediaFile(null)}
                    aria-label="Remove selected media"
                    className="absolute top-2.5 right-2.5 size-7 bg-black/70 hover:bg-black/90 text-white rounded-full flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <XIcon className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center gap-2 py-7 px-4 border-2 border-dashed border-[var(--ds-border-strong)] rounded-xl cursor-pointer hover:border-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)] transition-all group">
                  <ImagePlusIcon
                    className="size-5 text-[var(--ds-text-muted)] group-hover:text-[var(--ds-primary-text)] transition-colors"
                    aria-hidden="true"
                  />
                  <span className="text-xs sm:text-sm font-medium text-[var(--ds-text-secondary)] group-hover:text-[var(--ds-primary-text)] transition-colors">
                    Click to upload an image or video
                  </span>

                  <input
                    type="file"
                    accept="image/*,video/*"
                    className="hidden"
                    onChange={(e) =>
                      e.target.files?.[0] && setMediaFile(e.target.files[0])
                    }
                  />
                </label>
              )}
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Date"
                type="date"
                required
                icon={<CalendarIcon className="size-4" aria-hidden="true" />}
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
              />

              <Input
                label="Time"
                type="time"
                required
                icon={<ClockIcon className="size-4" aria-hidden="true" />}
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="w-full"
            >
              {loading ? (
                "Scheduling..."
              ) : (
                <>
                  Schedule Post
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </form>
        </Card>
      </div>

      {/* Queue Panels */}
      <div className="flex-1 flex flex-col gap-6 min-w-0 w-full">
        {/* Upcoming */}
        <Card padding="none" className="overflow-hidden">
          <div className="flex items-center gap-2.5 px-5 py-4 border-b border-[var(--ds-border-subtle)]">
            <CalendarDaysIcon
              className="size-4 text-[var(--ds-primary-text)]"
              aria-hidden="true"
            />
            <h3 className="font-display text-sm font-semibold text-[var(--ds-text-primary)]">
              Upcoming Queue
            </h3>
            <Badge variant="primary" className="ml-auto">
              {scheduled.length}
            </Badge>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-[var(--ds-border-subtle)]">
            {initialLoading ? (
              Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="px-5 py-4 space-y-2">
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-28" />
                  </div>
                  <Skeleton className="h-4 w-full" />
                </div>
              ))
            ) : scheduled.length === 0 ? (
              <EmptyState
                icon={<CalendarDaysIcon className="size-5" aria-hidden="true" />}
                title="No upcoming posts"
                description="Use the composer on the left to queue your next post."
              />
            ) : (
              scheduled.map((post) => (
                <div
                  key={post._id}
                  className="px-5 py-4 hover:bg-[var(--ds-bg-surface-muted)]/50 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex gap-2 items-center">
                      {post.platforms.map((pl: string) => {
                        const meta = PLATFORMS.find((p) => p.id === pl);
                        if (!meta) return null;
                        const Icon = meta.icon;
                        return (
                          <Icon
                            key={pl}
                            className="size-3.5 text-[var(--ds-text-secondary)]"
                            aria-label={meta.name}
                          />
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      {post.mediaType && (
                        <Badge variant="neutral" className="capitalize">
                          {post.mediaType}
                        </Badge>
                      )}
                      {post.status === "publishing" && (
                        <Badge variant="primary">Publishing</Badge>
                      )}
                      <span className="text-xs text-[var(--ds-text-muted)] tabular-nums">
                        {new Date(post.scheduledFor).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--ds-text-secondary)] line-clamp-2">
                    {post.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Published */}
        <Card padding="none" className="overflow-hidden">
          <div className="flex items-center gap-2.5 px-5 py-4 border-b border-[var(--ds-border-subtle)]">
            <SendIcon
              className="size-4 text-[var(--ds-primary-text)]"
              aria-hidden="true"
            />
            <h3 className="font-display text-sm font-semibold text-[var(--ds-text-primary)]">
              Published History
            </h3>
            <Badge variant="neutral" className="ml-auto">
              {published.length}
            </Badge>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-[var(--ds-border-subtle)]">
            {initialLoading ? (
              Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="px-5 py-4 space-y-2">
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-28" />
                  </div>
                  <Skeleton className="h-4 w-full" />
                </div>
              ))
            ) : published.length === 0 ? (
              <EmptyState
                icon={<SendIcon className="size-5" aria-hidden="true" />}
                title="No posts published yet"
                description="Published posts and timestamps will appear here once delivered."
              />
            ) : (
              published.map((post) => (
                <div
                  key={post._id}
                  className="px-5 py-4 hover:bg-[var(--ds-bg-surface-muted)]/50 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex gap-2 items-center">
                      {post.platforms.map((pl: string) => {
                        const meta = PLATFORMS.find((p) => p.id === pl);
                        if (!meta) return null;
                        const Icon = meta.icon;
                        return (
                          <Icon
                            key={pl}
                            className="size-3.5 text-[var(--ds-text-secondary)]"
                            aria-label={meta.name}
                          />
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      {post.mediaType && (
                        <Badge variant="neutral" className="capitalize">
                          {post.mediaType}
                        </Badge>
                      )}
                      <span className="text-xs text-[var(--ds-text-muted)] tabular-nums">
                        {new Date(post.updatedAt).toLocaleString()}
                      </span>
                      <Badge variant={post.status === "failed" ? "accent" : "success"}>
                        {post.status === "failed" ? "Failed" : "Published"}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--ds-text-secondary)] line-clamp-2">
                    {post.content}
                  </p>
                  {post.status === "failed" && post.errorMessage && (
                    <p className="mt-1.5 text-xs text-[var(--ds-accent)] line-clamp-2">
                      {post.errorMessage}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Scheduler;
