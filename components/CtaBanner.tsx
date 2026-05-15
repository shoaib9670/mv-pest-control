import { Phone, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export default function CtaBanner() {
  return (
    <section className="container-page py-10 sm:py-14">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 p-6 text-white shadow-premium sm:p-12">
        {/* Subtle decorative pattern */}
        <div className="pointer-events-none absolute inset-0 opacity-10" aria-hidden>
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-400 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primary-300 blur-3xl" />
        </div>
        <div className="relative">
        <div className="grid gap-6 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
              Pests in your home? Don't wait.
            </h3>
            <p className="mt-2 text-primary-100">
              Get a free same-day inspection. Our team responds within 30 minutes across NCR.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap md:justify-end">
            <a href={`tel:${site.phonePrimary}`} className="btn-accent w-full sm:w-auto">
              <Phone className="h-4 w-4" /> Call {site.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
