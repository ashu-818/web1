"use client";

"use strict";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, Play, Camera, Link, Globe } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

type FormData = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  details: string;
};

const SERVICES_OPTIONS = [
  "Professional Video Editing",
  "Instagram Reels & YouTube Shorts",
  "Commercial Advertisements",
  "Social Media Ad Creatives",
  "Motion Graphics",
  "YouTube Video Editing",
  "Brand Promotional Videos",
  "Digital Marketing Creative Support",
];

const BUDGET_OPTIONS = [
  "Under ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹2,50,000",
  "₹2,50,000 – ₹5,00,000",
  "₹5,00,000+",
  "Not sure / Custom quote",
];

export function Contact() {
  useGSAP(() => {
    gsap.from(".contact-reveal", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-wrapper",
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });
  }, []);

  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    details: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const validate = useCallback(() => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.company.trim()) e.company = "Brand / company is required";
    if (!form.service) e.service = "Please select a service";
    if (!form.budget) e.budget = "Please select a budget";
    if (!form.details.trim()) e.details = "Please describe your project";
    setErrors(e);
    return Object.keys(e).length === 0;
  }, [form]);

  const handleChange = (k: keyof FormData) => (val: string) => {
    setForm((prev) => ({ ...prev, [k]: val }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");

    // NOTE: This frontend is NOT connected to a backend. Replace the
    // setTimeout below with a real fetch to your API route / server action.
    setTimeout(() => {
      setStatus("success");
      setSubmitMessage(
        "Thanks! Your message has been received. We'll get back to you shortly.",
      );
      setForm({ name: "", email: "", company: "", service: "", budget: "", details: "" });
    }, 1200);
  };

  return (
    <Section id="contact" padding="xl">
      <div className="contact-wrapper max-w-5xl mx-auto px-4 lg:px-8 relative z-10">
        <SectionHeader
          title="Have a project? Let's make it unforgettable."
          subtitle="Tell me about your video or marketing project and I'll get back to you with a custom proposal."
          textAlign="left"
        />

        <div className="contact-reveal mt-16 lg:mt-24 grid lg:grid-cols-12 gap-12">
          {/* Form */}
          <div className="lg:col-span-7 space-y-6">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <Field
                  label="Full name"
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange("name")}
                  error={errors.name}
                  required
                />
                <Field
                  label="Email"
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  error={errors.email}
                  required
                />
              </div>
              <Field
                label="Brand / company"
                id="company"
                type="text"
                value={form.company}
                onChange={handleChange("company")}
                error={errors.company}
              />
              <Field
                label="Service required"
                id="service"
                type="select"
                value={form.service}
                onChange={handleChange("service")}
                error={errors.service}
              >
                <option value="">Select a service</option>
                {SERVICES_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </Field>
              <Field
                label="Project budget"
                id="budget"
                type="select"
                value={form.budget}
                onChange={handleChange("budget")}
                error={errors.budget}
              >
                <option value="">Select a budget range</option>
                {BUDGET_OPTIONS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </Field>
              <Field
                label="Project details"
                id="details"
                type="textarea"
                rows={5}
                value={form.details}
                onChange={handleChange("details")}
                error={errors.details}
                placeholder="Tell me about your video, goals, timeline and any references."
              />
              <Button type="submit" variant="primary" size="lg" disabled={status === "submitting"} className="w-full">
                {status === "submitting" ? "Sending…" : "Send message"}
              </Button>
            </form>

            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400"
              >
                <span className="font-medium">{submitMessage}</span>
              </motion.div>
            )}
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-2xl border border-red-500/20 bg-red-500/5 text-red-400"
              >
                <span className="font-medium">
                  Something went wrong. Please email us directly at{" "}
                  <a href={`mailto:${siteConfig.contact.email}`} className="underline">
                    {siteConfig.contact.email}
                  </a>
                </span>
              </motion.div>
            )}

            <p className="text-xs text-muted-2 mt-6">
              This form is frontend-only until a backend endpoint is connected.
              Edit src/components/Contact.tsx to integrate your API.
            </p>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="space-y-6">
              <ContactCard
                icon={<Mail size={20} strokeWidth={2} />}
                title="Email"
                value={siteConfig.contact.email}
                href={`mailto:${siteConfig.contact.email}`}
              />
              <ContactCard
                icon={<Phone size={20} strokeWidth={2} />}
                title="WhatsApp"
                value={siteConfig.contact.whatsapp}
                href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`}
              />
              <ContactCard
                icon={<Play size={20} strokeWidth={2} />}
                title="YouTube"
                value={siteConfig.contact.youtube}
                href={`https://youtube.com/@${siteConfig.contact.youtube}`}
              />
            </div>

            <div className="border-t border-white/10 pt-8">
              <p className="text-xs font-medium text-white uppercase tracking-widest mb-4">Social</p>
              <div className="flex gap-4">
                <SocialLink
                  href={`https://instagram.com/${siteConfig.contact.instagram.replace("@", "")}`}
                  label="Instagram"
                  Icon={Camera}
                />
                <SocialLink
                  href={`https://linkedin.com/in/${siteConfig.contact.linkedin}`}
                  label="LinkedIn"
                  Icon={Link}
                />
                <SocialLink
                  href={`https://youtube.com/@${siteConfig.contact.youtube}`}
                  label="YouTube"
                  Icon={Play}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Field({
  label,
  id,
  type,
  value,
  onChange,
  error,
  required,
  rows,
  placeholder,
  children,
}: {
  label: string;
  id: string;
  type: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  required?: boolean;
  rows?: number;
  placeholder?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="text-sm font-medium text-white flex items-center gap-1"
      >
        {label}{required && <span className="text-accent">*</span>}
      </label>
      {children ? (
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full rounded-xl border py-3 px-4 bg-surface focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent transition ${
            error ? "border-red-500" : "border-white/10 text-white"
          }`}
        >
          {children}
        </select>
      ) : (
        <textarea
          id={id}
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full rounded-xl border py-3 px-4 bg-surface focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent transition resize-none ${
            error ? "border-red-500" : "border-white/10 text-white"
          }`}
        />
      )}
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}

function ContactCard({ icon, title, value, href }: any) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-surface-2 hover:border-white/20 transition"
    >
      <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-xs text-muted uppercase tracking-wider">{title}</p>
        <p className="text-sm text-white truncate">{value}</p>
      </div>
    </a>
  );
}

function SocialLink({ href, label, Icon: IconComp }: any) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-lg border border-white/10 bg-surface-2 flex items-center justify-center text-white hover:text-accent hover:border-accent/50 transition"
    >
      <IconComp size={18} strokeWidth={2} />
    </a>
  );
}
