import Image from "next/image";
import { Users, ShieldCheck, Sparkles } from "lucide-react";

export default function TeamSection() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="relative overflow-hidden rounded-3xl shadow-premium ring-1 ring-primary-100">
          <Image
            src="/images/team-group.jpeg"
            alt="M V Pest Control technician team"
            width={1280}
            height={960}
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
      <div className="lg:col-span-5">
        <span className="chip"><Users className="h-3.5 w-3.5" /> Our Team</span>
        <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-primary-900 sm:text-4xl">
          25+ trained technicians.<br />One uniform standard.
        </h2>
        <p className="mt-4 text-primary-600">
          Every M V Pest Control technician is uniformed, ID-badged, police-verified, and trained
          on safe-chemistry handling. We invest in continuous learning so the team that walks into
          your home is the team you can trust around your kids and pets.
        </p>
        <ul className="mt-6 space-y-3">
          <li className="flex items-start gap-2 text-sm text-primary-700">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
            Background-verified field technicians, branded uniforms.
          </li>
          <li className="flex items-start gap-2 text-sm text-primary-700">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
            Trained on IPCA-approved chemicals (Tempid, K-Othrine, Solfac, Maxforce).
          </li>
          <li className="flex items-start gap-2 text-sm text-primary-700">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
            Quarterly refresher workshops &amp; safety drills.
          </li>
        </ul>
      </div>
    </div>
  );
}
