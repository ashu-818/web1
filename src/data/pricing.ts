/* ============================================================
   PRICING DATA — EDIT THESE VALUES
   Prices are clearly marked placeholders. Replace "₹X,XXX"
   with your real rates. Currency: INR.
   ============================================================ */

export interface PricingFeature {
  label: string;
  included: boolean;
}

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  price: string; // placeholder, e.g. "Starting at ₹25,000"
  period: string; // "one-time" | "per month"
  popular: boolean;
  color: string;
  deliverables: string[];
  features: PricingFeature[];
  revisions: string; // e.g. "2 rounds"
  turnaround: string; // e.g. "5–7 business days"
  cta: string;
}

export const PRICING: PricingPackage[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For short-form social content",
    price: "Starting at ₹15,000",
    period: "one-time",
    popular: false,
    color: "border-muted-2/50",
    deliverables: [
      "1 short-form video (up to 60s)",
      "Basic transitions & cuts",
      "Captions and subtitles",
      "Basic sound design",
      "Social media export (9:16 / 1:1)",
    ],
    features: [
      { label: "Up to 60 seconds", included: true },
      { label: "Basic transitions", included: true },
      { label: "Captions & subtitles", included: true },
      { label: "Basic sound design", included: true },
      { label: "Motion graphics", included: false },
      { label: "Color grading", included: false },
      { label: "Multiple export formats", included: false },
      { label: "Priority communication", included: false },
    ],
    revisions: "1 round",
    turnaround: "3–5 business days",
    cta: "Get Started",
  },
  {
    id: "professional",
    name: "Professional",
    tagline: "For brands & creators",
    price: "Starting at ₹45,000",
    period: "one-time",
    popular: true,
    color: "border-accent/50",
    deliverables: [
      "1 advanced edit (up to 5 minutes)",
      "Cinematic transitions",
      "Motion graphics",
      "Sound design",
      "Color grading",
      "Multiple export formats",
    ],
    features: [
      { label: "Up to 5 minutes", included: true },
      { label: "Basic transitions", included: true },
      { label: "Captions & subtitles", included: true },
      { label: "Basic sound design", included: true },
      { label: "Motion graphics", included: true },
      { label: "Color grading", included: true },
      { label: "Multiple export formats", included: true },
      { label: "Priority communication", included: false },
    ],
    revisions: "2 rounds",
    turnaround: "7–10 business days",
    cta: "Choose Package",
  },
  {
    id: "premium",
    name: "Premium / Brand Campaign",
    tagline: "Full commercial campaigns",
    price: "Starting at ₹1,20,000",
    period: "one-time",
    popular: false,
    color: "border-accent-2/50",
    deliverables: [
      "Commercial video editing",
      "Creative direction",
      "Advanced motion graphics",
      "Brand-focused visuals",
      "Advertising creatives",
      "Priority communication",
    ],
    features: [
      { label: "Up to 10 minutes", included: true },
      { label: "Cinematic transitions", included: true },
      { label: "Captions & subtitles", included: true },
      { label: "Advanced sound design", included: true },
      { label: "Advanced motion graphics", included: true },
      { label: "Color grading", included: true },
      { label: "Multiple export formats", included: true },
      { label: "Priority communication", included: true },
    ],
    revisions: "3 rounds",
    turnaround: "10–15 business days",
    cta: "Request Quote",
  },
];

export const CUSTOM_QUOTE = {
  title: "Custom Quote",
  description:
    "For larger productions, ongoing retainers or full brand campaigns. Get a tailored proposal based on your scope.",
  cta: "Request a custom quote",
};
