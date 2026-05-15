import * as Icons from "lucide-react";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import CtaBanner from "@/components/CtaBanner";
import { services } from "@/lib/site";
import { CheckCircle2 } from "lucide-react";

function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = (Icons as any)[name] || Icons.Bug;
  return <Cmp className={className} />;
}

export const metadata = { title: "Services — M V Pest Control" };

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-primary-100 section-primary">
        <div className="container-page grid items-center gap-8 py-10 sm:gap-10 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Our Services"
              title="Targeted pest control, backed by warranty."
              description="Every service is backed by IPCA-approved chemicals, trained technicians, and a written warranty. Free inspection on every booking."
            />
          </div>
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl shadow-premium ring-1 ring-primary-100">
              <Image
                src="/images/services-team-onsite.jpeg"
                alt="M V Pest Control technicians on site"
                width={1280}
                height={960}
                className="h-56 w-full object-cover sm:h-72"
              />
              <div className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-primary-800 shadow-premium backdrop-blur">
                On-site at a customer's home
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-12 sm:py-20">
        <div className="grid gap-10">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="grid gap-5 rounded-3xl border border-primary-100 bg-white p-5 shadow-soft transition-all hover:shadow-premium sm:gap-6 sm:p-10 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-premium sm:h-14 sm:w-14">
                  <Icon name={s.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <h2 className="mt-4 font-display text-xl font-extrabold text-primary-900 sm:mt-5 sm:text-3xl">{s.name}</h2>
                <p className="mt-2 text-sm font-semibold text-primary-700">{s.short}</p>
              </div>
              <div className="lg:col-span-8">
                <p className="text-sm text-primary-700 sm:text-base">{s.description}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-primary-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success-600" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
