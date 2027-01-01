import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Play,
  Video,
} from 'lucide-react';
import { CourseVideo } from '../data/videos';

interface VideosPanelProps {
  weekNumber: number;
  weekTitle: string;
  videos: CourseVideo[];
  watchedVideos: string[];
  onToggleWatched: (videoId: string) => void;
}

export function VideosPanel({
  weekNumber,
  weekTitle,
  videos,
  watchedVideos,
  onToggleWatched,
}: VideosPanelProps) {
  const [activeId, setActiveId] = useState<string>(videos[0]?.id ?? '');
  const activeVideo = videos.find((v) => v.id === activeId) ?? videos[0];
  const activeWatched = activeVideo ? watchedVideos.includes(activeVideo.id) : false;

  if (!activeVideo) return null;

  return (
    <div className="space-y-6">
      {/* Main player */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="relative aspect-video w-full bg-slate-950">
          <iframe
            key={activeVideo.youtubeId}
            src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0&modestbranding=1`}
            title={activeVideo.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            className="h-full w-full border-0"
          />
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4 p-5 lg:p-6">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-indigo-600">
              Module {weekNumber} · {activeVideo.topic} · {activeVideo.channel}
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
              {activeVideo.title}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-800">Why watch before building: </strong>
              {activeVideo.whyWatch}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open on YouTube
            </a>
            <button
              type="button"
              onClick={() => onToggleWatched(activeVideo.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeWatched
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {activeWatched ? 'Watched' : 'Mark as watched'}
            </button>
          </div>
        </div>
      </div>

      {/* Playlist cards */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Video className="h-4 w-4 text-indigo-600" />
            <h3>{weekTitle} — Recommended Video Playlist</h3>
          </div>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            {videos.filter((v) => watchedVideos.includes(v.id)).length}/{videos.length} watched
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => {
            const isSelected = video.id === activeVideo.id;
            const isDone = watchedVideos.includes(video.id);

            return (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveId(video.id)}
                className={`group flex h-full flex-col overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/40 ring-1 ring-indigo-600'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                  <img
                    src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                    alt={video.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/30 transition-colors group-hover:bg-slate-950/20">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition-transform group-hover:scale-105 ${
                        isSelected ? 'bg-indigo-600 text-white' : 'bg-white/95 text-slate-900'
                      }`}
                    >
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </div>
                  </div>
                  {isDone && (
                    <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2 py-0.5 text-[11px] font-semibold text-white shadow">
                      <CheckCircle2 className="h-3 w-3" />
                      Watched
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <p className="text-xs font-medium text-slate-500">
                    {video.topic} · {video.channel}
                  </p>
                  <p className="mt-1 line-clamp-2 font-display text-sm font-semibold leading-snug text-slate-900">
                    {video.title}
                  </p>
                  <p className="mt-auto pt-2 text-xs leading-relaxed text-slate-600 line-clamp-2">
                    {video.whyWatch}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-xs text-slate-500">
        Streaming requires an internet connection. Offline on your Samsung phone? You can still read all 62 lessons, use all 4 interactive labs, and save portfolio drafts anytime.
      </p>
    </div>
  );
}
