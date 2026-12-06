/* ============================================================
   SERVICES DATA — EDIT THESE VALUES
   ============================================================ */

export interface Service {
  id: string;
  title: string;
  description: string;
  short: string;
  icon: string; // lucide icon name
  color: string; // tailwind color class
  items: string[];
  cta: string;
}

export const SERVICES: Service[] = [
  {
    id: "video-editing",
    title: "Professional Video Editing",
    short: "End-to-end editing for commercials, brand films and long-form content.",
    description:
      "Full post-production from rough cut to final master. Color grading, sound design, pacing and narrative structure tailored to your brand.",
    icon: "Film",
    color: "text-accent",
    items: [
      "Commercial & brand films",
      "Color grading & correction",
      "Sound design & mixing",
      "Multi-camera editing",
      "Narrative structuring",
    ],
    cta: "Learn More",
  },
  {
    id: "short-form",
    title: "Instagram Reels & YouTube Shorts",
    short: "Scroll-stopping short-form content built for mobile-first platforms.",
    description:
      "Vertical 9:16 edits optimized for Reels, Shorts and TikTok. Kinetic typography, captions, trending audio sync and fast-paced cuts.",
    icon: "Smartphone",
    color: "text-purple-400",
    items: [
      "9:16 vertical editing",
      "Kinetic typography",
      "Auto captions & subtitles",
      "Trending audio sync",
      "Platform-specific export",
    ],
    cta: "Learn More",
  },
  {
    id: "commercial",
    title: "Commercial Advertisements",
    short: "High-impact TV and digital commercials that sell.",
    description:
      "Broadcast-quality commercials for TV, YouTube and paid social. From concept to delivery — product shots, lifestyle, motion graphics and sound.",
    icon: "PlayCircle",
    color: "text-cyan-400",
    items: [
      "Product commercials",
      "TV & digital spots",
      "Paid social creative",
      "Motion graphics",
      "Full post-production",
    ],
    cta: "Learn More",
  },
  {
    id: "social-ads",
    title: "Social Media Ad Creatives",
    short: "Scroll-stopping ad creative for paid social campaigns.",
    description:
      "Performance-focused video ads for Meta, TikTok, YouTube and LinkedIn. Built to convert, with hooks in the first 3 seconds.",
    icon: "Target",
    color: "text-pink-400",
    items: [
      "Meta / TikTok ads",
      "Hook-first editing",
      "A/B test variations",
      "Call-to-action overlays",
      "Performance-optimized export",
    ],
    cta: "Learn More",
  },
  {
    id: "motion",
    title: "Motion Graphics",
    short: "Animated graphics, titles and visual effects that elevate your brand.",
    description:
      "2D and 3D motion graphics, logo reveals, lower thirds and visual effects. From subtle motion to full animated sequences.",
    icon: "RefreshCw",
    color: "text-orange-400",
    items: [
      "Logo reveals & idents",
      "Kinetic typography",
      "Lower thirds & titles",
      "2D / 3D animation",
      "Visual effects",
    ],
    cta: "Learn More",
  },
  {
    id: "youtube",
    title: "YouTube Video Editing",
    short: "Polished long-form YouTube content that keeps viewers watching.",
    description:
      "YouTube-specific editing — pacing, retention-focused cuts, B-roll, graphics, captions and thumbnail-supporting frames.",
    icon: "Youtube",
    color: "text-red-400",
    items: [
      "Long-form editing",
      "Retention-focused pacing",
      "B-roll & graphics",
      "Captions & subtitles",
      "End screens & cards",
    ],
    cta: "Learn More",
  },
  {
    id: "brand-promo",
    title: "Brand Promotional Videos",
    short: "Brand stories that connect and convert.",
    description:
      "Promotional videos that communicate brand values, mission and personality. Ideal for websites, LinkedIn and investor decks.",
    icon: "Award",
    color: "text-emerald-400",
    items: [
      "Brand storytelling",
      "Founder interviews",
      "Mission-driven films",
      "Event & launch videos",
      "Investor decks",
    ],
    cta: "Learn More",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing Creative Support",
    short: "Marketing-focused video production for campaigns and strategy.",
    description:
      "Video creative aligned to your content strategy and campaign goals. Optimization for each platform and measurable creative.",
    icon: "BarChart3",
    color: "text-blue-400",
    items: [
      "Content strategy support",
      "Campaign creatives",
      "Content optimization",
      "Multi-platform adapt",
      "Marketing-focused production",
    ],
    cta: "Learn More",
  },
];

export type ServiceId = (typeof SERVICES)[number]["id"];
