/* ============================================================
   VIDEO PORTFOLIO DATA — EDIT / REPLACE THESE VALUES
   Replace `videoUrl` and `posterUrl` with your real assets.
   All videos here are genuine MP4 files hosted locally under
   /public/videos so they play directly in the browser.
   ============================================================ */

export type VideoCategory =
  | "commercial"
  | "brand"
  | "social"
  | "youtube"
  | "reel"
  | "cinematic"
  | "gaming"
  | "motion";

export interface Video {
  id: string;
  title: string;
  category: VideoCategory;
  categoryLabel: string;
  description: string;
  videoUrl: string; // /videos/xxx.mp4
  posterUrl: string; // /images/posters/xxx.jpg
  aspect: "16:9" | "9:16";
  duration: string; // e.g. "0:45"
  featured: boolean;
  client?: string;
  platform?: string;
  services?: string[];
}

export const VIDEOS: Video[] = [
  {
    id: "com-01",
    title: "Lumina — Product Commercial",
    category: "commercial",
    categoryLabel: "Commercial Advertisements",
    description: "A premium product commercial for Lumina skincare, blending macro product shots with cinematic lighting and slow motion.",
    videoUrl: "/videos/commercial-ad.mp4",
    posterUrl: "/images/posters/commercial-ad.jpg",
    aspect: "16:9",
    duration: "1:12",
    featured: true,
    client: "Lumina Skincare",
    platform: "TV • YouTube • Instagram",
    services: ["Product commercial", "Cinematic edit", "Color grading"],
  },
  {
    id: "brand-01",
    title: "Nova Studio — Brand Film",
    category: "brand",
    categoryLabel: "Brand Promotions",
    description: "Brand storytelling film for Nova Studio, a creative agency. Emotive, fast-paced, built around founder interviews and b-roll.",
    videoUrl: "/videos/brand-promo.mp4",
    posterUrl: "/images/posters/brand-promo.jpg",
    aspect: "16:9",
    duration: "2:04",
    featured: true,
    client: "Nova Studio",
    platform: "Website • LinkedIn",
    services: ["Brand storytelling", "Cinematic edit", "Motion graphics"],
  },
  {
    id: "reel-01",
    title: "Summer Drop — Instagram Reel",
    category: "reel",
    categoryLabel: "Social Media Advertisements",
    description: "High-energy 9:16 fashion reel for a clothing launch. Quick cuts, kinetic typography, synced to music.",
    videoUrl: "/videos/instagram-reel.mp4",
    posterUrl: "/images/posters/instagram-reel.jpg",
    aspect: "9:16",
    duration: "0:30",
    featured: true,
    client: "Thread & Co.",
    platform: "Instagram Reels • TikTok",
    services: ["Short-form content", "Kinetic type", "Social ad creative"],
  },
  {
    id: "yt-01",
    title: "Tech Review Deep Dive",
    category: "youtube",
    categoryLabel: "YouTube Videos",
    description: "Long-form YouTube tech review with A-roll, B-roll, on-screen graphics and clean pacing.",
    videoUrl: "/videos/youtube-video.mp4",
    posterUrl: "/images/posters/youtube-video.jpg",
    aspect: "16:9",
    duration: "12:30",
    featured: false,
    client: "Gadget Lab",
    platform: "YouTube",
    services: ["YouTube editing", "Motion graphics", "Sound design"],
  },
  {
    id: "cin-01",
    title: "Midnight Drive — Cinematic Edit",
    category: "cinematic",
    categoryLabel: "Cinematic Edits",
    description: "Moody, atmospheric night-drive cinematic edit. Color-graded for depth, with a custom sound design bed.",
    videoUrl: "/videos/cinematic-edit.mp4",
    posterUrl: "/images/posters/cinematic-edit.jpg",
    aspect: "16:9",
    duration: "0:58",
    featured: false,
    client: "Personal project",
    platform: "Vimeo • Instagram",
    services: ["Cinematic edit", "Color grading", "Sound design"],
  },
  {
    id: "game-01",
    title: "Apex Clutch — Gaming Edit",
    category: "gaming",
    categoryLabel: "Gaming Edits",
    description: "Fast-cut gaming highlight edit with impact titles, motion tracking and synced sound effects.",
    videoUrl: "/videos/gaming-edit.mp4",
    posterUrl: "/images/posters/gaming-edit.jpg",
    aspect: "16:9",
    duration: "1:05",
    featured: false,
    client: "Streamer Koda",
    platform: "YouTube • Twitch",
    services: ["Gaming edit", "Motion graphics", "Sound design"],
  },
  {
    id: "mot-01",
    title: "Logo Reveal — Motion Graphics",
    category: "motion",
    categoryLabel: "Motion Graphics",
    description: "3D logo reveal and motion graphics package for a fintech startup. Built in Cinema 4D / After Effects style.",
    videoUrl: "/videos/motion-graphics.mp4",
    posterUrl: "/images/posters/motion-graphics.jpg",
    aspect: "16:9",
    duration: "0:22",
    featured: false,
    client: "Finova",
    platform: "Website • Social",
    services: ["Motion graphics", "3D animation", "Brand identity"],
  },
  {
    id: "social-01",
    title: "Flash Sale — Social Ad",
    category: "social",
    categoryLabel: "Social Media Advertisements",
    description: "Vertical social advertisement for a flash sale campaign. Bold typography, product close-ups, urgency-driven pacing.",
    videoUrl: "/videos/social-ad.mp4",
    posterUrl: "/images/posters/social-ad.jpg",
    aspect: "9:16",
    duration: "0:15",
    featured: false,
    client: "Urban Cart",
    platform: "Instagram • Facebook • YouTube Ads",
    services: ["Social ad creative", "Short-form promo", "Motion graphics"],
  },
  {
    id: "short-01",
    title: "30-Second Tech Tip",
    category: "youtube",
    categoryLabel: "YouTube Videos",
    description: "YouTube Shorts-style vertical tech tip. Clean, punchy, captioned for sound-off viewing.",
    videoUrl: "/videos/youtube-short.mp4",
    posterUrl: "/images/posters/youtube-short.jpg",
    aspect: "9:16",
    duration: "0:58",
    featured: false,
    client: "Tech Daily",
    platform: "YouTube Shorts",
    services: ["Short-form content", "Captions", "Social ad creative"],
  },
];

export const CATEGORIES = [
  { key: "all", label: "All Projects" },
  { key: "commercial", label: "Commercial Advertisements" },
  { key: "brand", label: "Brand Promotions" },
  { key: "social", label: "Social Media Advertisements" },
  { key: "youtube", label: "YouTube Videos" },
  { key: "reel", label: "Instagram Reels" },
  { key: "cinematic", label: "Cinematic Edits" },
  { key: "gaming", label: "Gaming Edits" },
  { key: "motion", label: "Motion Graphics" },
] as const;
