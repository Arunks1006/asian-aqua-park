import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Phone, MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/data";

export function Footer() {
  return (
    <footer className="ocean-marine-surface mt-auto text-sky-100/85 border-t border-cyan-300/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        {/* Top Row: Brand Statement + Frosted Aqua Office Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-cyan-200/15">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex rounded-xl bg-white/95 px-3.5 py-2 shadow-sm">
              <Image
                src="/images/logo-asian-aqua-park.png"
                alt="Asian Aqua Park"
                width={150}
                height={46}
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-sky-100/75 max-w-sm">
              Pure water purification, commercial dispensers, industrial RO plants, heat pumps, and wastewater engineering across Tamil Nadu since {COMPANY.since}.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0b2d48] hover:bg-[#e4f5fc] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#0284c7]" />
                {COMPANY.phone}
              </a>
              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                  "Hello Asian Aqua Park, I would like to inquire about water purification solutions."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-200/25 bg-white/10 hover:bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#67e8f9]" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Tirupur Head Office */}
          <div className="lg:col-span-4 rounded-2xl border border-cyan-200/15 bg-white/[0.05] backdrop-blur-md p-5 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#67e8f9]">
              Head Office · {COMPANY.offices[0].city}
            </p>
            <address className="not-italic text-sm leading-relaxed text-sky-50/90">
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
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#67e8f9] hover:text-white transition-colors pt-1"
            >
              Directions <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Coimbatore Branch */}
          <div className="lg:col-span-4 rounded-2xl border border-cyan-200/15 bg-white/[0.05] backdrop-blur-md p-5 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#67e8f9]">
              Branch Office · {COMPANY.offices[1].city}
            </p>
            <address className="not-italic text-sm leading-relaxed text-sky-50/90">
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
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#67e8f9] hover:text-white transition-colors pt-1"
            >
              Directions <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Navigation Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-10 border-b border-cyan-200/15 text-sm">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Company
            </h4>
            <ul className="space-y-2 text-sky-100/70">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Consumer &amp; Commercial
            </h4>
            <ul className="space-y-2 text-sky-100/70">
              <li><Link href="/products?cat=domestic" className="hover:text-white transition-colors">Domestic RO</Link></li>
              <li><Link href="/products?cat=kent" className="hover:text-white transition-colors">Kent Models</Link></li>
              <li><Link href="/products?cat=commercial" className="hover:text-white transition-colors">Commercial RO (25–100 LPH)</Link></li>
              <li><Link href="/products?cat=dispensers" className="hover:text-white transition-colors">Kelvin SS Dispensers</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Industrial &amp; Wellness
            </h4>
            <ul className="space-y-2 text-sky-100/70">
              <li><Link href="/industrial-solutions#industrial-ro" className="hover:text-white transition-colors">Industrial RO (100–20K LPH)</Link></li>
              <li><Link href="/industrial-solutions#etp-stp" className="hover:text-white transition-colors">ETP &amp; STP Plants</Link></li>
              <li><Link href="/industrial-solutions#heat-pumps" className="hover:text-white transition-colors">Heat Pumps</Link></li>
              <li><Link href="/kangen-water" className="hover:text-white transition-colors">Kangen Water®</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Credentials
            </h4>
            <ul className="space-y-2 text-sky-100/70 text-xs">
              <li>Established: {COMPANY.since}</li>
              <li>GSTIN: {COMPANY.gst}</li>
              <li>Kangen ID: {COMPANY.kangenDistributorId}</li>
              <li>Proprietor: {COMPANY.proprietor}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sky-200/55">
          <p>© 2026 {COMPANY.name}. All rights reserved.</p>
          <p>Tirupur &amp; Coimbatore, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
