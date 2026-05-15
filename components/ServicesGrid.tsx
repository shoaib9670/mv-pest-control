import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { services, type Service } from "@/lib/site";

export default function ServicesGrid({ items }: { items?: Service[] }) {
  const list = items ?? services;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <Link
          key={s.slug}
          href={`/services#${s.slug}`}
          className="group flex flex-col overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-premium"
        >
          {/* Photo banner */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-primary-50">
            <Image
              src={s.image}
              alt={s.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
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
      ))}
    </div>
  );
}
