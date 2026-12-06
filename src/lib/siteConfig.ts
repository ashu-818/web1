/* ============================================================
   SITE CONFIGURATION — EDIT THESE VALUES
   All real contact details, prices and social links go here.
   ============================================================ */

export const siteConfig = {
  name: "STUDIO.VX",
  tagline: "Cinematic Video Editor & Creative Marketing",
  description:
    "Professional video editing, commercial advertising and digital marketing. I turn ideas into visuals that move people.",
  url: "https://studio.vx",
  ogImage: "/images/og.jpg",

  // Creator / personal brand
  creator: {
    name: "Alex Rivera",
    role: "Video Editor • Creative Director • Digital Marketing",
    bio:
      "I specialize in turning ideas into visuals that move people — from high-end commercials and brand storytelling to short-form social content and motion graphics.",
  },

  // Contact — replace with real values
  contact: {
    email: "hello@studio.vx",
    whatsapp: "+1 555 000 0000",
    instagram: "@studio.vx",
    linkedin: "alex-rivera",
    youtube: "studio-vx",
    location: "Los Angeles, CA",
  },

  // Navigation
  navLinks: [
    { href: "#work", label: "Work" },
    { href: "#services", label: "Services" },
    { href: "#brand", label: "Brand Campaigns" },
    { href: "#pricing", label: "Pricing" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ],

  // Pricing currency
  currency: "INR",
  currencySymbol: "₹",
};

export type NavLink = (typeof siteConfig.navLinks)[number];
