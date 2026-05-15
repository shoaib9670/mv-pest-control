import Image from "next/image";
import { Award, ShieldCheck, BadgeCheck, FileCheck2 } from "lucide-react";

export default function Credentials() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="relative overflow-hidden rounded-3xl shadow-premium ring-1 ring-primary-100">
          <Image
            src="/images/award-certificate.jpeg"
            alt="M V Pest Control award and certificate ceremony"
            width={800}
            height={600}
            className="h-auto w-full object-cover"
          />
          <div className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-primary-800 shadow-premium backdrop-blur">
            <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-accent-500" />
            Recognised for excellence in pest management
          </div>
        </div>
      </div>
      <div className="lg:col-span-7">
        <span className="chip"><Award className="h-3.5 w-3.5" /> Credentials</span>
        <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-primary-900 sm:text-4xl">
          Licensed, awarded,<br />industry-recognised.
        </h2>
        <p className="mt-4 text-primary-600">
          M V Pest Control holds active membership with IPCA (Indian Pest Control Association)
          and PCAUP. Our work has been formally recognised through awards, certifications, and
          invitations to speak at national conventions.
        </p>
        <ul className="mt-6 space-y-3">
          <li className="flex items-start gap-2 text-sm text-primary-700">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
            IPCA member — India&apos;s apex pest control body.
          </li>
          <li className="flex items-start gap-2 text-sm text-primary-700">
            <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
            Government-approved, eco-friendly chemicals only.
          </li>
          <li className="flex items-start gap-2 text-sm text-primary-700">
            <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
            Written service warranty on every treatment.
          </li>
        </ul>
      </div>
    </div>
  );
}
