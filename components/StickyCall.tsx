"use client";

import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function StickyCall() {
  return (
    <a
      href={`tel:${site.phonePrimary}`}
      aria-label="Call M V Pest Control"
      className="fixed bottom-5 left-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-primary-500 text-white shadow-premium animate-pulse-ring transition-transform hover:scale-105 md:hidden"
    >
      <Phone className="h-6 w-6" />
    </a>
  );
}
