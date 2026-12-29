import Link from "next/link";
import { SiteImage } from "@/components/SiteImage";
import { ArrowUpRight, Phone, MessageCircle } from "lucide-react";
import { WaterBackdrop } from "./WaterBackdrop";
import { COMPANY } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative mt-auto bg-[#d2eff1] text-[#3d565d]">
      <WaterBackdrop variant="faint" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-4">
        {/* Top Row: Brand Statement + Office Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#aedce0]">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex">
              <SiteImage
                src="/images/home/logo-asian-aqua-park.png"
                alt="Asian Aqua Park"
                width={150}
                height={46}
                sizes="104px"
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-[#3d565d] max-w-sm">
              Pure water purification, commercial dispensers, industrial RO plants, heat pumps, and wastewater engineering across Tamil Nadu since {COMPANY.since}.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#d9e8ea] bg-white px-4 py-2 text-xs font-semibold text-[#16343b] hover:border-[#007c8c] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#007c8c]" />
                {COMPANY.phone}
              </a>
              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                  "Hello Asian Aqua Park, I would like to inquire about water purification solutions."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#d9e8ea] bg-white hover:border-[#007c8c] px-4 py-2 text-xs font-semibold text-[#16343b] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#007c8c]" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Tirupur Head Office */}
          <div className="lg:col-span-4 rounded-2xl border border-[#d9e8ea] bg-white p-5 space-y-2">
            <p className="text-sm font-semibold text-[#007c8c]">
              Head Office · {COMPANY.offices[0].city}
            </p>
            <address className="not-italic text-sm leading-relaxed text-[#3d565d]">
              {COMPANY.offices[0].lines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </address>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                COMPANY.offices[0].mapQuery
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#007c8c] hover:text-[#16343b] transition-colors pt-1"
            >
              Directions <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Coimbatore Branch */}
          <div className="lg:col-span-4 rounded-2xl border border-[#d9e8ea] bg-white p-5 space-y-2">
            <p className="text-sm font-semibold text-[#007c8c]">
              Branch Office · {COMPANY.offices[1].city}
            </p>
            <address className="not-italic text-sm leading-relaxed text-[#3d565d]">
              {COMPANY.offices[1].lines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </address>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                COMPANY.offices[1].mapQuery
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#007c8c] hover:text-[#16343b] transition-colors pt-1"
            >
              Directions <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Navigation Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-10 text-sm">
          <div>
            <h2 className="text-xs font-semibold text-[#16343b] mb-3">
              Company
            </h2>
            <ul className="space-y-2 text-[#3d565d]">
              <li><Link href="/" className="hover:text-[#007c8c] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#007c8c] transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[#007c8c] transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-[#16343b] mb-3">
              Consumer &amp; Commercial
            </h2>
            <ul className="space-y-2 text-[#3d565d]">
              <li><Link href="/products?cat=domestic" className="hover:text-[#007c8c] transition-colors">Domestic RO</Link></li>
              <li><Link href="/products?cat=kent" className="hover:text-[#007c8c] transition-colors">Kent Models</Link></li>
              <li><Link href="/products?cat=commercial" className="hover:text-[#007c8c] transition-colors">Commercial RO (25–100 LPH)</Link></li>
              <li><Link href="/products?cat=dispensers" className="hover:text-[#007c8c] transition-colors">Kelvin SS Dispensers</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-[#16343b] mb-3">
              Industrial &amp; Wellness
            </h2>
            <ul className="space-y-2 text-[#3d565d]">
              <li><Link href="/industrial-solutions#industrial-ro" className="hover:text-[#007c8c] transition-colors">Industrial RO (100–20K LPH)</Link></li>
              <li><Link href="/industrial-solutions#etp-stp" className="hover:text-[#007c8c] transition-colors">ETP &amp; STP Plants</Link></li>
              <li><Link href="/industrial-solutions#heat-pumps" className="hover:text-[#007c8c] transition-colors">Heat Pumps</Link></li>
              <li><Link href="/kangen-water" className="hover:text-[#007c8c] transition-colors">Kangen Water®</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-[#16343b] mb-3">
              Credentials
            </h2>
            <ul className="space-y-2 text-[#3d565d] text-xs">
              <li>Established: {COMPANY.since}</li>
              <li>GSTIN: {COMPANY.gst}</li>
              <li>Kangen ID: {COMPANY.kangenDistributorId}</li>
              <li>Proprietor: {COMPANY.proprietor}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="relative bg-[#bce5e8] text-xs text-[#24434b]">
        <div className="mx-auto grid max-w-7xl justify-items-center gap-2 px-4 py-5 text-center sm:px-6 md:grid-cols-[1fr_auto_1fr] md:gap-4 lg:px-8">
          <p className="md:justify-self-start">© 2026 {COMPANY.name}. All rights reserved.</p>
          <p>
            Designed by{" "}
            <a
              href="https://www.v25group.com/"
              target="_blank"
              rel="noopener"
              className="font-semibold text-[#16343b] underline underline-offset-2 hover:text-[#006a78] transition-colors"
            >
              V25Group
            </a>
          </p>
          <p className="md:justify-self-end">Tirupur &amp; Coimbatore, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
