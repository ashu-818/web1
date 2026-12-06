"use client";

"use strict";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig, NavLink } from "@/lib/siteConfig";

export function Navbar() {
  const [open, setOpen] = useState(false);
  // Prevent hydration mismatch: initialize scrolled based on actual window state
  const [scrolled, setScrolled] = useState(() => {
    if (typeof window !== "undefined") return window.scrollY > 10;
    return false;
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  return (
    <nav
      className={[
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-surface/80 backdrop-blur-md border-b border-white/5"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="#"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              close();
            }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-black font-bold text-sm shadow-lg">
              VX
            </div>
            <span className="font-bold text-xl tracking-tighter text-white">
              STUDIO<span className="text-accent">.VX</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="text-white/70 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link href="#contact" className="hidden lg:inline-flex">
              <Button variant="outline" size="sm">
                Let's Work Together
              </Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden flex items-center gap-3">
            <Link href="#work" onClick={close}>
              <Button variant="outline" size="sm" className="px-3 py-2 text-xs">
                Work
              </Button>
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 text-white hover:text-accent transition-colors"
              aria-label="Open menu"
            >
              {open ? <X size={22} strokeWidth={2.5} /> : <Menu size={22} strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center gap-6 md:hidden"
          onClick={close}
        >
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className="text-3xl font-light text-white/80 hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-8 flex flex-col gap-3">
            <Button variant="primary" size="lg" onClick={close}>
              Explore My Work <ArrowRight size={18} strokeWidth={2} />
            </Button>
            <Button variant="outline" size="lg" onClick={close}>
              Let's Work Together
            </Button>
          </div>
          <div className="mt-12 text-xs text-muted-2 flex gap-6">
            <a
              href={`https://instagram.com/${siteConfig.contact.instagram.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-2 hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href={`https://linkedin.com/in/${siteConfig.contact.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-2 hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`https://youtube.com/@${siteConfig.contact.youtube}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-2 hover:text-white transition-colors"
            >
              YouTube
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
