import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-primary-200 bg-primary-900 text-primary-100">
      <div className="container-page grid gap-8 py-12 pb-24 md:grid-cols-4 md:gap-10 md:py-14 md:pb-14">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-primary-700 shadow-premium">
              <Image src="/images/logo.jpeg" alt="M V Pest Control" fill sizes="44px" className="object-cover" />
            </div>
            <span className="font-display text-lg font-extrabold text-white">M V Pest Control</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-primary-300">
            Trusted pest management across Delhi NCR &amp; Lucknow since 2015. Licensed, eco-friendly,
            police-verified technicians — protecting families from dengue, malaria, termites, and more.
          </p>
          <p className="mt-4 text-xs text-primary-400">© {new Date().getFullYear()} M V Pest Control. All rights reserved.</p>
        </div>

        <div>
          <p className="font-semibold text-white">Quick Links</p>
          <ul className="mt-4 space-y-2 text-sm text-primary-300">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
            <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white">Reach Us</p>
          <ul className="mt-4 space-y-3 text-sm text-primary-300">
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 text-accent-400" />
              <a href={`tel:${site.phonePrimary}`} className="hover:text-white transition-colors">{site.phoneDisplay}</a>
            </li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 text-accent-400" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-white transition-colors">{site.email}</a>
            </li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-accent-400" />
              <span>{site.address}</span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
