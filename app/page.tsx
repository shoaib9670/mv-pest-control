import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ServicesGrid from "@/components/ServicesGrid";
import FeaturedWork from "@/components/FeaturedWork";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import CtaBanner from "@/components/CtaBanner";
import IndustryRecognition from "@/components/IndustryRecognition";
import TeamSection from "@/components/TeamSection";
import Credentials from "@/components/Credentials";
import { site } from "@/lib/site";
import { MapPin } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Trust strip */}
      <section className="border-y border-primary-200 bg-primary-50">
        <div className="container-page grid grid-cols-2 gap-6 py-8 sm:grid-cols-4">
          {[
            { k: "20+", v: "Years Experience" },
            { k: "10,000+", v: "Customers Served" },
            { k: "99%", v: "Germ Eradication" },
            { k: "4.8★", v: "Customer Rating" }
          ].map((s) => (
            <div key={s.v} className="text-center">
              <p className="font-display text-2xl font-extrabold text-primary-700 sm:text-3xl">{s.k}</p>
              <p className="text-xs text-primary-600 sm:text-sm">{s.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="section-primary">
        <div className="container-page py-12 sm:py-20">
        <SectionHeading
          eyebrow="Our Services"
          title="Complete pest management, one trusted team."
          description="From termite-proofing to monsoon mosquito control, we handle every common Indian household and commercial pest with safe, eco-friendly methods."
        />
        <div className="mt-10">
          <ServicesGrid />
        </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="bg-primary-50">
        <div className="container-page py-12 sm:py-20">
          <SectionHeading
            eyebrow="Our Field Work"
            title="Evidence of our professional service."
            description="Real videos and photos capturing our professional technicians on active sites across homes, societies, and corporate complexes."
          />
          <div className="mt-10">
            <FeaturedWork />
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section-secondary">
        <div className="container-page py-12 sm:py-20">
          <SectionHeading
            eyebrow="Why MV Pest Control"
            title="Two decades of trust, built one home at a time."
            description="We've been in this business since before pest control was an industry in NCR. Here's what makes us different."
          />
          <div className="mt-10">
            <WhyUs />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container-page py-12 sm:py-20">
        <SectionHeading
          eyebrow="How It Works"
          title="A simple, transparent 4-step process."
          description="No hidden fees. No surprise charges. You see the plan before you pay anything."
        />
        <div className="mt-10">
          <Process />
        </div>
      </section>

      {/* Our Team */}
      <section className="section-secondary">
        <div className="container-page py-12 sm:py-20">
          <TeamSection />
        </div>
      </section>

      {/* Credentials */}
      <section className="container-page py-12 sm:py-20">
        <SectionHeading
          eyebrow="About Us"
          title="Credentials that speak for themselves."
          description="Two decades of licensed pest management — backed by industry awards and government-approved practices."
        />
        <div className="mt-10">
          <Credentials />
        </div>
      </section>

      {/* Industry Recognition */}
      <section className="section-primary">
        <div className="container-page py-12 sm:py-20">
          <SectionHeading
            eyebrow="Industry Recognition"
            title="Trusted at the highest level of the Indian pest control industry."
            description="Active members of IPCA (Indian Pest Control Association) and PCAUP. Awarded, invited to speak, and recognised at national conventions."
          />
          <div className="mt-10">
            <IndustryRecognition />
          </div>
        </div>
      </section>

      {/* Service areas */}
      <section className="bg-primary-50">
        <div className="container-page py-12 sm:py-20">
          <SectionHeading
            eyebrow="Service Areas"
            title="We come to you — across NCR & beyond."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {site.cities.map((c) => (
              <span key={c} className="inline-flex items-center gap-2 rounded-full border border-primary-100 bg-white px-4 py-2 text-sm font-medium text-primary-700 shadow-soft transition-all hover:shadow-premium hover:border-primary-300">
                <MapPin className="h-4 w-4 text-primary-600" /> {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
