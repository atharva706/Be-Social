import { useEffect, useState } from "react";
import { PLATFORMS } from "../assets/assets";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  HistoryIcon,
  SparklesIcon,
  TimerIcon,
  Wand2Icon,
} from "lucide-react";
import api from "../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { Badge } from "../Components/ui/Badge";
import { Button } from "../Components/ui/Button";
import { Card } from "../Components/ui/Card";
import { EmptyState } from "../Components/ui/EmptyState";
import { Input } from "../Components/ui/Input";
import { Modal } from "../Components/ui/Modal";
import { Skeleton } from "../Components/ui/Skeleton";

interface Generation {
  _id: string;
  prompt: string;
  content: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
  tone?: string;
  createdAt: string;
}

const getErrorMessage = (error: unknown, fallback: string) => {
  if (typeof error === "object" && error !== null) {
    const err = error as {
      response?: { data?: { message?: string } };
      message?: string;
    };
    return err.response?.data?.message || err.message || fallback;
  }
  return fallback;
};

const AIComposer = () => {
  const { isLoading: authLoading, isAuthenticated } = useAuth();
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState("Professional");
  const [generateImage, setGenereteImage] = useState(true);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [generations, setGenerations] = useState<Generation[]>([]);

  // scheduling state
  const [activeScheduler, setActiveScheduler] = useState<Generation | null>(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [scheduling, setScheduling] = useState(false);

  const openScheduler = (generation: Generation) => {
    setSelectedPlatforms([]);
    setScheduledDate("");
    setScheduledTime("");
    setActiveScheduler(generation);
  };

  useEffect(() => {
    if (authLoading || !isAuthenticated) return;
    let cancelled = false;

    const loadGenerations = async () => {
      try {
        const { data } = await api.get("/api/posts/generations");
        if (!cancelled) {
          setGenerations(data);
        }
      } catch (error: unknown) {
        if (!cancelled) {
          toast.error(getErrorMessage(error, "Failed to load generations"));
        }
      } finally {
        if (!cancelled) {
          setInitialLoading(false);
        }
      }
    };

    void loadGenerations();
    return () => {
      cancelled = true;
    };
  }, [authLoading, isAuthenticated]);

  const handleSchedule = async () => {
    if (!activeScheduler) return;

    if (selectedPlatforms.length === 0) {
      toast.error("Select at least one platform");
      return;
    }

    if (!scheduledDate || !scheduledTime) {
      toast.error("Select date and time");
      return;
    }

    if (selectedPlatforms.includes("instagram") && !activeScheduler.mediaUrl) {
      toast.error("Instagram requires an image or video");
      return;
    }

    const parsedDate = new Date(`${scheduledDate}T${scheduledTime}`);
    if (isNaN(parsedDate.getTime())) {
      toast.error("Invalid date or time");
      return;
    }
    const scheduledFor = parsedDate.toISOString();

    setScheduling(true);
    try {
      await api.post("/api/posts", {
        content: activeScheduler.content,
        mediaUrl: activeScheduler.mediaUrl || undefined,
        mediaType: activeScheduler.mediaUrl ? activeScheduler.mediaType : undefined,
        platforms: selectedPlatforms,
        scheduledFor,
        status: "scheduled",
      });

      toast.success("AI post scheduled!");

      setScheduledDate("");
      setScheduledTime("");
      setSelectedPlatforms([]);
      setActiveScheduler(null);
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Failed to schedule"));
    } finally {
      setScheduling(false);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt");
      return;
    }
    setLoading(true);

    try {
      const { data } = await api.post(
        "/api/posts/generate",
        {
          prompt,
          tone,
          generateImage,
        },
        { timeout: 50000 }
      );
      setGenerations([data, ...generations]);
      openScheduler(data);
      if (generateImage && !data.mediaUrl) {
        toast(data.imageError || "Post generated, but AI image could not be created.", {
          icon: "⚠️",
        });
      } else {
        toast.success("Content generated!");
      }
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Failed to generate content"));
    } finally {
      setLoading(false);
    }
  };

  const tones = ["Professional", "Creative", "Funny", "Minimalist", "Excited"];

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-12">
      {/* Prompt & Composer Section */}
      <Card padding="lg" className="space-y-6">
        <div className="relative overflow-hidden rounded-xl home-stone-gradient border border-[var(--ds-border-subtle)] p-6 text-center">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none home-grain-overlay" />
          <div className="relative max-w-2xl mx-auto space-y-2.5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full home-portal-pill text-[11px] font-semibold uppercase tracking-[0.06em] text-white shadow-[0_2px_8px_rgba(37,99,235,0.24)]">
              <SparklesIcon className="size-3.5" aria-hidden="true" />
              Be Social AI Studio
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--ds-text-primary)]">
              What should we create{" "}
              <span className="text-[var(--ds-text-display-muted)]">today?</span>
            </h2>
            <p className="text-sm text-[var(--ds-text-secondary)]">
              Describe your topic, pick a tone, and optionally generate a matching visual.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="ai-prompt" className="sr-only">
              Post prompt
            </label>
            <textarea
              id="ai-prompt"
              className="w-full p-4 sm:p-5 bg-[var(--ds-bg-stone-soft)] border border-[var(--ds-border-subtle)] rounded-xl text-[var(--ds-text-primary)] text-sm placeholder:text-[var(--ds-text-muted)] focus:outline-none focus:bg-[var(--ds-bg-surface)] focus:border-[var(--ds-primary)] focus:ring-2 focus:ring-[var(--ds-primary-soft)] transition-colors resize-none h-36"
              placeholder="Share your idea... (e.g., A product launch post announcing our new AI analytics dashboard)"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Tone selector */}
            <div className="flex flex-wrap items-center gap-2">
              {tones.map((t) => {
                const active = tone === t;
                return (
                  <button
                    type="button"
                    key={t}
                    aria-pressed={active}
                    onClick={() => setTone(t)}
                    className={`px-3.5 py-1.5 rounded-[10px] text-xs font-medium transition-all border cursor-pointer ${
                      active
                        ? "bg-[var(--ds-primary)] border-[var(--ds-primary)] text-white shadow-[var(--ds-shadow-sm)]"
                        : "bg-[var(--ds-bg-surface)] border-[var(--ds-border-subtle)] text-[var(--ds-text-secondary)] hover:border-[var(--ds-border-strong)] hover:text-[var(--ds-text-primary)]"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>

            {/* AI Image toggle + Generate CTA */}
            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
              <button
                type="button"
                role="switch"
                aria-checked={generateImage}
                onClick={() => setGenereteImage(!generateImage)}
                className="inline-flex items-center gap-2.5 px-3 py-2 rounded-[10px] bg-[var(--ds-bg-stone-soft)] border border-[var(--ds-border-subtle)] text-xs font-medium text-[var(--ds-text-primary)] cursor-pointer"
              >
                <span>AI Image</span>
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors duration-200 ${
                    generateImage ? "bg-[var(--ds-primary)]" : "bg-[var(--ds-border-strong)]"
                  }`}
                >
                  <span
                    className={`pointer-events-none size-4 transform translate-y-0.5 rounded-full bg-white shadow-xs transition-transform ${
                      generateImage ? "translate-x-4" : "translate-x-0.5"
                    }`}
                  />
                </span>
              </button>

              <Button
                type="button"
                variant="primary"
                size="md"
                loading={loading}
                onClick={handleGenerate}
              >
                {loading ? (
                  "Generating..."
                ) : (
                  <>
                    Generate
                    <ArrowRightIcon className="size-4" aria-hidden="true" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* AI Generated Posts */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <HistoryIcon
              className="size-4 text-[var(--ds-primary-text)]"
              aria-hidden="true"
            />
            <h3 className="font-display text-lg font-bold text-[var(--ds-text-primary)]">
              Recent Generations
            </h3>
          </div>

          <Badge variant="neutral">{generations.length} Total</Badge>
        </div>

        {initialLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {Array.from({ length: 3 }).map((_, idx) => (
              <Card key={idx} className="space-y-4">
                <div className="flex justify-between">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-5 w-20 rounded-full" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
                <Skeleton className="h-36 w-full rounded-xl" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </Card>
            ))}
          </div>
        ) : generations.length === 0 ? (
          <Card className="border-dashed border-2 border-[var(--ds-border-strong)]">
            <EmptyState
              icon={<Wand2Icon className="size-6" aria-hidden="true" />}
              title="No content generated yet"
              description="Enter a prompt above and choose a tone to create your first AI post draft."
            />
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {generations.map((gen) => (
              <Card
                key={gen._id}
                interactive
                className="group flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[var(--ds-text-muted)] tabular-nums">
                      {new Date(gen.createdAt).toLocaleDateString()}
                    </span>

                    {gen.tone && <Badge variant="primary">{gen.tone}</Badge>}
                  </div>

                  <p className="text-sm text-[var(--ds-text-primary)] leading-relaxed line-clamp-4">
                    {gen.content}
                  </p>

                  {gen.mediaUrl && (
                    <div className="rounded-xl overflow-hidden border border-[var(--ds-border-subtle)] bg-[var(--ds-bg-surface-muted)]">
                      <img
                        src={gen.mediaUrl}
                        alt={`AI visual for ${gen.prompt}`}
                        className="w-full aspect-video object-cover opacity-95 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                  )}
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => openScheduler(gen)}
                  className="w-full"
                >
                  <TimerIcon className="size-3.5" aria-hidden="true" />
                  Schedule Post
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Schedule Generation Modal */}
      <Modal
        open={Boolean(activeScheduler)}
        onClose={() => setActiveScheduler(null)}
        title="Schedule Generation"
        subtitle="Review your AI draft, choose channels, and pick a publish time"
        maxWidthClass="max-w-2xl"
        footer={
          <div className="space-y-4">
            {/* Options */}
            <div>
              <span className="block text-xs font-semibold text-[var(--ds-text-muted)] uppercase tracking-wider mb-2.5">
                Select Channels
              </span>
              <div className="flex flex-wrap gap-2">
                {PLATFORMS.map((p) => {
                  const active = selectedPlatforms.includes(p.id);
                  return (
                    <button
                      type="button"
                      key={p.id}
                      aria-pressed={active}
                      aria-label={p.name}
                      onClick={() =>
                        setSelectedPlatforms((prev) =>
                          prev.includes(p.id)
                            ? prev.filter((x) => x !== p.id)
                            : [...prev, p.id],
                        )
                      }
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? "bg-[var(--ds-primary-soft)] border-[var(--ds-primary-border)] text-[var(--ds-primary-text)]"
                          : "bg-[var(--ds-bg-surface)] border-[var(--ds-border-subtle)] text-[var(--ds-text-secondary)] hover:border-[var(--ds-border-strong)]"
                      }`}
                    >
                      <p.icon className="size-4 shrink-0" aria-hidden="true" />
                      <span>{p.name.split(" / ")[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Date"
                type="date"
                icon={<CalendarIcon className="size-4" aria-hidden="true" />}
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
              />
              <Input
                label="Time"
                type="time"
                icon={<ClockIcon className="size-4" aria-hidden="true" />}
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
              />
            </div>

            <Button
              type="button"
              variant="primary"
              size="md"
              loading={scheduling}
              onClick={handleSchedule}
              className="w-full"
            >
              {!scheduling && <TimerIcon className="size-4" aria-hidden="true" />}
              {scheduling ? "Scheduling..." : "Schedule Post Now"}
            </Button>
          </div>
        }
      >
        {activeScheduler && (
          <div className="space-y-4">
            <div className="rounded-xl p-4 bg-[var(--ds-bg-surface-muted)] border border-[var(--ds-border-subtle)]">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ds-text-muted)] mb-1.5">
                Prompt
              </div>
              <p className="text-sm text-[var(--ds-text-secondary)] leading-relaxed whitespace-pre-wrap">
                {activeScheduler.prompt}
              </p>
            </div>

            <div className="rounded-xl p-4 bg-[var(--ds-bg-canvas)] border border-[var(--ds-border-subtle)] space-y-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ds-text-muted)]">
                Generated Post
              </div>
              <p className="text-sm text-[var(--ds-text-primary)] leading-relaxed whitespace-pre-wrap">
                {activeScheduler.content}
              </p>
              {activeScheduler.mediaUrl && (
                <img
                  src={activeScheduler.mediaUrl}
                  alt="Generated post visual preview"
                  className="w-full aspect-video object-cover rounded-xl border border-[var(--ds-border-subtle)]"
                />
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AIComposer;
