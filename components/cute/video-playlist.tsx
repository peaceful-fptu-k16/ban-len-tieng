"use client";

import { Check, CheckCircle2, ExternalLink, Play, Sparkles, Video } from "lucide-react";
import { useState } from "react";
import { extractYouTubeId, getYouTubeThumbnail, type VideoScenario } from "@/lib/content";

export function VideoPlaylist({
  videos,
  accent = "mint",
  showReflection = true,
}: {
  videos: VideoScenario[];
  accent?: "mint" | "pink";
  showReflection?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [watchedIds, setWatchedIds] = useState<string[]>([]);
  const [showGuidance, setShowGuidance] = useState(false);
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  const current = videos[activeIndex] ?? videos[0];
  const videoId = extractYouTubeId(current.youtubeUrl);
  const thumbUrl = !failedThumbs[current.id] ? getYouTubeThumbnail(current.youtubeUrl) : null;

  const markWatched = (id: string) => {
    setWatchedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handlePlay = () => {
    setIsPlaying(true);
    markWatched(current.id);
  };

  const handleSelectVideo = (index: number) => {
    setActiveIndex(index);
    setIsPlaying(false);
    setShowGuidance(false);
  };

  return (
    <div className={`cw-vplay cw-vplay--${accent}`}>
      <div className="cw-vplay__main">
        <div className="cw-vplay__stage">
          {isPlaying && videoId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
              title={current.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="cw-vplay__facade"
              onClick={handlePlay}
              disabled={!videoId}
              aria-label={`Phát ${current.title}`}
            >
              {thumbUrl ? (
                <img
                  src={thumbUrl}
                  alt={current.title}
                  loading="lazy"
                  onError={() => setFailedThumbs((prev) => ({ ...prev, [current.id]: true }))}
                />
              ) : (
                <div className="cw-vplay__fallback" aria-hidden="true">
                  <Video />
                </div>
              )}
              <span className="cw-vplay__scrim" aria-hidden="true" />
              <span className="cw-vplay__badge">
                <Sparkles /> {current.tag} · {activeIndex + 1}/{videos.length}
              </span>
              <span className="cw-vplay__play" aria-hidden="true">
                <Play />
              </span>
              <span className="cw-vplay__hint">Chạm để phát video · Không tự động phát tiếng</span>
            </button>
          )}
        </div>

        <div className="cw-vplay__meta">
          <div className="cw-vplay__meta-top">
            <span className="cw-vplay__tag">{current.tag}</span>
            <span className="cw-vplay__progress">
              <CheckCircle2 /> Đã xem {watchedIds.length}/{videos.length} video
            </span>
          </div>
          <div className="cw-vplay__meta-row">
            <div>
              <h3>{current.title}</h3>
              <p>{current.summary}</p>
            </div>
            {videoId && (
              <a
                className="cw-vplay__yt-link"
                href={current.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => markWatched(current.id)}
              >
                Mở trên YouTube <ExternalLink />
              </a>
            )}
          </div>

          {showReflection && (
            <div className="cw-video-question">
              <strong>Em sẽ làm gì?</strong>
              <p>{current.question}</p>
              <button
                type="button"
                className="cw-video-toggle"
                onClick={() => setShowGuidance((prev) => !prev)}
                aria-expanded={showGuidance}
              >
                <Check /> {showGuidance ? "Ẩn gợi ý an toàn" : "Xem gợi ý an toàn"}
              </button>
              {showGuidance && (
                <ul className="cw-video-guidance">
                  {current.guidance.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      <aside className="cw-vplay__sidebar" aria-label="Danh sách phát video">
        <div className="cw-vplay__sidebar-head">
          <strong>Danh sách phát ({videos.length} video)</strong>
          <span>Chọn video để xem</span>
        </div>
        <div className="cw-vplay__list">
          {videos.map((video, index) => {
            const isActive = index === activeIndex;
            const isWatched = watchedIds.includes(video.id);
            const itemThumb = !failedThumbs[video.id] ? getYouTubeThumbnail(video.youtubeUrl) : null;
            return (
              <button
                type="button"
                key={video.id}
                className={`cw-vplay__item ${isActive ? "is-active" : ""}`}
                onClick={() => handleSelectVideo(index)}
                aria-current={isActive ? "true" : undefined}
              >
                <span className="cw-vplay__thumb">
                  {itemThumb ? (
                    <img
                      src={itemThumb}
                      alt=""
                      loading="lazy"
                      onError={() => setFailedThumbs((prev) => ({ ...prev, [video.id]: true }))}
                    />
                  ) : (
                    <Video />
                  )}
                  <i>
                    <Play />
                  </i>
                </span>
                <span className="cw-vplay__item-body">
                  <small>{video.tag}</small>
                  <strong>{video.title}</strong>
                  {isWatched && (
                    <em>
                      <Check /> Đã xem
                    </em>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
