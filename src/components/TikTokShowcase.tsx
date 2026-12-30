import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import {
  STUDIO_CONFIG,
  TOP_TIKTOK_VIDEOS,
  type TikTokVideoItem,
} from '../data/studioData';
import { SocialIcon } from './SocialIcons';

const POSTER_TIMES: Record<string, number> = {
  'tiktok-bus-rush': 5,
  'tiktok-phone-twist': 4,
  'tiktok-minibus-taxi': 1,
};

function TikTokCard({
  item,
  index,
  onOpen,
}: {
  item: TikTokVideoItem;
  index: number;
  onOpen: (item: TikTokVideoItem) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [previewing, setPreviewing] = useState(false);
  const posterTime = POSTER_TIMES[item.id] ?? 1;

  const handleMouseEnter = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setPreviewing(true);
    vid.play().catch(() => {
      // Autoplay preview blocked by browser policy; modal playback still works on click.
    });
  };

  const handleMouseLeave = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setPreviewing(false);
    vid.pause();
    vid.currentTime = posterTime;
  };

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={`Play ${item.title} (${item.viewsLabel} on TikTok)`}
      className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-orange-500 cursor-pointer ${
        item.highlight
          ? 'border-orange-500/50 bg-white shadow-[0_14px_42px_-16px_rgba(234,88,12,0.3)] dark:border-orange-400/55 dark:bg-[#131110] dark:shadow-[0_16px_48px_-18px_rgba(249,115,22,0.38)]'
          : 'border-black/[0.08] bg-white hover:border-orange-500/45 dark:border-white/[0.1] dark:bg-[#131110] dark:hover:border-orange-400/45'
      }`}
    >
      {/* Vertical 9:16 video stage */}
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#060609]">
        <video
          ref={videoRef}
          src={`${item.videoUrl}#t=${posterTime}`}
          preload="metadata"
          muted
          loop
          playsInline
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Contrast scrim for text legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/15 to-black/20"
        />

        {/* Center Play indicator */}
        <span
          aria-hidden="true"
          className={`absolute top-1/2 left-1/2 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-md transition-all duration-200 ${
            previewing
              ? 'scale-90 opacity-0 group-hover:opacity-85'
              : 'scale-100 opacity-100 group-hover:scale-105 group-hover:bg-orange-600 group-hover:border-orange-400'
          }`}
        >
          <Play className="h-5 w-5 translate-x-[1.5px] fill-current" />
        </span>

        {/* Top subtle index & view readout (unboxed) */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between text-xs font-medium text-white drop-shadow-sm">
          <span className="tabular-nums text-white/85">0{index + 1}.</span>
          <span
            className={`tabular-nums font-semibold ${
              item.highlight ? 'text-orange-300' : 'text-white/95'
            }`}
          >
            {item.viewsLabel}
            {item.highlight ? ' · Top Hit' : ''}
          </span>
        </div>

        {/* Bottom caption */}
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <p className="text-xs font-medium text-orange-200/95">
            TikTok
            <span aria-hidden="true" className="mx-1.5 text-white/40">
              ·
            </span>
            <span className="tabular-nums">{item.viewsLabel}</span>
          </p>
          <h4 className="font-display mt-1 text-lg font-semibold leading-snug tracking-tight text-white">
            {item.title}
          </h4>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/75">
            {item.caption}
          </p>
        </div>
      </div>
    </button>
  );
}

export function TikTokShowcase() {
  const [activeVideo, setActiveVideo] = useState<TikTokVideoItem | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideo(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeVideo]);

  const tiktokSocial = STUDIO_CONFIG.socials.find((s) => s.id === 'tiktok');

  return (
    <div className="mb-20 border-b border-black/[0.08] pb-20 dark:border-white/[0.08]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
            Featured Shorts
            <span aria-hidden="true" className="mx-2 text-[#a8a099] dark:text-white/25">
              ·
            </span>
            Top 3 on TikTok
          </p>
          <h3
            className="font-display mt-2 font-semibold tracking-[-0.025em] leading-[1.15] text-[#141210] dark:text-white"
            style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)', textWrap: 'balance' }}
          >
            Millions of Views in Motion.
          </h3>
        </div>

        {tiktokSocial && (
          <a
            href={tiktokSocial.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-black/[0.1] bg-white px-4 py-2 text-xs font-medium text-[#141210] transition-colors hover:border-orange-500/50 hover:text-orange-600 sm:self-auto dark:border-white/[0.12] dark:bg-[#131110] dark:text-white/90 dark:hover:border-orange-400/50 dark:hover:text-orange-300 whitespace-nowrap shrink-0"
          >
            <SocialIcon id="tiktok" className="h-3.5 w-3.5" />
            <span>{tiktokSocial.handle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      {/* Responsive 3-column vertical video reel grid */}
      <div className="mx-auto mt-8 grid max-w-[360px] grid-cols-1 gap-6 sm:max-w-none sm:grid-cols-3">
        {TOP_TIKTOK_VIDEOS.map((video, index) => (
          <TikTokCard
            key={video.id}
            item={video}
            index={index}
            onOpen={setActiveVideo}
          />
        ))}
      </div>

      {/* Accessible vertical video player modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tiktok-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setActiveVideo(null)}
            aria-hidden="true"
            className="animate-backdrop-enter absolute inset-0 bg-black/82 backdrop-blur-sm"
          />

          <div className="animate-modal-enter relative z-10 flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0c0a09] text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
              <div className="min-w-0 pr-3">
                <p className="text-xs font-medium text-orange-300">
                  TikTok · <span className="tabular-nums">{activeVideo.viewsLabel}</span>
                </p>
                <h4
                  id="tiktok-modal-title"
                  className="font-display truncate text-base font-semibold text-white"
                >
                  {activeVideo.title}
                </h4>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/90 transition-colors hover:bg-white hover:text-[#060609] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black overflow-hidden">
              <video
                src={activeVideo.videoUrl}
                controls
                autoPlay
                playsInline
                className="max-h-[70vh] w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] px-5 py-3.5">
              <p className="truncate text-xs text-white/70">{activeVideo.caption}</p>
              <a
                href={activeVideo.platformUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-orange-300 transition-colors hover:text-white whitespace-nowrap"
              >
                TikTok
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
