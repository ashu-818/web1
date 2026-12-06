"use client";

"use strict";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroScene } from "@/components/ThreeD/HeroScene";
import { useMouse } from "@/hooks/useMouse";

export function Hero() {
  const mouse = useMouse();

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] w-full bg-black overflow-hidden flex flex-col"
    >
      {/* Background glow / animated gradient */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-accent/10 rounded-full blur-[120px] animate-pulse"
          style={{
            animationDelay: "0s",
            transform: `translate(${mouse.x * 40}px, ${mouse.y * 40}px)`,
          }}
        />
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse"
          style={{
            animationDelay: "2s",
            transform: `translate(${mouse.x * -30}px, ${mouse.y * -30}px)`,
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row">
        {/* Left: copy */}
        <div className="flex-1 flex flex-col justify-center px-4 lg:px-10 py-20 lg:py-0 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 flex items-center justify-center lg:justify-start gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-accent text-xs font-medium tracking-widest uppercase">
              Now accepting projects
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-light leading-[1.05] tracking-tight text-white mb-6"
          >
            I DON'T JUST EDIT VIDEOS.<br />
            <span className="text-accent-gradient">I CREATE EXPERIENCES.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10"
          >
            Video Editor • Creative Director • Advertising &amp; Digital Marketing
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 items-center sm:items-start justify-center sm:justify-start"
          >
            <Link href="#work">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Explore My Work <ArrowRight size={20} strokeWidth={2} />
              </Button>
            </Link>
            <Link href="#contact">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Let's Work Together <Mail size={20} strokeWidth={2} />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 text-xs text-muted-2 tracking-widest uppercase flex items-center justify-center gap-2"
          >
            <span className="w-1/2 h-[1px] bg-white/10" />
            Scroll
            <span className="w-1/2 h-[1px] bg-white/10" />
          </motion.div>
        </div>

        {/* Right: 3D scene */}
        <div className="flex-1 h-[80vh] lg:h-full relative min-h-[500px]">
          <HeroScene />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce"
        style={{ animationDelay: "1400ms" }}
      >
        <span className="text-[10px] text-muted-2 tracking-widest uppercase">Scroll</span>
        <div className="w-1 h-4 rounded-full bg-white/40" />
      </motion.div>
    </section>
  );
}
