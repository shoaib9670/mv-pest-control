"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX, X, ChevronLeft, ChevronRight, Film, Camera } from "lucide-react";
import { featuredVideos, gallery } from "@/lib/site";

/* --------------------------- VideoCard --------------------------- */
function VideoCard({
  video,
  index,
  onOpen,
  wide = false
}: {
  video: typeof featuredVideos[number];
  index: number;
  onOpen: (i: number) => void;
  wide?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (hovered) {
      el.currentTime = 0;
      el.play().catch(() => {});
    } else {
      el.pause();
      el.currentTime = 0;
    }
  }, [hovered]);

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative block w-full overflow-hidden rounded-2xl border border-primary-100 bg-primary-950 text-left shadow-soft transition-all hover:-translate-y-1 hover:shadow-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
    >
      <div
        className={`relative w-full overflow-hidden bg-primary-900 ${
          wide ? "aspect-[16/10] sm:aspect-[21/9]" : "aspect-[4/5] sm:aspect-[3/4]"
        }`}
      >
        {/* Poster image (visible until video plays) */}
        <Image
          src={video.poster}
          alt={video.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={`object-cover transition-opacity duration-500 ${hovered ? "opacity-0" : "opacity-100"}`}
        />
        {/* Video itself - autoplays muted on hover */}
        <video
          ref={videoRef}
          src={video.src}
          muted
          playsInline
          loop
          preload="metadata"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${hovered ? "opacity-100" : "opacity-0"}`}
        />

        {/* Dark gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-900/30 to-transparent" aria-hidden />

        {/* Play indicator */}
        <div className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-primary-700 shadow-premium ring-1 ring-white/40 backdrop-blur transition-all group-hover:scale-110 group-hover:bg-accent-500 group-hover:text-white">
          <Play className="h-4 w-4 fill-current" />
        </div>

        {/* Category chip */}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-700 shadow-soft backdrop-blur">
          <Film className="h-3 w-3" />
          Field Work
        </span>

        {/* Caption at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="font-display text-base font-bold leading-tight text-white sm:text-lg">
            {video.title}
          </p>
          <p className="mt-1 text-xs text-primary-200 line-clamp-2">{video.caption}</p>
        </div>
      </div>
    </button>
  );
}

/* --------------------------- VideoDialog --------------------------- */
function VideoDialog({
  activeIndex,
  onClose,
  onPrev,
  onNext
}: {
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    if (activeIndex !== null) {
      el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, [activeIndex]);

  if (activeIndex === null) return null;
  const video = featuredVideos[activeIndex];

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-primary-950/90 p-4 backdrop-blur-md animate-fade-up"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/20"
        aria-label="Close video"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Prev */}
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-2 top-1/2 hidden -translate-y-1/2 sm:grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/20"
        aria-label="Previous video"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      {/* Next */}
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-2 top-1/2 hidden -translate-y-1/2 sm:grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/20"
        aria-label="Next video"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Video container */}
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-primary-950 shadow-premium ring-1 ring-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video w-full bg-black">
          <video
            ref={videoRef}
            key={video.src}
            src={video.src}
            controls
            playsInline
            className="absolute inset-0 h-full w-full object-contain"
          />
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-primary-900/80 p-4 sm:p-5">
          <div className="min-w-0">
            <p className="truncate font-display text-base font-bold text-white sm:text-lg">{video.title}</p>
            <p className="mt-0.5 truncate text-xs text-primary-200">{video.caption}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20"
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20"
              aria-label={muted ? "Unmute" : "Mute"}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------- FeaturedWork (main) --------------------------- */
export default function FeaturedWork() {
  const [active, setActive] = useState<number | null>(null);

  const onPrev = () => {
    setActive((i) => (i === null ? 0 : (i - 1 + featuredVideos.length) % featuredVideos.length));
  };
  const onNext = () => {
    setActive((i) => (i === null ? 0 : (i + 1) % featuredVideos.length));
  };

  return (
    <>
      {/* === Video grid === */}
      <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featuredVideos.slice(0, 4).map((v, i) => (
          <VideoCard key={v.src} video={v} index={i} onOpen={(idx) => setActive(idx)} />
        ))}
      </div>

      {/* 5th video as cinematic-wide banner below */}
      {featuredVideos[4] && (
        <div className="mt-4 sm:mt-5">
          <VideoCard
            video={featuredVideos[4]}
            index={4}
            onOpen={(idx) => setActive(idx)}
            wide
          />
        </div>
      )}

      {/* === Photo gallery strip === */}
      <div className="mt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary-500">
              <Camera className="h-3.5 w-3.5" /> Photo gallery
            </p>
            <h3 className="mt-1.5 font-display text-xl font-extrabold text-primary-900 sm:text-2xl">
              Real moments from the field.
            </h3>
          </div>
          <p className="text-sm text-primary-600">Authentic photos. Real customers. Real results.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {gallery.map((g) => (
            <figure
              key={g.src}
              className="group relative overflow-hidden rounded-2xl border border-primary-100 bg-primary-50 shadow-soft transition-all hover:-translate-y-1 hover:shadow-premium"
            >
              <div className="relative w-full overflow-hidden aspect-[4/5]">
                <Image
                  src={g.src}
                  alt={g.label}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-950/85 via-primary-900/10 to-transparent opacity-90 transition-opacity group-hover:opacity-100" aria-hidden />
                <span className="absolute left-2.5 top-2.5 inline-flex items-center rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-700 shadow-soft">
                  {g.category}
                </span>
                <figcaption className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-xs font-semibold leading-tight text-white sm:text-sm">{g.label}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>

      {/* === Lightbox === */}
      <VideoDialog activeIndex={active} onClose={() => setActive(null)} onPrev={onPrev} onNext={onNext} />
    </>
  );
}
