import { Phone, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export default function CtaBanner() {
  return (
    <section className="container-page py-10 sm:py-14">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 p-6 text-white shadow-glow sm:p-12">
        <div className="grid gap-6 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
              Pests in your home? Don't wait.
            </h3>
            <p className="mt-2 text-brand-50">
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
    </section>
  );
}
