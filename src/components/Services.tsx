"use client";

"use strict";

import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES, ServiceId } from "@/data/services";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

function Icon({ id, size = 28, strokeWidth = 2 }: { id: ServiceId; size?: number; strokeWidth?: number }) {
  const parts: Record<ServiceId, string> = {
    "video-editing": `<rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="13" r="4" />`,
    "short-form": `<rect x="2" y="4" width="20" height="16" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" />`,
    commercial: `<circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16" />`,
    "social-ads": `<circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />`,
    motion: `<path d="M1 4v4h4" /><path d="M12 18a6 6 0 1 0 0-12" />`,
    youtube: `<path d="M22.54 6.42 2 12l20.54 5.58" /><path d="M10 12.53 5 8l5-4.53z" /><path d="M18.54 12l-5 4.53 5 4.53z" />`,
    "brand-promo": `<circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />`,
    "digital-marketing": `<line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />`,
  };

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
      dangerouslySetInnerHTML={{ __html: parts[id] }}
    />
  );
}

export function Services() {
  useGSAP(() => {
    gsap.from(".service-reveal", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".services-grid",
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });
  }, []);

  return (
    <Section id="services" padding="xl">
      <SectionHeader
        title="Services"
        subtitle="Professional video editing, commercial advertising, short-form content, motion graphics and digital marketing creative support."
      />

      <div className="services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
        {SERVICES.map((service) => (
          <motion.div
            key={service.id}
            className="service-reveal group relative p-7 rounded-2xl border border-white/10 bg-surface-2 hover:border-accent/40 hover:bg-surface-3 transition-all duration-500"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-black transition-colors">
              <Icon id={service.id} />
            </div>
            <h4 className="text-lg font-light text-white mb-3">{service.title}</h4>
            <p className="text-muted text-sm leading-relaxed mb-6">{service.short}</p>
            <div className="flex-1"></div>
            <ul className="space-y-2 mb-6 text-xs text-muted-2">
              {service.items.map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <Button variant="outline" size="sm" className="w-full" asChild={true}>
              <Link href="#contact">{service.cta}</Link>
            </Button>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
