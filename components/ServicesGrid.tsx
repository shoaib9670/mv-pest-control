import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Bird,
  Bug,
  Droplets,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  TreePine,
  type LucideIcon
} from "lucide-react";
import { services, type Service } from "@/lib/site";

const iconMap: Record<string, LucideIcon> = {
  BedDouble,
  Bird,
  Bug,
  Droplets,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  TreePine
};

export default function ServicesGrid({ items }: { items?: Service[] }) {
  const list = items ?? services;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => {
        const Icon = iconMap[s.icon] ?? Bug;

        return (
          <Link
            key={s.slug}
            href={`/services#${s.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-premium"
          >
            {/* Photo banner */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-100">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary-100/70 transition duration-500 group-hover:scale-125" />
              <div className="absolute -bottom-10 -left-8 h-36 w-36 rounded-full bg-accent-200/70 transition duration-500 group-hover:scale-125" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.9),transparent_35%),linear-gradient(135deg,rgba(14,92,61,0.08),transparent_55%)]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-white/80 bg-white/80 text-primary-700 shadow-soft backdrop-blur transition duration-500 group-hover:scale-110 group-hover:text-primary-800">
                  <Icon className="h-12 w-12" strokeWidth={1.8} />
                </div>
              </div>
            </div>

            {/* Card body */}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-lg font-bold text-primary-900 group-hover:text-primary-700">{s.name}</h3>
              <p className="mt-1.5 text-sm text-primary-600">{s.short}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-700 transition-all group-hover:gap-2">
                Learn more
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
