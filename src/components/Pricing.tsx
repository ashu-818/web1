"use client";

"use strict";

import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { PRICING, CUSTOM_QUOTE } from "@/data/pricing";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

export function Pricing() {
  useGSAP(() => {
    gsap.from(".price-reveal", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".pricing-grid",
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });
  }, []);

  return (
    <Section id="pricing" padding="xl">
      <SectionHeader
        title="Simple, transparent pricing."
        subtitle="All prices are editable placeholders in INR. Replace with your real rates before launch."
      />

      <div className="pricing-grid grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        {PRICING.map((pkg) => {
          const popular = pkg.popular;
          const base = "price-reveal rounded-2xl border p-8 md:p-10 transition-all duration-500 flex flex-col";
          const classes = cn(
            base,
            popular
              ? "border-accent/60 bg-surface-3 shadow-[0_0_40px_rgba(168,85,247,0.15)] scale-105"
              : "border-white/10 bg-surface-2 hover:border-white/20",
          );

          return (
            <motion.div
              key={pkg.id}
              className={classes}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 px-3 py-1 rounded-full bg-accent text-black text-[10px] font-bold uppercase tracking-wider">
                  Most popular
                </span>
              )}
              <div className="mb-6">
                <span className="text-xs font-medium text-accent uppercase tracking-wider">
                  {pkg.name}
                </span>
                <h3 className="text-3xl md:text-4xl font-light text-white mt-1 mb-2">
                  {pkg.price}
                </h3>
                <p className="text-xs text-muted uppercase tracking-wider">
                  {pkg.period}
                </p>
                <p className="text-sm text-muted-2 mt-3 leading-relaxed">
                  {pkg.tagline}
                </p>
              </div>

              <h5 className="text-xs font-medium text-white uppercase tracking-widest mb-4">
                What's included
              </h5>
              <ul className="space-y-3 mb-8 flex-1">
                {pkg.deliverables.map((d, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-accent/10 text-accent text-[10px] flex-shrink-0 flex items-center justify-center font-bold mt-0.5">
                      ✓
                    </span>
                    {d}
                  </li>
                ))}
              </ul>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-xs text-muted">Revisions</span>
                  <span className="text-sm text-white">{pkg.revisions}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-xs text-muted">Turnaround</span>
                  <span className="text-sm text-white">{pkg.turnaround}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted">Pricing model</span>
                  <span className="text-sm text-white">
                    {pkg.period === "one-time" ? "One-time" : "Monthly"}
                  </span>
                </div>
              </div>

              <Button
                variant={popular ? "primary" : "outline"}
                size="lg"
                className="w-full"
                onClick={() => {
                  if (pkg.id === "premium") alert(CUSTOM_QUOTE.cta);
                }}
              >
                {pkg.cta}
              </Button>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-16 pt-12 border-t border-white/5 flex flex-col items-center gap-4 text-center">
        <h4 className="text-lg font-light text-white">{CUSTOM_QUOTE.title}</h4>
        <p className="text-muted text-sm max-w-xl">
          {CUSTOM_QUOTE.description}
        </p>
        <Button variant="outline" size="lg">
          {CUSTOM_QUOTE.cta}
        </Button>
      </div>

      <div className="mt-10 text-center">
        <p className="text-xs text-muted-2 uppercase tracking-widest">
          Placeholder pricing · Editable in src/data/pricing.ts · Currency: INR
        </p>
      </div>
    </Section>
  );
}
