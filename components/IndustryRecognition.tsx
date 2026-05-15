import Image from "next/image";
import { Award } from "lucide-react";

const moments = [
  {
    src: "/images/ipca-pcaup-2026.jpeg",
    title: "PCAUP Annual Summit 2026",
    caption: "M V Pest Control leadership at the Pest Control Association of UP summit, Lucknow."
  },
  {
    src: "/images/ipca-58-speaker.jpeg",
    title: "58th IPCA Convention",
    caption: "On stage at the Indian Pest Control Association's flagship national convention."
  },
  {
    src: "/images/ipca-52-team.jpeg",
    title: "India Pest 2019 — IPCA",
    caption: "52nd Annual IPCA Convention, ITC Gardenia, Bengaluru."
  },
  {
    src: "/images/ipca-52-speaker.jpeg",
    title: "Speaker at 52nd IPCA Convention",
    caption: "Presenting industry insights to fellow pest management professionals."
  }
];

const strip = [
  { src: "/images/owner-bouquet.jpeg", label: "Felicitation at IPCA" },
  { src: "/images/up-investors-summit.jpeg", label: "UP Global Investors Summit" },
  { src: "/images/tradeshow-partners.jpeg", label: "Trusted chemical partners" },
  { src: "/images/ipca-pest-professional.jpeg", label: "Pest Professional Meet" }
];

export default function IndustryRecognition() {
  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {moments.map((m) => (
          <figure key={m.title} className="group overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-soft transition-all hover:shadow-premium hover:-translate-y-1">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-primary-50">
              <Image src={m.src} alt={m.title} fill sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <figcaption className="p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary-700">
                <Award className="h-3.5 w-3.5" /> {m.title}
              </p>
              <p className="mt-1 text-sm text-primary-600">{m.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-primary-100 bg-white p-4 shadow-soft sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary-500">More from the field</p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {strip.map((s) => (
            <div key={s.src} className="group">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-primary-50">
                <Image src={s.src} alt={s.label} fill sizes="(max-width: 640px) 50vw, 20vw"
                  className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <p className="mt-2 text-xs text-primary-600">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
