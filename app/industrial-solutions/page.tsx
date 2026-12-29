import type { Metadata } from "next";
import { SkeletonImage } from "@/components/SkeletonImage";
import { Check, Zap, Wrench } from "lucide-react";
import { WaterBackdrop } from "@/components/WaterBackdrop";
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
  { cap: "100 LPH", img: "/images/product-cards/industrial-ro-100-card.webp", desc: "Compact enclosed-panel unit for laboratories, bakeries, and small production lines." },
  { cap: "500 LPH", img: "/images/product-cards/industrial-ro-500-card.webp", desc: "Stainless-steel skid with vertical high-pressure pump for factories and clinics." },
  { cap: "1000 LPH", img: "/images/product-cards/industrial-ro-1000-card.webp", desc: "Twin FRP pre-treatment vessels paired with SS instrumentation panel." },
  { cap: "3000 LPH", img: "/images/product-cards/industrial-ro-3000-card.webp", desc: "Automatic system engineered for textiles, food processing, and institutions." },
  { cap: "6000 LPH", img: "/images/product-cards/industrial-ro-6000-card.webp", desc: "High-capacity stainless steel RO plant scalable up to 20,000 LPH." },
  { cap: "DM Plant", img: "/images/product-cards/dm-plant-card.webp", desc: "Removes total dissolved solids to produce ultra-pure, distilled-grade water." },
];

