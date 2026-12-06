"use client";

"use strict";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Section, SectionHeader } from "@/components/Section";
import { siteConfig } from "@/lib/siteConfig";

export function About() {
  const stats = [
    { label: "Years of experience", value: "5+", suffix: "" },
    { label: "Projects completed", value: "120+", suffix: "" },
    { label: "Clients served", value: "40+", suffix: "" },
    { label: "Countries worked with", value: "12", suffix: "" },
  ];

  const skills = [
    "Video Editing",
    "Commercial Ads",
    "Short-form Content",
    "Motion Graphics",
    "Color Grading",
    "Brand Storytelling",
    "Social Media Strategy",
    "Digital Marketing",
  ];

  // Simple counting animation ref
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts((prev) =>
        prev.map((c, i) => {
          const target = Number(stats[i].value.replace(/\D/g, ""));
          return c >= target ? c : c + Math.ceil(target / 40);
        }),
      );
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <Section id="about" padding="xl">
      <SectionHeader
        title="Turning ideas into visuals that move people."
        subtitle="I work across professional video editing, short-form content, commercial advertisements, social media campaigns, brand storytelling, motion graphics, creative direction and digital marketing."
      />

      <div className="mt-20 grid lg:grid-cols-12 gap-12">
        {/* Profile + stats */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="relative h-[420px] rounded-2xl overflow-hidden border border-white/10 bg-surface-2 shadow-3d group">
            <Image
              src="/images/about/profile.jpg"
              alt="Profile placeholder"
              fill
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 w-full p-8 text-white">
              <h3 className="text-2xl font-light mb-2">{siteConfig.creator.name}</h3>
              <p className="text-accent text-sm font-medium uppercase tracking-wider">{siteConfig.creator.role}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border border-white/10 bg-surface-2"
              >
                <motion.div
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 20 }}
                  viewport={{ once: true }}
                >
                  <div className="text-3xl font-light text-white">{counts[i]}{stat.suffix}</div>
                  <div className="text-xs text-muted uppercase tracking-wider mt-1">{stat.label}</div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Bio + skills */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="space-y-6">
            <p className="text-muted text-lg leading-relaxed">
              {siteConfig.creator.bio}
            </p>
            <p className="text-muted text-lg leading-relaxed">
              Every project is approached as a story first — whether it's a
              15-second social ad or a full commercial campaign. I combine
              editorial precision with creative direction to deliver visuals
              that perform.
            </p>
          </div>

          <div className="border-t border-white/10 pt-8">
            <h3 className="text-sm font-medium text-white uppercase tracking-widest mb-6">Creative skills</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, i) => (
                <motion.div
                  key={skill}
                  whileInView={{ x: [20, 0], opacity: [0, 1] }}
                  transition={{ delay: i * 0.08 }}
                  initial={{ x: 20, opacity: 0 }}
                  className="px-5 py-2 rounded-full border border-white/10 bg-surface-2 text-xs font-medium text-muted hover:text-white hover:border-accent/50 transition-colors"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
