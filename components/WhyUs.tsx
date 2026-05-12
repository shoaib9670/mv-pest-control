import * as Icons from "lucide-react";
import { whyChooseUs } from "@/lib/site";

function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = (Icons as any)[name] || Icons.ShieldCheck;
  return <Cmp className={className} />;
}

export default function WhyUs() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {whyChooseUs.map((w) => (
        <div key={w.title} className="card">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-accent-100 text-accent-700">
            <Icon name={w.icon} className="h-6 w-6" />
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900">{w.title}</h3>
          <p className="mt-1.5 text-sm text-slate-600">{w.desc}</p>
        </div>
      ))}
    </div>
  );
}
