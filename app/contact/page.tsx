import SectionHeading from "@/components/SectionHeading";
import LeadForm from "@/components/LeadForm";
import { site } from "@/lib/site";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";

export const metadata = { title: "Contact — M V Pest Control" };

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-slate-100 bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-page py-10 sm:py-20">
          <SectionHeading
            eyebrow="Contact Us"
            title="Talk to us. We'll be there today."
            description="Our team is on call from 8 AM to 9 PM, every day. Free inspection, no obligation."
          />
        </div>
      </section>

      <section className="container-page py-12 sm:py-20">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="grid gap-5">
              <a href={`tel:${site.phonePrimary}`} className="card flex items-start gap-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700"><Phone className="h-5 w-5" /></div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Call</p>
                  <p className="font-display text-lg font-bold">{site.phoneDisplay}</p>
                  <p className="text-sm text-slate-600">Also: +91 {site.phoneSecondary}</p>
                </div>
              </a>

              <a
                href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer"
                className="card flex items-start gap-4"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><MessageCircle className="h-5 w-5" /></div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">WhatsApp</p>
                  <p className="font-display text-lg font-bold">Chat with us</p>
                  <p className="text-sm text-slate-600">Replies within 5 minutes</p>
                </div>
              </a>

              <a href={`mailto:${site.email}`} className="card flex items-start gap-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent-50 text-accent-700"><Mail className="h-5 w-5" /></div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Email</p>
                  <p className="break-all font-display text-base font-bold">{site.email}</p>
                </div>
              </a>

              <div className="card flex items-start gap-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-slate-700"><MapPin className="h-5 w-5" /></div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Office</p>
                  <p className="font-display text-base font-bold">Greater Noida HQ</p>
                  <p className="text-sm text-slate-600">{site.address}</p>
                </div>
              </div>

              <div className="card flex items-start gap-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-slate-700"><Clock className="h-5 w-5" /></div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Hours</p>
                  <p className="font-display text-base font-bold">Mon–Sun · 8 AM – 9 PM</p>
                  <p className="text-sm text-slate-600">Emergency response 24/7 in NCR</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft sm:p-8">
              <h3 className="font-display text-xl font-extrabold">Request a Free Inspection</h3>
              <p className="mt-1 text-sm text-slate-600">Fill in your details. We call within 30 minutes.</p>
              <div className="mt-6">
                <LeadForm />
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl border border-slate-100 shadow-soft">
              <iframe
                title="M V Pest Control Location"
                src="https://maps-api-ssl.google.com/maps?hl=en-US&ll=28.62726,77.415979&output=embed&q=MAIN+ROAD+Taj+Highway,+Gol+Chakkar,+near+TIGRI,+Noida,+Uttar+Pradesh+201301,+India+(MV+Pest+Control)&z=16"
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
