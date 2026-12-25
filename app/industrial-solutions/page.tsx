import type { Metadata } from "next";
import Image from "next/image";
import { Check, Zap, Wrench } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PhonePill, SectionHeader } from "@/components/BrandElements";
import { QuickQuoteButton } from "@/components/HomeClientSections";
import { INDUSTRIAL_SPARES_LIST } from "@/lib/data";

export const metadata: Metadata = {
  title: "Industrial RO, DM, Heat Pumps & ETP/STP Plants",
  description:
    "Turnkey Industrial RO plants (100–20,000 LPH), DM plants, Media Filters, Effluent Treatment Plants (ETP), Sewage Treatment Plants (STP), Heat Pumps, and complete RO spares.",
};

const PLANT_CAPACITIES = [
  { cap: "100 LPH", img: "/images/products/industrial-ro-100.jpg", desc: "Compact enclosed-panel unit for laboratories, bakeries, and small production lines." },
  { cap: "500 LPH", img: "/images/products/industrial-ro-500.jpg", desc: "Stainless-steel skid with vertical high-pressure pump for factories and clinics." },
  { cap: "1000 LPH", img: "/images/products/industrial-ro-1000.jpg", desc: "Twin FRP pre-treatment vessels paired with SS instrumentation panel." },
  { cap: "3000 LPH", img: "/images/products/industrial-ro-3000.jpg", desc: "Automatic system engineered for textiles, food processing, and institutions." },
  { cap: "6000 LPH", img: "/images/products/industrial-ro-6000.jpg", desc: "High-capacity stainless steel RO plant scalable up to 20,000 LPH." },
  { cap: "DM Plant", img: "/images/products/dm-plant.jpg", desc: "Removes total dissolved solids to produce ultra-pure, distilled-grade water." },
];

