import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Flame,
  Zap,
  Clock,
  IndianRupee,
  Star,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PhonePill, SectionHeader } from "@/components/BrandElements";
import {
  FeaturedProductsGrid,
  QuickQuoteButton,
} from "@/components/HomeClientSections";
import { DistributorCarousel } from "@/components/DistributorCarousel";
import { VideoShowcase } from "@/components/VideoShowcase";
import { KangenPhExplorer } from "@/components/KangenPhExplorer";
import {
  COMPANY,
  ABOUT_PILLARS,
  PRODUCTS,
  AUTHORIZED_BRANDS,
  CUSTOMER_REVIEWS,
  INDUSTRIAL_SPARES_LIST,
} from "@/lib/data";

const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured).slice(0, 6);

const DIVISION_CARDS = [
  {
    title: "Domestic RO Purifiers",
    desc: "Prolife Copper, Chrome Unique Mineral & Alkaline, Aqua 2090, LX One",
    href: "/products?cat=domestic",
    image: "/images/products/domestic-prolife-copper.jpg",
  },
  {
    title: "Kent RO & UV Models",
    desc: "Pearl Star, Crystal Star, Kent Maxx, Under-Counter & Pearl Black",
    href: "/products?cat=kent",
    image: "/images/products/kent-pearl-star.jpg",
  },
  {
    title: "Commercial RO Systems",
    desc: "25, 50 & 100 LPH Kelvin systems for hotels, hospitals & schools",
    href: "/products?cat=commercial",
    image: "/images/products/commercial-50-lph.jpg",
  },
  {
    title: "Water Dispensers",
    desc: "Kelvin SS and Atlantis dispensers with hot, cold & normal water",
    href: "/products?cat=dispensers",
    image: "/images/products/kelvin-ss-dispensers.jpg",
  },
  {
    title: "Water Softeners",
    desc: "Automatic, manual & salt-free softeners for hard borewell water",
    href: "/products?cat=softeners",
    image: "/images/products/kelvin-water-softener.jpg",
  },
  {
    title: "Industrial RO Plants",
    desc: "100 LPH to 20,000 LPH turnkey skids, vessels & full spares",
    href: "/industrial-solutions#industrial-ro",
    image: "/images/products/industrial-ro-1000.jpg",
  },
  {
    title: "Heat Pumps & Spares",
    desc: "Ariston/Racold & A.O. Smith heat pumps plus genuine plant spares",
    href: "/industrial-solutions#heat-pumps",
    image: "/images/products/heat-pump-racold.jpg",
  },
  {
    title: "Kangen Water® & ETP/STP",
    desc: "Enagic Leveluk alkaline ionizers & turnkey wastewater treatment",
    href: "/kangen-water",
    image: "/images/products/kangen-banner.jpg",
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* ======================================================
            HERO: Luminous Aqua Minimalism + Soft Water Splash
        ====================================================== */}
        <section className="relative overflow-hidden hero-aqua-atmosphere border-b border-[#d5ecf7]">
          {/* Subtle masked water splash along the top edge echoing the brochure */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-80 sm:h-96 overflow-hidden">
            <Image
              src="/images/water-splash-banner.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-top opacity-45 splash-fade-mask"
            />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 space-y-7">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#bae6fd] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0c4a6e] shadow-2xs backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-[#06b6d4]" />
                  <span>Since {COMPANY.since} · Tirupur &amp; Coimbatore</span>
                </div>

                <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#0b2d48]">
                  Pure water engineered for{" "}
                  <span className="bg-linear-to-r from-[#0284c7] via-[#0891b2] to-[#0369a1] bg-clip-text text-transparent">
                    homes &amp; industry.
                  </span>
                </h1>

                <p className="max-w-lg text-base sm:text-lg leading-relaxed text-[#42647d]">
                  Domestic &amp; Kent RO purifiers, 100–20,000 LPH industrial RO plants, water softeners, heat pumps, Kangen Water® ionizers, and turnkey ETP/STP systems.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/products"
                    className="btn-aqua inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                  >
                    Explore Solutions
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <PhonePill variant="outline" className="py-3 px-6" />
                </div>

                {/* Minimalist Aqua Stat Strip */}
                <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#cbe5f2] max-w-md">
                  <div>
                    <div className="font-sans text-2xl font-bold tracking-tight text-[#0b2d48]">
                      {COMPANY.yearsExperience}
                    </div>
                    <div className="mt-0.5 text-xs text-[#52748d]">
                      Years Experience
                    </div>
                  </div>
                  <div>
                    <div className="font-sans text-2xl font-bold tracking-tight text-[#0b2d48]">
                      {COMPANY.customers}
                    </div>
                    <div className="mt-0.5 text-xs text-[#52748d]">
                      Customers Served
                    </div>
                  </div>
                  <div>
                    <div className="font-sans text-2xl font-bold tracking-tight text-[#0b2d48]">
                      20K LPH
                    </div>
                    <div className="mt-0.5 text-xs text-[#52748d]">
                      Max RO Capacity
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Clean Visual Frame */}
              <div className="lg:col-span-6">
                <div className="relative rounded-3xl overflow-hidden border border-[#bfe2f3] bg-[#edf7fc] shadow-[0_28px_60px_-24px_rgba(2,132,199,0.28)]">
                  <div className="relative aspect-4/3">
                    <Image
                      src="/images/hero-domestic-ro.jpg"
                      alt="Modern domestic RO water purifier dispensing crystal-clear drinking water"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  {/* Floating Glass Bottom Strip */}
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/75 bg-white/90 backdrop-blur-md px-5 py-3.5 flex items-center justify-between gap-4 shadow-lg">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0891b2]">
                        Complete Water Care
                      </p>
                      <p className="text-sm font-semibold text-[#0b2d48]">
                        Sales · Installation · Genuine Spares · AMC
                      </p>
                    </div>
                    <QuickQuoteButton
                      productName="Free Water Test & Purifier Consultation"
                      label="Book Water Test"
                      className="btn-aqua shrink-0 rounded-full px-4 py-2 text-xs font-semibold text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AUTHORIZED DISTRIBUTOR: Brand logo carousel */}
        <DistributorCarousel />

        {/* ======================================================
            DIVISIONS: Clean 8-Card Aqua Minimal Grid
        ====================================================== */}
        <section className="py-20 sm:py-24 bg-[#f3fafe] border-b border-[#dceff8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <SectionHeader
                eyebrow="Complete Portfolio"
                title="Every water solution under one roof"
                description="Residential purifiers, commercial dispensers, industrial treatment plants, heat pumps, and ionized alkaline systems."
              />
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284c7] hover:text-[#0b2d48] transition-colors shrink-0"
              >
                Browse full catalog <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {DIVISION_CARDS.map((div) => (
                <Link
                  key={div.title}
                  href={div.href}
                  className="card-aqua group flex flex-col overflow-hidden"
                >
                  <div className="h-40 w-full bg-linear-to-b from-[#f0f9fd] to-[#e4f3fa] border-b border-[#d5ecf7] p-4 flex items-center justify-center overflow-hidden">
                    <Image
                      src={div.image}
                      alt={div.title}
                      width={420}
                      height={280}
                      className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex flex-1 flex-col">
                    <h3 className="font-sans text-base font-bold text-[#0b2d48] group-hover:text-[#0284c7] transition-colors">
                      {div.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#42647d] flex-1">
                      {div.desc}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0284c7]">
                      Explore <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            FEATURED SOLUTIONS: Clean White Interlude
        ====================================================== */}
        <section className="py-20 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <SectionHeader
                eyebrow="Featured Systems"
                title="Trusted across homes &amp; factories"
                description="Most requested models across our Tirupur Head Office and Coimbatore Gandhipuram Branch."
              />
              <Link
                href="/products"
                className="inline-flex self-start items-center gap-2 rounded-full border border-[#b5d9ec] hover:border-[#0284c7] bg-[#f4fafe] px-5 py-2.5 text-xs font-semibold text-[#0b2d48] transition-colors shrink-0"
              >
                View All Products
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <FeaturedProductsGrid products={FEATURED_PRODUCTS} />
          </div>
        </section>

        {/* VIDEOS: Product and project clips */}
        <VideoShowcase />

        {/* ======================================================
            INDUSTRIAL RO: Deep Ocean Marine Surface
        ====================================================== */}
        <section className="ocean-marine-surface py-20 sm:py-28 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <SectionHeader
                  dark
                  eyebrow="Industrial Engineering"
                  title="Industrial RO Plants from 100 to 20,000 LPH"
                  description="Custom-fabricated SS & FRP water treatment skids, DM plants, and genuine spares built for continuous commercial and industrial duty."
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  {["100 LPH", "500 LPH", "1000 LPH", "3000 LPH", "6000 LPH", "20,000 LPH"].map(
                    (cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-cyan-200/25 bg-white/[0.08] px-3.5 py-1 text-xs font-medium text-sky-100 backdrop-blur-xs"
                      >
                        {cap}
                      </span>
                    )
                  )}
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-3 text-sm text-sky-100/85 border-t border-cyan-200/15">
                  {INDUSTRIAL_SPARES_LIST.slice(0, 8).map((item) => (
                    <li key={item} className="flex items-center gap-2.5 pt-1">
                      <Check className="h-4 w-4 text-[#67e8f9] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-3">
                  <Link
                    href="/industrial-solutions"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0b2d48] hover:bg-[#e4f5fc] transition-colors shadow-sm"
                  >
                    Industrial Solutions
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <QuickQuoteButton
                    productName="Industrial RO Plant (Custom LPH Capacity)"
                    label="Request Technical Quote"
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-white/5 hover:bg-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-cyan-200/20 shadow-2xl">
                  <div className="relative aspect-16/10">
                    <Image
                      src="/images/hero-industrial-ro.jpg"
                      alt="Stainless steel industrial RO water treatment plant with twin blue FRP vessels"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            KANGEN WATER®: Luminous Aqua Wellness Feature
        ====================================================== */}
        <section className="py-20 sm:py-24 bg-[#f3fafe] border-b border-[#dceff8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="card-aqua p-7 sm:p-10 lg:p-12 bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891b2]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" />
                    Authorized Distributor · ID {COMPANY.kangenDistributorId}
                  </p>
                  <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#0b2d48]">
                    Kangen Water®: Japanese Hydrogen-Rich Ionizers
                  </h2>
                  <p className="text-base leading-relaxed text-[#42647d]">
                    Enagic Leveluk K8 &amp; SD501 machines convert ordinary tap water into 5 specialized pH profiles (2.5 pH to 11.5 pH) for drinking, cooking, beauty care, and surface hygiene.
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    {[
                      { icon: Flame, label: "Lowers Boiling Point" },
                      { icon: Zap, label: "Saves Energy" },
                      { icon: Clock, label: "Saves Time" },
                      { icon: IndianRupee, label: "Saves Money" },
                    ].map((b) => (
                      <div
                        key={b.label}
                        className="flex items-center gap-2.5 rounded-xl border border-[#cde5f2] bg-[#f4fafe] px-3.5 py-2.5"
                      >
                        <b.icon className="h-4 w-4 text-[#0284c7] shrink-0" />
                        <span className="text-xs font-semibold text-[#0b2d48]">
                          {b.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href="/kangen-water"
                      className="btn-aqua inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white"
                    >
                      Explore Kangen Water®
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <QuickQuoteButton
                      productName="Kangen Water® Live Demo Inquiry"
                      label="Book Free Demo"
                      className="inline-flex items-center gap-2 rounded-full border border-[#b5d9ec] hover:border-[#0284c7] bg-white px-6 py-2.5 text-sm font-semibold text-[#0b2d48] transition-colors"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl overflow-hidden border border-[#cde5f2] bg-[#0b2d48]">
                    <Image
                      src="/images/products/kangen-banner.jpg"
                      alt="Enagic Kangen Water Leveluk K8 and SD501 machines"
                      width={760}
                      height={410}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            <KangenPhExplorer compact />
          </div>
        </section>

        {/* ======================================================
            WASTEWATER (ETP/STP) & HEAT PUMPS
        ====================================================== */}
        <section className="py-20 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
            {/* ETP & STP */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-[#cde5f2] shadow-md">
                  <div className="relative aspect-16/10">
                    <Image
                      src="/images/hero-wastewater-plant.jpg"
                      alt="Modern ETP and STP wastewater treatment facility"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6 space-y-6">
                <SectionHeader
                  eyebrow="Sustainability & Reuse"
                  title="ETP &amp; STP Wastewater Treatment"
                  description="Turnkey physical, chemical, and biological treatment systems built for safe discharge, ecosystem protection, and industrial water recycling."
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-[#cde5f2] p-5 bg-[#f4fafe]">
                    <h3 className="font-sans text-base font-bold text-[#0b2d48]">
                      ETP Plant
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#42647d]">
                      Purifies industrial effluent for compliant environmental release or factory process reuse.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#cde5f2] p-5 bg-[#f4fafe]">
                    <h3 className="font-sans text-base font-bold text-[#0b2d48]">
                      STP Plant
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#42647d]">
                      Packaged &amp; civil sewage plants safeguarding public health for apartments, hotels &amp; campuses.
                    </p>
                  </div>
                </div>
                <Link
                  href="/industrial-solutions#etp-stp"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284c7] hover:text-[#0b2d48] transition-colors"
                >
                  Explore ETP &amp; STP Engineering <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Heat Pumps + Spares Minimal 2-Column */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-aqua p-7 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891b2]">
                    Only ~30% Energy Consumption
                  </p>
                  <h3 className="mt-2 font-sans text-2xl font-bold text-[#0b2d48]">
                    Heat Pump Water Heaters
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#42647d]">
                    Eco-friendly air-to-water systems from <strong>Ariston / Racold</strong> and <strong>A.O. Smith HPA Series (300 &amp; 450 Ltrs)</strong> for residential and commercial hot water.
                  </p>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#f4fafe] border border-[#dceff8] p-2">
                    <Image
                      src="/images/products/heat-pump-racold.jpg"
                      alt="Ariston Racold Heat Pump"
                      width={320}
                      height={240}
                      className="h-36 w-full object-contain rounded-lg"
                    />
                  </div>
                  <div className="rounded-xl bg-[#f4fafe] border border-[#dceff8] p-2">
                    <Image
                      src="/images/products/heat-pump-aosmith.jpg"
                      alt="A.O. Smith HPA Series Heat Pump"
                      width={320}
                      height={240}
                      className="h-36 w-full object-contain rounded-lg"
                    />
                  </div>
                </div>
                <Link
                  href="/products?cat=heat-pumps"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284c7] hover:text-[#0b2d48]"
                >
                  View Heat Pumps <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="card-aqua p-7 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891b2]">
                    Stocked Inventory
                  </p>
                  <h3 className="mt-2 font-sans text-2xl font-bold text-[#0b2d48]">
                    Genuine Spares &amp; Service
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#42647d]">
                    Vessels, multiport valves, membranes, dosing pumps, UV sterilizers, ozonators, pressure gauges, and antiscalant chemicals ready for fast dispatch.
                  </p>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#f4fafe] border border-[#dceff8] p-2">
                    <Image
                      src="/images/products/spares-grid-left.jpg"
                      alt="UF plants, high pressure pumps, ozonators, UV lights"
                      width={320}
                      height={240}
                      className="h-36 w-full object-contain rounded-lg"
                    />
                  </div>
                  <div className="rounded-xl bg-[#f4fafe] border border-[#dceff8] p-2">
                    <Image
                      src="/images/products/spares-grid-right.jpg"
                      alt="Multiport valves, dosing pumps, membranes, rotameters"
                      width={320}
                      height={240}
                      className="h-36 w-full object-contain rounded-lg"
                    />
                  </div>
                </div>
                <Link
                  href="/industrial-solutions#spares"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284c7] hover:text-[#0b2d48]"
                >
                  View Spares Matrix <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            ABOUT PILLARS, BRANDS & TESTIMONIALS
        ====================================================== */}
        <section className="py-20 sm:py-24 bg-[#f3fafe] border-t border-[#dceff8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
            <div>
              <SectionHeader
                align="center"
                eyebrow="Why Asian Aqua Park"
                title="Built on quality since 2003"
                description="Over two decades of water treatment expertise backed by responsive local service."
                className="mb-12"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {ABOUT_PILLARS.slice(0, 6).map((p, idx) => (
                  <div
                    key={p.title}
                    className="card-aqua p-6 bg-white"
                  >
                    <span className="text-xs font-semibold text-[#0891b2]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-sans text-base font-bold text-[#0b2d48]">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#42647d]">
                      {p.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Brands Strip */}
            <div className="text-center space-y-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#52748d]">
                Authorized Sales &amp; Multi-Brand Support
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto">
                {AUTHORIZED_BRANDS.map((brand) => (
                  <span
                    key={brand}
                    className="rounded-full border border-[#cde5f2] bg-white px-4 py-1.5 text-xs font-semibold text-[#0b2d48]"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <SectionHeader
                align="center"
                eyebrow="Client Trust"
                title="Trusted across Tamil Nadu"
                className="mb-10"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {CUSTOMER_REVIEWS.slice(0, 3).map((review) => (
                  <div
                    key={review.name}
                    className="card-aqua p-6 bg-white flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex gap-0.5 text-amber-400 mb-3">
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm leading-relaxed text-[#42647d]">
                        &ldquo;{review.note}&rdquo;
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#e6f3f9]">
                      <p className="text-sm font-bold text-[#0b2d48]">
                        {review.name}
                      </p>
                      <p className="text-xs text-[#52748d]">
                        {review.location} · {review.product}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
