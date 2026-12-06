/* ============================================================
   BRAND CAMPAIGNS DATA — EDIT THESE VALUES
   All clients and results are clearly marked placeholders.
   Do not present fictional testimonials as genuine reviews.
   ============================================================ */

export interface Campaign {
  id: string;
  brand: string; // placeholder
  title: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  aspect: "16:9" | "9:16";
  services: string[];
  platform: string;
  objective: string;
  results: string; // placeholder
  category: string;
}

export const CAMPAIGNS: Campaign[] = [
  {
    id: "camp-01",
    brand: "[Brand Name]",
    title: "Lumina Skincare Launch",
    description:
      "A full-funnel launch campaign for Lumina's premium skincare line. Hero commercial, social cuts and paid ads across Meta and YouTube.",
    videoUrl: "/videos/commercial-ad.mp4",
    posterUrl: "/images/posters/commercial-ad.jpg",
    aspect: "16:9",
    services: ["Commercial production", "Social ads", "Color grading"],
    platform: "TV • YouTube • Instagram • Meta Ads",
    objective: "Brand awareness and pre-order sales",
    results: "[Results placeholder — e.g. +X% sales]",
    category: "Beauty",
  },
  {
    id: "camp-02",
    brand: "[Brand Name]",
    title: "Nova Studio Brand Film",
    description:
      "Emotive brand storytelling film positioning Nova Studio as a leading creative agency. Used on website, LinkedIn and investor decks.",
    videoUrl: "/videos/brand-promo.mp4",
    posterUrl: "/images/posters/brand-promo.jpg",
    aspect: "16:9",
    services: ["Brand storytelling", "Cinematic edit", "Motion graphics"],
    platform: "Website • LinkedIn",
    objective: "Brand positioning & investor trust",
    results: "[Results placeholder — e.g. +X% inquiries]",
    category: "Agency",
  },
  {
    id: "camp-03",
    brand: "[Brand Name]",
    title: "Thread & Co. Summer Drop",
    description:
      "High-energy social campaign for a fashion collection launch. Series of 9:16 reels and static assets for Instagram and TikTok.",
    videoUrl: "/videos/instagram-reel.mp4",
    posterUrl: "/images/posters/instagram-reel.jpg",
    aspect: "9:16",
    services: ["Short-form content", "Kinetic type", "Social ad creative"],
    platform: "Instagram Reels • TikTok",
    objective: "Collection sell-through",
    results: "[Results placeholder — e.g. +X% engagement]",
    category: "Fashion",
  },
];
