"use client";

"use strict";

import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TESTIMONIALS, TESTIMONIAL_NOTICE } from "@/data/testimonials";

gsap.registerPlugin(ScrollTrigger);

export function Testimonials() {
  useGSAP(() => {
    gsap.from(".testimonial-reveal", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".testimonials-grid",
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });
  }, []);

  return (
    <section className="relative bg-surface py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16 testimonial-reveal">
          <span className="inline-block text-accent text-xs font-medium tracking-widest uppercase mb-3">
            Client feedback
          </span>
          <h2 className="text-5xl md:text-7xl font-light leading-tight tracking-tight text-white mb-4">
            What partners say
          </h2>
          <p className="text-muted text-sm max-w-xs mx-auto uppercase tracking-widest">
            {TESTIMONIAL_NOTICE}
          </p>
        </div>

        <div className="testimonials-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <motion.div
              key={t.id}
              className="testimonial-reveal p-8 rounded-2xl border border-white/10 bg-surface-2 relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="w-10 h-10 rounded-full bg-accent text-black mb-5 flex items-center justify-center font-bold text-[12px]">
                {t.name.charAt(0)}
              </div>
              <p className="text-lg text-white leading-relaxed mb-6 italic">
                "{" "}
                {t.feedback}
              </p>
              <div className="space-y-1">
                <span className="text-sm font-medium text-white">{t.name}</span>
                <span className="text-xs text-accent">{t.company}</span>
                <span className="text-[10px] text-muted-2 uppercase tracking-wider mt-2">
                  {t.projectType}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
