"use client";

"use strict";

import { useRef, useState, useCallback, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Expand, Minimize2 } from "lucide-react";

interface VideoPlayerProps {
  src: string;
  poster: string;
  aspect: "16:9" | "9:16";
  className?: string;
  onPlay?: () => void;
  onPause?: () => void;
}

export function VideoPlayer({
  src,
  poster,
  aspect,
  className,
  onPlay,
  onPause,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [seeking, setSeeking] = useState(false);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      onPlay?.();
    } else {
      v.pause();
      setIsPlaying(false);
      onPause?.();
    }
  }, [onPlay, onPause]);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  }, []);

  const setVolume = useCallback((val: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.volume = val;
    setIsMuted(val === 0);
  }, []);

  const handleLoaded = useCallback(() => {
    setLoaded(true);
  }, []);

  const handleError = useCallback(() => {
    setError(true);
    setLoaded(false);
  }, []);

  const handleTimeUpdate = useCallback(() => {
    const v = videoRef.current;
    if (!v || seeking) return;
    setCurrentTime(v.currentTime);
    setIsPlaying(!v.paused);
  }, [seeking]);

  const formatTime = (t: number) => {
    if (isNaN(t)) return "0:00";
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  const isVertical = aspect === "9:16";

  const containerClass = `relative rounded-xl overflow-hidden border border-white/10 bg-black ${className ?? ""}`;
  const ratio = isVertical ? 9 / 16 : 16 / 9;

  return (
    <div className={containerClass}>
      {/* Error state */}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-muted">
          <div className="mb-2">Unable to load video</div>
          <button
            onClick={() => {
              setError(false);
              videoRef.current?.load();
            }}
            className="text-accent text-sm underline"
          >
            Retry
          </button>
        </div>
      )}

      {!error && (
        <>
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            preload="metadata"
            muted={isMuted}
            playsInline
            onLoadedData={handleLoaded}
            onError={handleError}
            onDurationChange={(e) => setDuration(e.currentTarget.duration)}
            onTimeUpdate={handleTimeUpdate}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="block w-full h-full"
            style={{ aspectRatio: ratio }}
          />

          {/* Poster overlay (click to play) */}
          {!loaded && !isPlaying && !error && (
            <div
              className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 cursor-pointer hover:bg-black/60 transition"
              onClick={togglePlay}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && togglePlay()}
              aria-label="Play video"
            >
              <div
                className="relative z-10 w-14 h-14 rounded-full bg-white/10 backdrop-blur flex items-center justify-center hover:bg-white/20 transition"
              >
                <Play size={32} strokeWidth={2.5} color="#fff" />
              </div>
              <div className="absolute -bottom-6 text-xs text-white/70 uppercase tracking-wider">
                Tap to play
              </div>
            </div>
          )}

          {/* Controls overlay */}
          <div
            className="absolute inset-0 z-30 flex items-end p-4 pb-2 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            {/* Progress bar */}
            <div
              className="w-full h-1 bg-white/20 rounded-full mb-4 cursor-pointer group relative overflow-hidden"
              onMouseDown={(e) => {
                setSeeking(true);
                const v = videoRef.current;
                if (!v) return;
                const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                const pct = (e.clientX - rect.left) / rect.width;
                v.currentTime = pct * v.duration;
              }}
              onMouseMove={(e) => {
                if (!seeking) return;
                const v = videoRef.current;
                if (!v) return;
                const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                const pct = (e.clientX - rect.left) / rect.width;
                v.currentTime = pct * v.duration;
              }}
              onMouseUp={() => setSeeking(false)}
              onMouseLeave={() => setSeeking(false)}
            >
              <div
                className="h-full bg-accent rounded-full transition-all duration-100"
                style={{ width: duration ? (currentTime / duration) * 100 : 0 }}
              />
            </div>

            {/* Controls row */}
            <div className="flex items-center justify-between gap-4 text-xs text-white/80">
              <span className="font-mono">{formatTime(currentTime)}</span>

              <button
                onClick={togglePlay}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause size={18} strokeWidth={2.5} /> : <Play size={18} strokeWidth={2.5} />}
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition"
                  aria-label={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX size={16} strokeWidth={2} /> : <Volume2 size={16} strokeWidth={2} />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  defaultValue={isMuted ? 0 : 1}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-20 accent-accent h-1 bg-white/20 rounded-full appearance-none cursor-pointer"
                />
              </div>

              <button
                onClick={() => {
                  const v = videoRef.current;
                  if (v?.requestFullscreen) v.requestFullscreen();
                }}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition"
                aria-label="Fullscreen"
              >
                {typeof document !== "undefined" && document.fullscreenElement ? <Minimize2 size={18} strokeWidth={2.5} /> : <Expand size={18} strokeWidth={2.5} />}
              </button>
              <span className="font-mono">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Loading spinner */}
          {!loaded && !error && (
            <div className="absolute inset-0 z-30 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-accent animate-spin" />
            </div>
          )}
        </>
      )}
    </div>
  );
}
