"use client";

"use strict";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Filter, Play, ExternalLink } from "lucide-react";
import { VideoModal } from "./VideoModal";
import { VideoPlayer } from "./VideoPlayer";
import { VIDEOS, CATEGORIES, Video } from "@/data/videos";

gsap.registerPlugin(ScrollTrigger);

export function VideoPortfolio() {
  const [modalVideo, setModalVideo] = useState<Video | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const filtered = activeCategory === "all" ? VIDEOS : VIDEOS.filter((v) => v.category === activeCategory);

  // Open modal / play
  const openVideo = useCallback((v: Video) => {
    setModalVideo(v);
    setIsOpen(true);
  }, []);

  // GSAP ScrollTrigger animations
  useGSAP(() => {
    // Reveal section header
    gsap.from(".portfolio-reveal", {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".portfolio-reveal",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    // Horizontal scroll gallery (fake horizontal scroll via containerAnimation)
    const gallery = galleryRef.current;
    const track = containerRef.current;
    if (gallery && track && typeof window !== "undefined") {
      const scrollTween = gsap.to(track, {
        x: () => -(track.scrollWidth - gallery.clientWidth),
        ease: "none",
      });

      ScrollTrigger.create({
        trigger: gallery,
        start: "top top",
        end: () => `+=${track.scrollWidth - gallery.clientWidth}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        animation: scrollTween,
      });

      // Reveal cards based on horizontal progress
      gsap.to(".hscroll-card", {
        x: 0,
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          containerAnimation: scrollTween,
          trigger: ".hscroll-card",
          start: "left center",
          toggleActions: "play none none reset",
        },
      });
    }
  }, []);

  return (
    <section id="work" className="relative bg-surface">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">

        {/* Section header */}
        <div className="portfolio-reveal text-center mb-16 lg:mb-24">
          <span className="inline-block text-accent text-sm font-medium tracking-widest uppercase mb-3 flex items-center justify-center gap-2">
            <span className="w-3 h-0.5 bg-accent rounded-full" />
            02
          </span>
          <h2 className="text-5xl md:text-7xl font-light leading-tight tracking-tight text-white mb-6">
            Featured Work
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            A curated selection of commercials, brand films, social ads and
            motion pieces. Every video below is genuinely playable.
          </p>
        </div>

        {/* Category filter */}
        <div className="portfolio-reveal flex flex-wrap justify-center gap-3 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2 rounded-full text-xs font-medium tracking-wider transition-all ${
                activeCategory === cat.key
                  ? "bg-accent text-black shadow-lg"
                  : "border border-white/10 text-muted hover:text-white hover:border-white/30 bg-surface-2"
              }`}
            >
              <Filter size={14} strokeWidth={2} className="mr-1.5" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Featured video (large, full-width) */}
        <div className="portfolio-reveal mb-20 relative group">
          <div className="aspect-video lg:aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-black shadow-3d mb-6">
            <VideoPlayer
              src={filtered[0]?.videoUrl ?? ""}
              poster={filtered[0]?.posterUrl ?? ""}
              aspect={filtered[0]?.aspect ?? "16:9"}
              className="w-full h-full"
            />
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h3 className="text-2xl font-light text-white">{filtered[0]?.title}</h3>
              <p className="text-muted text-sm mt-1">{filtered[0]?.description}</p>
            </div>
            <button
              onClick={() => filtered[0] && openVideo(filtered[0])}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 text-sm font-medium text-white hover:bg-white/5 transition"
            >
              Open player <Play size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Horizontal scrolling gallery */}
        <div className="portfolio-reveal mb-16 relative">
          <div className="text-xs text-accent font-medium uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="w-2 h-0.5 bg-accent rounded-full" />
            Horizontal showcase
          </div>
          <div className="relative overflow-hidden h-[340px] lg:h-[420px]">
            <div
              ref={galleryRef}
              className="flex items-start gap-8 px-2 pb-8 no-scrollbar snap-x"
              style={{
                overflowX: "auto",
                scrollSnapType: "x mandatory",
              }}
            >
              <div ref={containerRef} className="flex gap-8 min-w-max">
                {filtered.slice(0, 6).map((v) => (
                  <motion.div
                    key={v.id}
                    className="hscroll-card flex-shrink-0 w-[260px] lg:w-[340px] opacity-0 translate-x-20"
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                  >
                    <div
                      className="group relative aspect-[16/9] rounded-xl overflow-hidden border border-white/10 bg-black cursor-pointer"
                      onClick={() => openVideo(v)}
                    >
                      <VideoPlayer
                        src={v.videoUrl}
                        poster={v.posterUrl}
                        aspect={v.aspect}
                        className="w-full h-full opacity-70 group-hover:opacity-100 transition-opacity"
                      />
                      <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-black/80 via-transparent">
                        <span className="text-sm font-medium text-white">{v.title}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            {filtered.length > 6 && (
              <button
                onClick={() => setIsOpen(true)}
                className="absolute right-4 bottom-4 z-10 px-5 py-2 rounded-full bg-accent text-black font-medium text-sm hover:bg-accent-hover transition shadow-lg"
              >
                View all projects <ExternalLink size={16} strokeWidth={2} />
              </button>
            )}
          </div>
        </div>

        {/* Grid of video cards */}
        <div className="portfolio-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map((v) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative"
            >
              <div
                className={`relative aspect-${v.aspect === "16:9" ? "video" : "portrait"} rounded-2xl overflow-hidden border border-white/10 bg-black shadow-3d cursor-pointer mb-4 transition transform group-hover:-translate-y-2`}
                onClick={() => openVideo(v)}
              >
                <VideoPlayer
                  src={v.videoUrl}
                  poster={v.posterUrl}
                  aspect={v.aspect}
                  className="w-full h-full opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur text-[10px] font-medium text-white uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  {v.categoryLabel}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <div className="w-full">
                    <h4 className="text-base font-light text-white">{v.title}</h4>
                    <p className="text-[11px] text-muted mt-1">{v.client}</p>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-sm font-medium text-white">{v.title}</h4>
                  <p className="text-xs text-muted mt-1">{v.platform}</p>
                </div>
                <button
                  onClick={() => openVideo(v)}
                  className="text-accent text-xs font-medium hover:underline flex items-center gap-1"
                >
                  Watch <Play size={14} strokeWidth={2} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button
            onClick={() => setIsOpen(true)}
            className="px-8 py-3 rounded-full border border-white/10 text-white font-medium hover:bg-white/5 transition"
          >
            View All Projects <ExternalLink size={18} strokeWidth={2} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && modalVideo && (
          <VideoModal
            video={modalVideo}
            open={isOpen}
            onClose={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
