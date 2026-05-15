import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCall from "@/components/StickyCall";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "M V Pest Control — Trusted Pest Management in Delhi NCR | 20+ Years",
  description:
    "Free inspection, eco-friendly methods, police-verified technicians. Termite, cockroach, bed bug, rodent, mosquito control across Greater Noida, Noida, Delhi NCR, Lucknow.",
  keywords: [
    "pest control",
    "termite control",
    "cockroach control",
    "bed bug treatment",
    "Noida",
    "Greater Noida",
    "Delhi NCR",
    "M V Pest Control"
  ],
  openGraph: {
    title: "M V Pest Control — Don't Risk Your Family's Safety",
    description: "Free inspection. Licensed, eco-friendly pest management since 2015.",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1e3a5f"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden bg-white text-primary-900 antialiased">
        <Navbar />
        <main className="min-h-[80vh]">{children}</main>
        <Footer />
        <StickyCall />
        <WhatsAppButton />
      </body>
    </html>
  );
}
