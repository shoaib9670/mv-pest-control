import Link from "next/link";
import Image from "next/image";
import { Phone, ShieldCheck, Star, CheckCircle2, ArrowRight, Leaf, Droplets } from "lucide-react";
import { site } from "@/lib/site";
import LeadForm from "./LeadForm";

export default function Hero() {
  return (
    <section className="relative overflow-hidden section-primary pb-20 sm:pb-32">
      {/* Decorative gradient blobs */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-64 w-64 rounded-full bg-primary-200/40 blur-3xl sm:h-[28rem] sm:w-[28rem]" aria-hidden />
      <div className="pointer-events-none absolute -right-40 top-10 h-72 w-72 rounded-full bg-accent-200/25 blur-3xl sm:h-[34rem] sm:w-[34rem]" aria-hidden />
      <div className="pointer-events-none absolute bottom-10 left-1/3 h-56 w-56 rounded-full bg-primary-300/25 blur-3xl sm:h-72 sm:w-72" aria-hidden />

      {/* Subtle dot grid */}
      <div className="absolute inset-0 grid-pattern opacity-40" aria-hidden />

      {/* Niche-themed floating SVG decorations (desktop-only clutter, lighter on mobile) */}
      <svg className="pointer-events-none absolute left-3 top-20 h-8 w-8 text-primary-500/35 animate-float-slow sm:left-6 sm:top-28 sm:h-12 sm:w-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M11 20A7 7 0 0 1 4 13c0-4 3-8 8-9 1 4 0 8-3 11M11 20l4-7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg className="pointer-events-none absolute right-4 top-6 h-7 w-7 text-accent-500/50 animate-float sm:right-[42%] sm:top-10 sm:h-9 sm:w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" strokeLinecap="round" />
      </svg>
      <svg className="pointer-events-none absolute bottom-40 left-10 hidden h-14 w-14 text-primary-600/20 animate-float sm:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg className="pointer-events-none absolute left-[44%] bottom-44 hidden h-10 w-10 text-primary-400/30 animate-float-slow lg:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M12 2c2.5 4 5 7 5 11a5 5 0 1 1-10 0c0-4 2.5-7 5-11z" strokeLinejoin="round" />
      </svg>

      {/* Hexagon honeycomb cluster top-right */}
      <svg className="pointer-events-none absolute right-2 top-32 h-40 w-40 text-primary-300/25 animate-spin-slow hidden md:block" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
        <polygon points="50,5 90,27 90,73 50,95 10,73 10,27" />
        <polygon points="50,20 75,35 75,65 50,80 25,65 25,35" />
        <polygon points="50,35 60,42 60,58 50,65 40,58 40,42" />
      </svg>

      <div className="container-page relative grid items-center gap-8 py-10 sm:gap-10 sm:py-14 lg:grid-cols-12 lg:py-20">
        {/* LEFT: Headline & CTAs */}
        <div className="lg:col-span-7">
          <span className="chip animate-fade-up">
            <ShieldCheck className="h-3.5 w-3.5" /> Licensed · IPCA Member · Since 2015
          </span>
          <h1 className="mt-4 font-display text-[2rem] font-extrabold leading-[1.08] tracking-tight text-primary-900 sm:text-5xl lg:text-6xl">
            Pest-free homes,<br />
            <span className="relative inline-block bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 bg-clip-text text-transparent">
              guaranteed.
              <svg className="absolute -bottom-2 left-0 h-3 w-full text-accent-400" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                <path d="M2,6 Q50,0 100,6 T198,6" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-primary-600 sm:text-lg">
            Protect your family from dengue, malaria, termites and more. Free inspection, eco-friendly
            chemicals, and police-verified technicians across Delhi NCR &amp; Lucknow.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a href={`tel:${site.phonePrimary}`} className="btn-primary w-full sm:w-auto">
              <Phone className="h-4 w-4" /> Call {site.phoneDisplay}
            </a>
            <Link href="/services" className="btn-secondary w-full sm:w-auto">
              View Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, t: "Free site inspection" },
              { icon: Leaf, t: "Eco-friendly methods" },
              { icon: CheckCircle2, t: "Service warranty" }
            ].map(({ icon: Ic, t }) => (
              <li key={t} className="flex items-center gap-2 text-sm font-medium text-primary-700">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary-50 text-primary-700">
                  <Ic className="h-4 w-4" />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
            <div>
              <div className="flex items-center gap-1 text-accent-500">
                {Array.from({ length: 5 }).map((_, i) => (<Star key={i} className="h-4 w-4 fill-current" />))}
              </div>
              <p className="mt-1 text-xs text-primary-600">4.8/5 from 2,300+ customers</p>
            </div>
            <div className="hidden h-10 w-px bg-primary-200 sm:block" />
            <div className="hidden sm:block">
              <p className="font-display text-xl font-extrabold text-primary-900">{site.yearsExperience}+ yrs</p>
              <p className="text-xs text-primary-600">field experience</p>
            </div>
            <div className="hidden h-10 w-px bg-primary-200 sm:block" />
            <div className="hidden sm:block">
              <p className="font-display text-xl font-extrabold text-primary-900">{site.customersServed}</p>
              <p className="text-xs text-primary-600">homes &amp; offices</p>
            </div>
          </div>
        </div>

        {/* RIGHT: Stylish framed image + lead form */}
        <div className="lg:col-span-5">
          <div className="relative mb-8">
            {/* Decorative offset gradient frame */}
            <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-gradient-to-br from-primary-400 via-primary-500 to-accent-500 opacity-20 blur-sm" aria-hidden />
            <div className="absolute -inset-1 -rotate-1 rounded-[1.75rem] bg-gradient-to-tr from-accent-300 to-primary-300 opacity-30" aria-hidden />

            <div className="relative overflow-hidden rounded-3xl shadow-soft ring-1 ring-white">
              <Image
                src="/images/hero-tech-customer.jpeg"
                alt="M V Pest Control technician with happy customer"
                width={800}
                height={600}
                className="h-56 w-full object-cover sm:h-80"
                priority
              />

              {/* Soft gradient overlay for legibility */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-900/40 via-transparent to-transparent" aria-hidden />

              {/* Top-right floating badge */}
              <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-primary-700 shadow-premium backdrop-blur">
                <ShieldCheck className="h-3.5 w-3.5" /> IPCA Member
              </div>

              {/* Bottom-left badge */}
              <div className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-primary-800 shadow-premium backdrop-blur">
                <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-accent-500 animate-pulse" />
                Trained · uniformed · police-verified
              </div>
            </div>

            {/* Floating eco-friendly chip */}
            <div className="absolute -bottom-5 -right-3 hidden items-center gap-2 rounded-2xl border border-primary-100 bg-white px-4 py-3 shadow-premium sm:flex">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-success-50 text-success-700">
                <Leaf className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-primary-500">Eco-friendly</p>
                <p className="text-sm font-bold text-primary-900">100% Safe</p>
              </div>
            </div>

            {/* Floating chemical-approval chip */}
            <div className="absolute -left-4 top-6 hidden items-center gap-2 rounded-2xl border border-accent-100 bg-white px-3 py-2 shadow-premium md:flex">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-accent-50 text-accent-700">
                <Droplets className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-primary-500">Approved</p>
                <p className="text-xs font-bold text-primary-900">IPCA Chemicals</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl border border-primary-200 bg-white/95 p-6 shadow-premium backdrop-blur">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-display text-lg font-bold text-primary-900">Book a Free Inspection</p>
              <span className="rounded-full bg-accent-100 px-2.5 py-1 text-xs font-semibold text-accent-700">No charges</span>
            </div>
            <LeadForm compact />
          </div>
        </div>
      </div>

      {/* Wave SVG divider — flows into next section */}
      <svg className="absolute bottom-0 left-0 right-0 h-16 w-full text-primary-50 sm:h-20" viewBox="0 0 1440 80" fill="currentColor" preserveAspectRatio="none" aria-hidden>
        <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" />
      </svg>
    </section>
  );
}
