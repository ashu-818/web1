/* ============================================================
   TESTIMONIALS DATA — EDIT THESE VALUES
   These are clearly marked SAMPLE testimonials. Replace with
   real client reviews before launch. Never present fictional
   testimonials as genuine reviews.
   ============================================================ */

export interface Testimonial {
  id: string;
  name: string; // placeholder
  company: string; // placeholder
  role: string; // placeholder
  feedback: string;
  projectType: string;
  imageUrl?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-01",
    name: "[Client Name]",
    company: "[Company Name]",
    role: "Founder",
    feedback:
      "Exceptional work. They took our brand vision and turned it into a commercial that actually connects. Professional, fast and creatively fearless.",
    projectType: "Commercial Advertisement",
    imageUrl: undefined,
  },
  {
    id: "t-02",
    name: "[Client Name]",
    company: "[Company Name]",
    role: "Marketing Director",
    feedback:
      "Our Reels and Shorts have never performed better. The editing is tight, the captions land, and the pacing keeps people watching.",
    projectType: "Social Media Content",
    imageUrl: undefined,
  },
  {
    id: "t-03",
    name: "[Client Name]",
    company: "[Company Name]",
    role: "Creative Lead",
    feedback:
      "A true creative partner. The brand film they produced elevated how investors and customers see us. Highly recommend.",
    projectType: "Brand Film",
    imageUrl: undefined,
  },
];

export const TESTIMONIAL_NOTICE =
  "Sample testimonials — replace with real client reviews before launch.";
