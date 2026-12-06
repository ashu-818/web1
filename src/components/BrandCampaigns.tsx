"use client";

"use strict";

import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CAMPAIGNS, Campaign } from "@/data/campaigns";

gsap.registerPlugin(ScrollTrigger);

export function BrandCampaigns() {
  useGSAP(() => {
    gsap.from(".campaign-reveal", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".campaigns-grid",
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });
  }, []);

  return (
    <section id="brand" className="relative bg-black">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16 lg:mb-24 campaign-reveal">
          <span className="inline-block text-accent text-sm font-medium tracking-widest uppercase mb-3 flex items-center justify-center gap-2">
            <span className="w-3 h-0.5 bg-accent rounded-full" />
            03
          </span>
          <h2 className="text-5xl md:text-7xl font-light leading-tight tracking-tight text-white mb-6">
            Your brand deserves more than just an ad.
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Selected brand campaigns. Sample data — replace with real case
            studies before launch.
          </p>
        </div>

        <div className="campaigns-grid grid grid-cols-1 lg:grid-cols-3 gap-10">
          {CAMPAIGNS.map((campaign) => (
            <motion.div
              key={campaign.id}
              className="campaign-reveal group relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black mb-6 shadow-3d">
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/60 group-hover:bg-black/40 transition"
                >
                  <div className="w-12 h-12 rounded-full bg-accent text-black flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:scale-110 transition">
                    <Play size={24} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 z-10 text-xs font-medium text-accent/90 bg-black/40 px-3 py-1 rounded-full backdrop-blur uppercase tracking-wider">
                  {campaign.category}
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-light text-white">{campaign.title}</h3>
                  <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-0.5 rounded">
                    {campaign.brand}
                  </span>
                </div>
                <p className="text-muted text-sm leading-relaxed">
                  {campaign.description}
                </p>
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
                  <CampaignMeta label="Platform" value={campaign.platform} />
                  <CampaignMeta label="Objective" value={campaign.objective} />
                  <CampaignMeta label="Services" value={campaign.services.join(", ")} />
                  <CampaignMeta label="Results" value={campaign.results} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CampaignMeta({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <span className="text-[10px] text-muted uppercase tracking-wider">{label}</span>
      <span className="text-sm text-white/80 break-words">{value}</span>
    </div>
  );
}

function Play({ size, strokeWidth = 2.5 }: { size: number; strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="5 3 19 12 5 21" />
    </svg>
  );
}
