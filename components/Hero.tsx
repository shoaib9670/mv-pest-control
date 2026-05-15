import Link from "next/link";
import Image from "next/image";
import { Phone, ShieldCheck, Star, ArrowRight, Sparkles, Award, Clock, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import LeadForm from "./LeadForm";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Premium layered background */}
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/60 via-white to-white" />
        <div className="absolute -top-48 -right-32 h-[36rem] w-[36rem] rounded-full bg-gradient-to-br from-primary-100/50 via-primary-50 to-transparent blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-[32rem] w-[32rem] rounded-full bg-gradient-to-tr from-accent-100/40 via-white/0 to-transparent blur-3xl" />
      </div>
      <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden />

      <div className="container-page relative">
        <div className="grid items-start gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-16">

          {/* ====== LEFT: Content ====== */}
          <div className="lg:col-span-7">
            {/* Social-proof badge with avatar stack */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-primary-200 bg-white/80 px-3 py-1.5 shadow-soft backdrop-blur animate-fade-up">
              <div className="flex -space-x-1.5">
                <span className="h-5 w-5 rounded-full bg-gradient-to-br from-primary-400 to-primary-700 ring-2 ring-white" />
                <span className="h-5 w-5 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 ring-2 ring-white" />
                <span className="h-5 w-5 rounded-full bg-gradient-to-br from-success-400 to-success-600 ring-2 ring-white" />
              </div>
              <span className="text-xs font-semibold text-primary-700">
                Trusted by 10,000+ families · 4.8★ rated
              </span>
            </div>

            {/* Headline */}
            <h1 className="mt-5 font-display text-[2.25rem] font-extrabold leading-[1.05] tracking-tight text-primary-900 sm:text-5xl lg:text-[3.5rem]">
              India's most{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-primary-700 to-primary-500 bg-clip-text text-transparent">trusted</span>
                <span className="absolute bottom-1 left-0 z-0 h-3 w-full rounded-sm bg-accent-200/70" aria-hidden />
              </span>
              <br />pest control experts.
            </h1>

            {/* Subheadline */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-600 sm:text-lg">
              Licensed IPCA member with 20+ years of field experience. Free inspection,
              eco-friendly chemicals, and police-verified technicians — across Delhi NCR &amp; Lucknow.
            </p>

            {/* CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={`tel:${site.phonePrimary}`} className="btn-primary group w-full sm:w-auto">
                <Phone className="h-4 w-4 transition-transform group-hover:rotate-12" />
                Call {site.phoneDisplay}
              </a>
              <Link href="#book" className="btn-outline group w-full sm:w-auto">
                Get Free Inspection
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Value-prop mini cards */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { icon: ShieldCheck, label: "Licensed", sub: "IPCA Member" },
                { icon: Clock, label: "30 mins", sub: "Response time" },
                { icon: Award, label: "Warranty", sub: "Every service" }
              ].map(({ icon: Ic, label, sub }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-primary-100 bg-white/60 p-3 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary-200 hover:bg-white hover:shadow-soft"
                >
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-premium">
                    <Ic className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-primary-900">{label}</p>
                    <p className="truncate text-[11px] text-primary-500">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-primary-100 pt-6">
              <div>
                <div className="flex items-center gap-0.5 text-accent-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                  <span className="ml-1.5 font-display text-sm font-bold text-primary-900">4.8</span>
                </div>
                <p className="mt-1 text-xs text-primary-500">2,300+ Google reviews</p>
              </div>
              <div className="hidden h-8 w-px bg-primary-200 sm:block" aria-hidden />
              <div>
                <p className="font-display text-2xl font-extrabold text-primary-900">{site.yearsExperience}+</p>
                <p className="text-xs text-primary-500">Years experience</p>
              </div>
              <div className="hidden h-8 w-px bg-primary-200 sm:block" aria-hidden />
              <div>
                <p className="font-display text-2xl font-extrabold text-primary-900">{site.customersServed}</p>
                <p className="text-xs text-primary-500">Happy customers</p>
              </div>
            </div>

            {/* Cities served — fills lower-left and reinforces local trust */}
            <div className="mt-6">
              <div className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary-500">
                <MapPin className="h-3.5 w-3.5" /> Serving across
              </div>
              <div className="flex flex-wrap gap-2">
                {site.cities.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center rounded-full border border-primary-200 bg-white/60 px-3 py-1 text-xs font-medium text-primary-700 backdrop-blur transition-all hover:border-primary-300 hover:bg-white hover:shadow-soft"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ====== RIGHT: Image + Lead Form ====== */}
          <div className="lg:col-span-5">
            <div id="book" className="relative">
              {/* Hero image */}
              <div className="relative overflow-hidden rounded-3xl shadow-premium ring-1 ring-primary-100">
                <Image
                  src="/images/hero-tech-customer.jpeg"
                  alt="MV Pest Control technician with happy customer"
                  width={800}
                  height={600}
                  className="h-64 w-full object-cover sm:h-72"
                  priority
                />
                {/* Dark gradient overlay for readable bottom text */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-900/20 to-transparent"
                  aria-hidden
                />

                {/* Top-right IPCA badge */}
                <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 shadow-premium backdrop-blur">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary-700" />
                  <span className="text-[11px] font-bold text-primary-700">IPCA Member</span>
                </div>

                {/* Bottom overlay text */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success-500" />
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-white/90">
                      Available today
                    </p>
                  </div>
                  <p className="mt-1 font-display text-lg font-bold leading-tight text-white sm:text-xl">
                    Police-verified technicians,<br className="hidden sm:block" /> ready to serve.
                  </p>
                </div>
              </div>

              {/* Floating eco chip (desktop only, left side) */}
              <div className="absolute -left-5 top-12 hidden items-center gap-2 rounded-2xl border border-primary-100 bg-white px-3 py-2.5 shadow-premium md:flex">
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-success-50 text-success-700">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-primary-500">Safe for</p>
                  <p className="text-xs font-bold text-primary-900">Kids &amp; Pets</p>
                </div>
              </div>

              {/* Floating lead form — overlaps bottom of image */}
              <div className="relative -mt-8 mx-3 rounded-2xl border border-primary-100 bg-white p-5 shadow-premium sm:mx-6 sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-base font-bold text-primary-900 sm:text-lg">
                      Book Free Inspection
                    </p>
                    <p className="mt-0.5 text-xs text-primary-500">We call within 30 mins</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-success-50 px-2.5 py-1 text-[11px] font-bold text-success-700 ring-1 ring-success-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-success-500" />
                    100% Free
                  </span>
                </div>
                <LeadForm compact />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
