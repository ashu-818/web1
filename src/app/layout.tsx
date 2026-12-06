import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "STUDIO.VX — Cinematic Video Editor & Creative Marketing",
  description:
    "Professional video editing, commercial advertising and digital marketing. I turn ideas into visuals that move people.",
  openGraph: {
    title: "STUDIO.VX — Cinematic Video Editor & Creative Marketing",
    description:
      "Professional video editing, commercial advertising & digital marketing portfolio.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "STUDIO.VX — Cinematic Video Editor & Creative Marketing",
  },
};

export default function RootLayout({
  children,
}: React.PropsWithChildren<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col selection:bg-accent selection:text-black">{children}</body>
    </html>
  );
}
