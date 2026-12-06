"use client";

"use strict";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2, Play } from "lucide-react";
import { VideoPlayer } from "./VideoPlayer";

interface VideoModalProps {
  video: {
    id: string;
    title: string;
    videoUrl: string;
    posterUrl: string;
    aspect: "16:9" | "9:16";
    duration: string;
  };
  open: boolean;
  onClose: () => void;
}

export function VideoModal({ video, open, onClose }: VideoModalProps) {
  const [playing, setPlaying] = useState(false);

  // Auto-pause video when closing
  useEffect(() => {
    if (!open) setPlaying(false);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 bg-black/80 border-b border-white/5 z-10">
            <div>
              <h3 className="text-lg font-light text-white">{video.title}</h3>
              <p className="text-xs text-muted mt-1">
                {video.duration} • {video.aspect}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPlaying((p) => !p)}
                className="w-10 h-10 rounded bg-white/10 flex items-center justify-center hover:bg-white/20 transition text-white"
                aria-label={playing ? "Pause" : "Play"}
              >
                {playing ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
              </button>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded bg-white/10 flex items-center justify-center hover:bg-white/20 transition text-white"
                aria-label="Close"
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* Player */}
          <div className="flex-1 flex items-center justify-center bg-black min-h-[300px]">
            <VideoPlayer
              src={video.videoUrl}
              poster={video.posterUrl}
              aspect={video.aspect}
              className="max-w-full max-h-[70vh]"
            />
          </div>

          {/* Footer CTA */}
          <div className="p-6 bg-black/80 border-t border-white/5 z-10 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full border border-white/10 text-white font-medium hover:bg-white/10 transition"
            >
              Close
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function PauseIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="6" y="7" width="4" height="10" rx="2" />
      <rect x="14" y="7" width="4" height="10" rx="2" />
    </svg>
  );
}
function PlayIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="5 3 19 12 5 21" />
    </svg>
  );
}
