"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { site } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-primary-200 bg-white/95 backdrop-blur-md shadow-soft">
      <div className="container-page flex h-16 items-center justify-between gap-2">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-primary-100 shadow-premium sm:h-10 sm:w-10">
            <Image src="/images/logo.jpeg" alt="M V Pest Control" fill sizes="40px" className="object-cover" priority />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate font-display text-sm font-extrabold text-primary-900 sm:text-base">M V Pest Control</p>
            <p className="hidden text-[11px] uppercase tracking-wider text-primary-600 sm:block">Termite Specialist · Since 2015</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-primary-700 transition hover:text-primary-900 hover:font-semibold">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={`tel:${site.phonePrimary}`} className="btn-primary">
            <Phone className="h-4 w-4" /> {site.phoneDisplay}
          </a>
        </div>

        {/* Mobile: quick call + menu toggle */}
        <div className="flex items-center gap-1 md:hidden">
          <a
            href={`tel:${site.phonePrimary}`}
            aria-label="Call now"
            className="grid h-10 w-10 place-items-center rounded-full bg-primary-500 text-white shadow-premium transition-all hover:bg-primary-600 hover:shadow-xl active:scale-95"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full text-primary-700 transition-all hover:bg-primary-50 hover:text-primary-900"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-primary-200 bg-white/95 backdrop-blur-md">
          <div className="container-page flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-primary-700 hover:bg-primary-50 hover:text-primary-900 hover:font-semibold transition-all"
              >
                {l.label}
              </Link>
            ))}
            <a href={`tel:${site.phonePrimary}`} className="btn-primary mt-3">
              <Phone className="h-4 w-4" /> Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
