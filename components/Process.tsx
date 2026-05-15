import { processSteps } from "@/lib/site";

export default function Process() {
  return (
    <div className="relative">
      {/* Vertical connector for mobile (left of numbered badges) */}
      <div className="absolute left-[34px] top-3 h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-primary-300 via-primary-200 to-transparent lg:hidden" aria-hidden />
      {/* Horizontal connector hint for desktop */}
      <div className="absolute left-6 top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary-300 via-primary-200 to-transparent lg:block" aria-hidden />
      <div className="grid gap-5 lg:grid-cols-4 lg:gap-6">
        {processSteps.map((s) => (
          <div key={s.step} className="relative rounded-2xl border border-primary-100 bg-white p-5 shadow-soft transition-all hover:shadow-premium hover:-translate-y-1 sm:p-6">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-700 font-display font-bold text-white shadow-premium">
              {s.step}
            </div>
            <h3 className="font-display text-base font-bold text-primary-900 sm:text-lg">{s.title}</h3>
            <p className="mt-1.5 text-sm text-primary-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
