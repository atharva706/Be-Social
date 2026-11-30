import React, { useEffect, useState } from "react";
import { PLATFORMS } from "../assets/assets";
import {
  ArrowRightIcon,
  CalendarDaysIcon,
  CalendarIcon,
  ClockIcon,
  SendIcon,
  XIcon,
} from "lucide-react";
import api from "../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const Scheduler = () => {
  const { isLoading: authLoading, isAuthenticated } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [content, setContent] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [mediaPreviewUrl, setMediaPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!mediaFile) {
      setMediaPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(mediaFile);
    setMediaPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [mediaFile]);

  const fetchPosts = async () => {
    try {
      const { data } = await api.get("/api/posts");
      setPosts(data);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    // Wait until AuthContext has restored the session
    if (authLoading || !isAuthenticated) return;

    (async () => await fetchPosts())();
    const interval = setInterval(() => fetchPosts(), 10000);
    return () => clearInterval(interval);
  }, [authLoading, isAuthenticated]);

  const scheduled = posts.filter((p) => p.status === "scheduled");
  const published = posts.filter((p) => p.status === "published");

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

    if (selectedPlatforms.includes('instagram') && !mediaFile) {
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
    } catch (error : any) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }

  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Compose panel */}
      <div className="w-full lg:w-[460px] shrink-0">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-6">
            <h2 className="text-lg text-slate-700">Compose Post</h2>
          </div>

          <form action="" onSubmit={handleSchedule}>
            {/* Platform */}
            <div>
              <label
                className="block text-xs text-slate-500 uppercase mb-2"
                htmlFor=""
              >
                Platforms
              </label>
              <div className="flex flex-wrap gap-3">
                {PLATFORMS.map((p) => {
                  const active = selectedPlatforms.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      onClick={() => togglePlatform(p.id)}
                      type="button"
                      className={`flex items-center gap-1.5 p-3 rounded-md border transition-all duration-150 ${active ? "bg-indigo-50 border-indigo-300 text-indigo-500 scale-105" : "border-slate-200 text-slate-500 hover:border-slate-300"}`}
                    >
                      <p.icon className="size-4.5" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content */}
            <div>
              <label
                className="block text-xs text-slate-500 uppercase mb-2"
                htmlFor=""
              >
                Content
              </label>
              <textarea
                required
                rows={5}
                placeholder="What you want to share today?"
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-sm placeholder-slate-400 outline-none resize-none"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <div
                className={`text-right text-xs mt-1 font-medium ${content.length > 270 ? "text-indigo-500" : "text-slate-400"}`}
              >
                {content.length}/280
              </div>
            </div>

            {/* Media upload */}
            {/* Media upload */}
            <div>
              <label className="block text-xs text-slate-500 uppercase mb-2">
                Media (optional)
              </label>

              {mediaFile && mediaPreviewUrl ? (
                <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                  {mediaFile.type.startsWith("image/") ? (
                    <img
                      src={mediaPreviewUrl}
                      alt="preview"
                      className="w-full h-40 object-cover"
                    />
                  ) : (
                    <video
                      src={mediaPreviewUrl}
                      controls
                      className="w-full h-40 object-cover"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => setMediaFile(null)}
                    className="absolute top-2 right-2 size-7 bg-slate-900/60 hover:bg-slate-900/80 text-white rounded-full flex items-center justify-center transition-colors"
                  >
                    <XIcon className="size-3.5" />
                  </button>
                </div>
              ) : (
                <label className="flex items-center justify-center gap-2 p-5 py-10 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/30 transition-all group">
                  <span className="text-sm text-slate-600 group-hover:text-indigo-600 transition-colors">
                    Click to upload image and video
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div>
                <label
                  className="block text-xs text-slate-500 uppercase mb-2"
                  htmlFor=""
                >
                  Date
                </label>
                <div className="relative">
                  <CalendarIcon className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <input
                    type="date"
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm outline-none"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label
                  className="block text-xs text-slate-500 uppercase mb-2"
                  htmlFor=""
                >
                  Time
                </label>
                <div className="relative">
                  <ClockIcon className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <input
                    type="time"
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm outline-none"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-indigo-500 hover:bg-indigo-600 transition-all text-white rounded-lg"
            >
              {loading ? (
                <>
                  <div className="size-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Scheduling...</span>
                </>
              ) : (
                <>
                  Schedule Post
                  <ArrowRightIcon className="size-5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Queue Panels */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        {/* Upcoming */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-100">
            <CalendarDaysIcon className="size-4 text-zinc-500" />
            <h3 className="text-slate-900 text-sm">Upcoming</h3>
            <span className="ml-auto text-xs font-bold bg-zinc-100 text-zinc-700 px-2 py-0.5 rounded-full">
              {scheduled.length}
            </span>
          </div>
          <div className="max-h-72 overflow-y-auto divide-y divide-slate-50">
            {scheduled.length === 0 ? (
              <>
                <div className="py-10 text-center text-slate-400 text-sm">
                  No Posts Scheduled yet
                </div>
              </>
            ) : (
              scheduled.map((posts) => (
                <div
                  key={posts._id}
                  className="px-5 py-4 hover:bg-slate-50/60 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex gap-1.5 items-center">
                      {posts.platforms.map((pl: string) => {
                        const meta = PLATFORMS.find((p) => p.id === pl);

                        if (!meta) return null;

                        const Icon = meta.icon;

                        return (
                          <Icon key={pl} className="size-3.5 text-slate-400" />
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      {posts.mediaType && (
                        <span className="text-xs bg-slate-100 text-slate-600 border border-slate-200 px-1.5 py-0.5 rounded-md font-semibold capitalize">
                          {posts.mediaType}
                        </span>
                      )}

                      <span className="text-xs text-slate-400">
                        {new Date(posts.scheduledFor).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-2 max-w-md">
                    {posts.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/*Published */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-100">
            <SendIcon className="size-4 text-zinc-500" />
            <h3 className="text-slate-900 text-sm">Published</h3>
            <span className="ml-auto text-xs font-bold bg-zinc-100 text-zinc-700 px-2 py-0.5 rounded-full">
              {published.length}
            </span>
          </div>
          <div className="max-h-72 overflow-y-auto divide-y divide-slate-50">
            {published.length === 0 ? (
              <>
                <div className="py-10 text-center text-slate-400 text-sm">
                  No Posts Published yet
                </div>
              </>
            ) : (
              published.map((posts) => (
                <div
                  key={posts._id}
                  className="px-5 py-4 hover:bg-slate-50/60 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex gap-1.5 items-center">
                      {posts.platforms.map((pl: string) => {
                        const meta = PLATFORMS.find((p) => p.id === pl);

                        if (!meta) return null;

                        const Icon = meta.icon;

                        return (
                          <Icon key={pl} className="size-3.5 text-slate-400" />
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      {posts.mediaType && (
                        <span className="text-xs bg-slate-100 text-slate-600 border border-slate-200 px-1.5 py-0.5 rounded-md font-semibold capitalize">
                          {posts.mediaType}
                        </span>
                      )}

                      <span className="text-xs text-slate-400">
                        {new Date(posts.updatedAt).toLocaleString()}
                      </span>
                      <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-full">
                        Published
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-2 max-w-[80%]">
                    {posts.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scheduler;
