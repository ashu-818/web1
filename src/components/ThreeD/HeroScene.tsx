"use client";

"use strict";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Three.js is browser-only; dynamic-import with SSR off.
const HeroCanvas = dynamic(
  async () => {
    const mod = await import("./HeroCanvas");
    return mod.HeroCanvas;
  },
  { ssr: false, loading: () => <div className="w-full h-[90vh] bg-black" /> },
);

export function HeroScene() {
  return <HeroCanvas />;
}
