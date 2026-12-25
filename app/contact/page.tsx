import type { Metadata } from "next";
import { Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/BrandElements";
import { ContactFormClient } from "@/components/ContactFormClient";
import { COMPANY } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us | Tirupur HO & Coimbatore Branch",
  description: `Call ${COMPANY.phone} or visit Asian Aqua Park Head Office in Tirupur or Branch Office in Gandhipuram, Coimbatore for water purifiers, Industrial RO plants, Heat Pumps, Kangen Water®, and ETP/STP.`,
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#f3fafe] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="Get in Touch"
            title="Contact Asian Aqua Park"
            description="Visit our Tirupur Head Office or Coimbatore Gandhipuram Branch, call directly, or send an instant WhatsApp inquiry."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form */}
            <div className="lg:col-span-7">
              <ContactFormClient />
            </div>

            {/* Direct Contact & Offices */}
            <div className="lg:col-span-5 space-y-5">
              <div className="card-aqua p-6 bg-white space-y-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891b2]">
                  Direct Helpline
                </p>
                <a
                  href={COMPANY.phoneHref}
                  className="btn-aqua flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white"
                >
                  <Phone className="h-4 w-4" />
                  +91 {COMPANY.phone}
                </a>
                <a
                  href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                    "Hello Asian Aqua Park, I need assistance with water purification solutions."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#b5d9ec] hover:border-[#0284c7] bg-[#f4fafe] px-5 py-3 text-sm font-semibold text-[#0b2d48] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  Chat on WhatsApp
                </a>
                <p className="pt-1 text-xs text-[#52748d]">
                  GSTIN: <span className="font-semibold text-[#0b2d48]">{COMPANY.gst}</span> · Kangen ID:{" "}
                  <span className="font-semibold text-[#0b2d48]">{COMPANY.kangenDistributorId}</span>
                </p>
              </div>

              {COMPANY.offices.map((office) => (
                <div
                  key={office.id}
                  className="card-aqua p-6 bg-white space-y-2"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891b2]">
                    {office.label} · {office.city}
                  </p>
                  <address className="not-italic text-sm leading-relaxed text-[#42647d]">
                    {office.lines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </address>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      office.mapQuery
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#0284c7] hover:text-[#0b2d48]"
                  >
                    Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
