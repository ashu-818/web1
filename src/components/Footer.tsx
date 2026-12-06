"use client";

"use strict";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Camera, Play, Link as LucideLink, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  useGSAP(() => {
    gsap.from(".footer-reveal", {
      y: 40,
      opacity: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: "footer",
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });
  }, []);

  const [year, setYear] = useState(0);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative bg-black border-t border-white/5">
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[100px] animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="py-16 md:py-24 flex flex-col lg:flex-row gap-12 items-start lg:items-center justify-between border-b border-white/5 pb-12">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-accent flex items-center justify-center text-black font-bold text-xs">
              VX
            </div>
            <span className="font-bold text-xl tracking-tighter text-white">
              STUDIO<span className="text-accent">.VX</span>
            </span>
          </div>
          <p className="text-muted text-sm max-w-xs hidden md:block">
            Cinematic video editing, commercial advertising & digital marketing.
          </p>

          <div className="flex gap-6 hidden md:flex">
            {siteConfig.navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-muted hover:text-white transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex gap-4">
            <Social href={`https://instagram.com/${siteConfig.contact.instagram.replace("@", "")}`} label="Instagram">
              <Camera size={18} strokeWidth={2} />
            </Social>
            <Social href={`https://linkedin.com/in/${siteConfig.contact.linkedin}`} label="LinkedIn">
              <LucideLink size={18} strokeWidth={2} />
            </Social>
            <Social href={`https://youtube.com/@${siteConfig.contact.youtube}`} label="YouTube">
              <Play size={18} strokeWidth={2} />
            </Social>
            <Social href={`mailto:${siteConfig.contact.email}`} label="Email">
              <Mail size={18} strokeWidth={2} />
            </Social>
          </div>
        </div>

        <div className="py-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xs text-muted-2">
            {siteConfig.creator.name} &copy; {year}. All rights reserved.
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-muted-2">Made for clients who believe in great visuals.</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-1 text-accent hover:text-accent-hover transition-colors font-medium"
            >
              Back to top <ArrowUpRight size={14} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Social({ children, href, label }: { children: React.ReactNode; href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded border border-white/10 bg-black/40 flex items-center justify-center text-white hover:bg-white/5 hover:text-accent transition"
    >
      {children}
    </a>
  );
}