export default function IndustrialSolutionsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Intro Hero */}
        <section className="hero-aqua-atmosphere border-b border-[#d5ecf7] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891b2]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" />
                  Industrial Engineering
                </p>
                <h1 className="font-sans text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0b2d48]">
                  Industrial RO, DM, ETP &amp; STP Systems
                </h1>
                <p className="text-base leading-relaxed text-[#42647d]">
                  Custom-engineered water and wastewater plants from <strong>100 LPH to 20,000 LPH</strong>, designed, commissioned, and supported with stocked spares across Tamil Nadu.
                </p>
                <div className="flex flex-wrap gap-3">
                  <QuickQuoteButton
                    productName="Industrial Plant Technical Proposal"
                    label="Request Technical Quote"
                    className="btn-aqua rounded-full px-6 py-3 text-sm font-semibold text-white"
                  />
                  <PhonePill variant="outline" />
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-[#bfe2f3] shadow-lg">
                  <div className="relative aspect-16/10">
                    <Image
                      src="/images/hero-industrial-ro.jpg"
                      alt="Industrial RO plant stainless steel skid"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Industrial RO Range */}
        <section id="industrial-ro" className="scroll-mt-20 py-20 bg-[#f3fafe] border-b border-[#dceff8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Reverse Osmosis &amp; Demineralization"
              title="Industrial Plant Capacities"
              description="Standard and custom skid configurations from 100 LPH up to 20,000 LPH."
              className="mb-12"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PLANT_CAPACITIES.map((p) => (
                <div key={p.cap} className="card-aqua overflow-hidden flex flex-col">
                  <div className="h-52 bg-linear-to-b from-[#f0f9fd] to-[#e4f3fa] border-b border-[#d5ecf7] p-4 flex items-center justify-center">
                    <Image
                      src={p.img}
                      alt={`${p.cap} Industrial Plant`}
                      width={480}
                      height={340}
                      className="h-full w-full object-contain rounded-lg"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-sans text-xl font-bold text-[#0b2d48]">{p.cap}</h3>
                    <p className="mt-2 text-sm text-[#42647d] flex-1">{p.desc}</p>
                    <QuickQuoteButton
                      productName={`${p.cap} Industrial Water Plant`}
                      label="Request Quote"
                      className="mt-5 w-full rounded-xl border border-[#cde5f2] bg-[#f4fafe] hover:bg-[#0284c7] hover:border-[#0284c7] hover:text-white py-2.5 text-sm font-semibold text-[#0b2d48] transition-colors"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ETP & STP */}
        <section id="etp-stp" className="scroll-mt-20 py-20 bg-white border-b border-[#dceff8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Wastewater Engineering"
              title="ETP &amp; STP Treatment Plants"
              description="Compliant effluent and sewage treatment facilities engineered for environmental safety and water reuse."
              className="mb-12"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card-aqua overflow-hidden flex flex-col">
                <div className="relative h-64 w-full bg-[#e4f3fa] border-b border-[#d5ecf7]">
                  <Image
                    src="/images/products/etp-plant.jpg"
                    alt="Effluent Treatment Plant ETP"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891b2]">
                    Industrial Effluent
                  </p>
                  <h3 className="font-sans text-2xl font-bold text-[#0b2d48]">
                    Effluent Treatment Plant (ETP)
                  </h3>
                  <ul className="space-y-2 text-sm text-[#42647d]">
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#0284c7] shrink-0 mt-0.5" />
                      <span>Treats industrial wastewater for safe environmental release or process reuse.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#0284c7] shrink-0 mt-0.5" />
                      <span>Combines physical, chemical, and biological contaminant removal stages.</span>
                    </li>
                  </ul>
                  <div className="pt-2">
                    <QuickQuoteButton
                      productName="ETP Effluent Treatment Plant"
                      label="Request ETP Consultation"
                      className="btn-aqua rounded-full px-5 py-2.5 text-sm font-semibold text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="card-aqua overflow-hidden flex flex-col">
                <div className="relative h-64 w-full bg-[#e4f3fa] border-b border-[#d5ecf7]">
                  <Image
                    src="/images/products/stp-plant.jpg"
                    alt="Sewage Treatment Plant STP"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891b2]">
                    Domestic &amp; Institutional Sewage
                  </p>
                  <h3 className="font-sans text-2xl font-bold text-[#0b2d48]">
                    Sewage Treatment Plant (STP)
                  </h3>
                  <ul className="space-y-2 text-sm text-[#42647d]">
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#0284c7] shrink-0 mt-0.5" />
                      <span>Purifies sewage wastewater for safe natural discharge or flushing &amp; gardening reuse.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#0284c7] shrink-0 mt-0.5" />
                      <span>Removes contaminants to protect ecosystems and safeguard public health.</span>
                    </li>
                  </ul>
                  <div className="pt-2">
                    <QuickQuoteButton
                      productName="STP Sewage Treatment Plant"
                      label="Request STP Consultation"
                      className="btn-aqua rounded-full px-5 py-2.5 text-sm font-semibold text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Heat Pumps */}
        <section id="heat-pumps" className="scroll-mt-20 py-20 bg-[#f3fafe] border-b border-[#dceff8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Energy-Efficient Hot Water"
              title="Heat Pump Water Heaters"
              description="Eco-friendly air-to-water systems built for residential villas, hotels, hospitals, and industrial processes."
              className="mb-12"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-aqua p-6">
                <div className="h-60 rounded-xl bg-linear-to-b from-[#f0f9fd] to-[#e4f3fa] border border-[#d5ecf7] p-3 flex items-center justify-center">
                  <Image
                    src="/images/products/heat-pump-racold.jpg"
                    alt="Ariston Racold Heat Pump, Only 30% Energy Consumption"
                    width={560}
                    height={420}
                    className="h-full w-full object-contain rounded-lg"
                  />
                </div>
                <div className="mt-5 space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-xs font-semibold text-emerald-700">
                    <Zap className="h-3.5 w-3.5" /> Only ~30% Energy Consumption
                  </span>
                  <h3 className="font-sans text-xl font-bold text-[#0b2d48]">
                    Ariston / Racold Heat Pump
                  </h3>
                  <p className="text-sm text-[#42647d]">
                    High-efficiency heat pump water heaters engineered to cut electricity costs while delivering consistent hot water.
                  </p>
                </div>
              </div>

              <div className="card-aqua p-6">
                <div className="h-60 rounded-xl bg-linear-to-b from-[#f0f9fd] to-[#e4f3fa] border border-[#d5ecf7] p-3 flex items-center justify-center">
                  <Image
                    src="/images/products/heat-pump-aosmith.jpg"
                    alt="A.O. Smith HPA Series Heat Pump"
                    width={560}
                    height={420}
                    className="h-full w-full object-contain rounded-lg"
                  />
                </div>
                <div className="mt-5 space-y-2">
                  <span className="inline-flex items-center rounded-full bg-[#e6f4fb] border border-[#bae6fd] px-3 py-0.5 text-xs font-semibold text-[#0369a1]">
                    300 &amp; 450 Litre Storage
                  </span>
                  <h3 className="font-sans text-xl font-bold text-[#0b2d48]">
                    A.O. Smith HPA Series Heat Pump
                  </h3>
                  <p className="text-sm text-[#42647d]">
                    Intelligent adaptive technology suited for apartments, resorts, hospitals, commercial buildings, and industrial heating.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Spares */}
        <section id="spares" className="scroll-mt-20 py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Stocked Parts &amp; Consumables"
              title="Industrial Spares &amp; Components"
              description="Spares and service support for Industrial RO, Domestic, Commercial, Softeners, Pressure Pumps, Heat Pumps, Kangen Water®, and UF Filtration."
              className="mb-12"
            />

            <div className="card-aqua p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {INDUSTRIAL_SPARES_LIST.map((spare) => (
                    <div
                      key={spare}
                      className="flex items-center gap-2.5 rounded-xl bg-[#f4fafe] border border-[#cde5f2] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#0b2d48]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#0284c7] shrink-0" />
                      <span>{spare}</span>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#cde5f2] p-2 bg-[#f4fafe]">
                    <Image
                      src="/images/products/spares-grid-left.jpg"
                      alt="UF plants, high-pressure pumps, membrane housings, ozonators, UV lights"
                      width={420}
                      height={340}
                      className="w-full h-auto object-contain rounded-lg"
                    />
                  </div>
                  <div className="rounded-xl border border-[#cde5f2] p-2 bg-[#f4fafe]">
                    <Image
                      src="/images/products/spares-grid-right.jpg"
                      alt="Multiport valves, dosing pumps, SS tanks, chemicals, rotameters"
                      width={420}
                      height={340}
                      className="w-full h-auto object-contain rounded-lg"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5f3fa] pt-6">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b2d48]">
                  <Wrench className="h-4 w-4 text-[#0284c7]" />
                  Need urgent spares or scheduled plant maintenance?
                </p>
                <QuickQuoteButton
                  productName="Industrial RO / Water Plant Spares Inquiry"
                  label="Order Spares"
                  className="btn-aqua rounded-full px-6 py-2.5 text-sm font-semibold text-white"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