export default function IndustrialSolutionsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Intro Hero */}
        <section className="hero-aqua relative border-b border-[#d9e8ea] py-14 sm:py-20">
          <WaterBackdrop />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#007c8c]">
                  Industrial Engineering
                </p>
                <h1 className="font-sans text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#16343b]">
                  Industrial RO, DM, ETP &amp; STP Systems
                </h1>
                <p className="text-base leading-relaxed text-[#4a636a]">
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
                <div className="rounded-2xl overflow-hidden border border-[#d9e8ea] shadow-lg">
                  <div className="relative aspect-16/10">
                    <SkeletonImage
                      src="/images/home/hero-industrial-ro.jpg"
                      sizes="(max-width: 1023px) calc(100vw - 50px), 600px"
                      alt="Industrial RO plant stainless steel skid"
                      fill
                      loading="eager"
                      fetchPriority="high"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Industrial RO Range */}
        <section id="industrial-ro" className="scroll-mt-20 py-20 bg-[#f5fafa] border-b border-[#e3eeef]">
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
                  <div className="aspect-4/3 overflow-hidden border-b border-[#e3eeef] bg-white">
                    <SkeletonImage
                      src={p.img}
                      sizes="(max-width: 639px) calc(100vw - 34px), (max-width: 1023px) calc(50vw - 36px), 390px"
                      alt={`${p.cap} Industrial Plant`}
                      width={480}
                      height={360}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-sans text-xl font-bold text-[#16343b]">{p.cap}</h3>
                    <p className="mt-2 text-sm text-[#4a636a] flex-1">{p.desc}</p>
                    <QuickQuoteButton
                      productName={`${p.cap} Industrial Water Plant`}
                      label="Request Quote"
                      className="mt-5 w-full rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] hover:bg-[#007c8c] hover:border-[#007c8c] hover:text-white py-2.5 text-sm font-semibold text-[#16343b] transition-colors"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ETP & STP */}
        <section id="etp-stp" className="scroll-mt-20 py-20 bg-white border-b border-[#e3eeef]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Wastewater Engineering"
              title="ETP &amp; STP Treatment Plants"
              description="Compliant effluent and sewage treatment facilities engineered for environmental safety and water reuse."
              className="mb-12"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card-aqua overflow-hidden flex flex-col">
                <div className="relative h-64 w-full bg-[#d9f0f0] border-b border-[#d9e8ea]">
                  <SkeletonImage
                    src="/images/products/etp-plant.jpg"
                    sizes="(max-width: 1023px) calc(100vw - 50px), 600px"
                    alt="Effluent Treatment Plant ETP"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-4">
                  <p className="text-sm font-semibold text-[#007c8c]">
                    Industrial Effluent
                  </p>
                  <h3 className="font-sans text-2xl font-bold text-[#16343b]">
                    Effluent Treatment Plant (ETP)
                  </h3>
                  <ul className="space-y-2 text-sm text-[#4a636a]">
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#007c8c] shrink-0 mt-0.5" />
                      <span>Treats industrial wastewater for safe environmental release or process reuse.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#007c8c] shrink-0 mt-0.5" />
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
                <div className="relative h-64 w-full bg-[#d9f0f0] border-b border-[#d9e8ea]">
                  <SkeletonImage
                    src="/images/products/stp-plant.jpg"
                    sizes="(max-width: 1023px) calc(100vw - 50px), 600px"
                    alt="Sewage Treatment Plant STP"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-4">
                  <p className="text-sm font-semibold text-[#007c8c]">
                    Domestic &amp; Institutional Sewage
                  </p>
                  <h3 className="font-sans text-2xl font-bold text-[#16343b]">
                    Sewage Treatment Plant (STP)
                  </h3>
                  <ul className="space-y-2 text-sm text-[#4a636a]">
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#007c8c] shrink-0 mt-0.5" />
                      <span>Purifies sewage wastewater for safe natural discharge or flushing &amp; gardening reuse.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#007c8c] shrink-0 mt-0.5" />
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
        <section id="heat-pumps" className="scroll-mt-20 py-20 bg-[#f5fafa] border-b border-[#e3eeef]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Energy-Efficient Hot Water"
              title="Heat Pump Water Heaters"
              description="Eco-friendly air-to-water systems built for residential villas, hotels, hospitals, and industrial processes."
              className="mb-12"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-aqua p-6">
                <div className="aspect-4/3 overflow-hidden rounded-xl border border-[#d9e8ea] bg-white">
                  <SkeletonImage
                    src="/images/product-cards/heat-pump-racold-card.webp"
                    sizes="(max-width: 767px) calc(100vw - 80px), (max-width: 1280px) calc(50vw - 80px), 546px"
                    alt="Ariston Racold Heat Pump, Only 30% Energy Consumption"
                    width={560}
                    height={420}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-5 space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-xs font-semibold text-emerald-700">
                    <Zap className="h-3.5 w-3.5" /> Only ~30% Energy Consumption
                  </span>
                  <h3 className="font-sans text-xl font-bold text-[#16343b]">
                    Ariston / Racold Heat Pump
                  </h3>
                  <p className="text-sm text-[#4a636a]">
                    High-efficiency heat pump water heaters engineered to cut electricity costs while delivering consistent hot water.
                  </p>
                </div>
              </div>

              <div className="card-aqua p-6">
                <div className="aspect-4/3 overflow-hidden rounded-xl border border-[#d9e8ea] bg-white">
                  <SkeletonImage
                    src="/images/product-cards/heat-pump-aosmith-card.webp"
                    sizes="(max-width: 767px) calc(100vw - 80px), (max-width: 1280px) calc(50vw - 80px), 546px"
                    alt="A.O. Smith HPA Series Heat Pump"
                    width={560}
                    height={420}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-5 space-y-2">
                  <span className="inline-flex items-center rounded-full bg-[#e6f5f5] border border-[#d9e8ea] px-3 py-0.5 text-xs font-semibold text-[#007c8c]">
                    300 &amp; 450 Litre Storage
                  </span>
                  <h3 className="font-sans text-xl font-bold text-[#16343b]">
                    A.O. Smith HPA Series Heat Pump
                  </h3>
                  <p className="text-sm text-[#4a636a]">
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
                      className="flex items-center gap-2.5 rounded-xl bg-[#f7fbfb] border border-[#d9e8ea] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#16343b]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#007c8c] shrink-0" />
                      <span>{spare}</span>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#d9e8ea] p-2 bg-white">
                    <SkeletonImage
                      src="/images/products/spares-grid-left.jpg"
                      sizes="(max-width: 1023px) calc(50vw - 70px), 260px"
                      alt="UF plants, high-pressure pumps, membrane housings, ozonators, UV lights"
                      width={420}
                      height={340}
                      className="w-full h-auto object-contain rounded-lg"
                    />
                  </div>
                  <div className="rounded-xl border border-[#d9e8ea] p-2 bg-white">
                    <SkeletonImage
                      src="/images/products/spares-grid-right.jpg"
                      sizes="(max-width: 1023px) calc(50vw - 70px), 260px"
                      alt="Multiport valves, dosing pumps, SS tanks, chemicals, rotameters"
                      width={420}
                      height={340}
                      className="w-full h-auto object-contain rounded-lg"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e8f1f2] pt-6">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#16343b]">
                  <Wrench className="h-4 w-4 text-[#007c8c]" />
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
