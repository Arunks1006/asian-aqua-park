import Link from "next/link";
import { SkeletonImage } from "@/components/SkeletonImage";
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
import { HeroDroplets } from "@/components/HeroDroplets";
import { WaterBackdrop } from "@/components/WaterBackdrop";
import { JsonLd } from "@/components/JsonLd";
import { shareImageUrl } from "@/lib/cloudinary";
import { SITE_URL } from "@/lib/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PhonePill, SectionHeader } from "@/components/BrandElements";
import {
  FeaturedProductsGrid,
  QuickQuoteButton,
} from "@/components/HomeClientSections";
import { DistributorMarquee } from "@/components/DistributorMarquee";
import { LogoRing } from "@/components/LogoRing";
import { VideoShowcase } from "@/components/VideoShowcase";
import { KangenPhExplorer } from "@/components/KangenPhExplorer";
import {
  COMPANY,
  ABOUT_PILLARS,
  PRODUCTS,
  AUTHORIZED_BRANDS,
  CLIENTS,
  CUSTOMER_REVIEWS,
  INDUSTRIAL_SPARES_LIST,
} from "@/lib/data";

const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured).slice(0, 6);

const DIVISION_CARDS = [
  {
    title: "Domestic RO Purifiers",
    desc: "Prolife Copper, Chrome Unique Mineral & Alkaline, Aqua 2090, LX One",
    href: "/products?cat=domestic",
    image: "/images/product-cards/domestic-prolife-copper-card.webp",
  },
  {
    title: "Kent RO & UV Models",
    desc: "Pearl Star, Crystal Star, Kent Maxx, Under-Counter & Pearl Black",
    href: "/products?cat=kent",
    image: "/images/product-cards/kent-pearl-star-card.webp",
  },
  {
    title: "Commercial RO Systems",
    desc: "25, 50 & 100 LPH Kelvin systems for hotels, hospitals & schools",
    href: "/products?cat=commercial",
    image: "/images/product-cards/commercial-50-lph-card.webp",
  },
  {
    title: "Water Dispensers",
    desc: "Kelvin SS and Atlantis dispensers with hot, cold & normal water",
    href: "/products?cat=dispensers",
    image: "/images/product-cards/kelvin-ss-dispensers-card.webp",
  },
  {
    title: "Water Softeners",
    desc: "Automatic, manual & salt-free softeners for hard borewell water",
    href: "/products?cat=softeners",
    image: "/images/product-cards/kelvin-water-softener-card.webp",
  },
  {
    title: "Industrial RO Plants",
    desc: "100 LPH to 20,000 LPH turnkey skids, vessels & full spares",
    href: "/industrial-solutions#industrial-ro",
    image: "/images/product-cards/industrial-ro-1000-card.webp",
  },
  {
    title: "Heat Pumps & Spares",
    desc: "Ariston/Racold & A.O. Smith heat pumps plus genuine plant spares",
    href: "/industrial-solutions#heat-pumps",
    image: "/images/product-cards/heat-pump-racold-card.webp",
  },
  {
    title: "Kangen Water® & ETP/STP",
    desc: "Enagic Leveluk alkaline ionizers & turnkey wastewater treatment",
    href: "/kangen-water",
    image: "/images/product-cards/kangen-banner-card.webp",
  },
];

const BUSINESS = {
  "@type": "LocalBusiness",
  name: COMPANY.name,
  description: COMPANY.tagline,
  telephone: "+91" + COMPANY.phone.replace(/\s/g, ""),
  ...(SITE_URL && { url: SITE_URL, image: shareImageUrl("/images/home/hero-domestic-ro.jpg") }),
  address: {
    "@type": "PostalAddress",
    streetAddress: "26/206, Pitchampalayam Road, Near Sivan Theater, NBS Road",
    addressLocality: "Tirupur",
    addressRegion: "Tamil Nadu",
    postalCode: "641602",
    addressCountry: "IN",
  },
  areaServed: "Tamil Nadu",
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={BUSINESS} />
      <Navbar />

      <main className="flex-1">
        {/* ======================================================
            HERO
        ====================================================== */}
        <section className="hero-aqua relative">
          <WaterBackdrop variant="hero" />
          <HeroDroplets />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:pt-24 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 space-y-7">
                <p className="text-sm font-semibold text-[#007c8c]">
                  Since {COMPANY.since} · Tirupur &amp; Coimbatore
                </p>

                <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#16343b]">
                  Pure water engineered for{" "}
                  homes &amp; industry.
                </h1>

                <p className="max-w-lg text-base sm:text-lg leading-relaxed text-[#4a636a]">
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
                <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#d9e8ea] max-w-md">
                  <div>
                    <div className="font-sans text-2xl font-bold tracking-tight text-[#16343b]">
                      {COMPANY.yearsExperience}
                    </div>
                    <div className="mt-0.5 text-sm text-[#4a636a]">
                      Years Experience
                    </div>
                  </div>
                  <div>
                    <div className="font-sans text-2xl font-bold tracking-tight text-[#16343b]">
                      {COMPANY.customers}
                    </div>
                    <div className="mt-0.5 text-sm text-[#4a636a]">
                      Customers Served
                    </div>
                  </div>
                  <div>
                    <div className="font-sans text-2xl font-bold tracking-tight text-[#16343b]">
                      20K LPH
                    </div>
                    <div className="mt-0.5 text-sm text-[#4a636a]">
                      Max RO Capacity
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Clean Visual Frame */}
              <div className="lg:col-span-6">
                <div className="relative rounded-3xl overflow-hidden border border-[#d9e8ea] bg-[#f5fafa]">
                  <div className="relative aspect-4/3">
                    <SkeletonImage
                      src="/images/home/hero-domestic-ro.jpg"
                      sizes="(max-width: 1023px) calc(100vw - 50px), 590px"
                      alt="Modern domestic RO water purifier dispensing crystal-clear drinking water"
                      fill
                      loading="eager"
                      fetchPriority="high"
                      className="object-cover"
                    />
                  </div>
                  {/* Floating Glass Bottom Strip */}
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white px-5 py-3.5 flex items-center justify-between gap-4 shadow-sm">
                    <div>
                      <p className="text-sm font-semibold text-[#007c8c]">
                        Complete Water Care
                      </p>
                      <p className="text-sm font-semibold text-[#16343b]">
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

        {/* OUR VALUABLE CUSTOMERS: Rotating 3D logo ring */}
        <LogoRing
          title="Our Valuable Customers"
          description="Hospitals, textile companies, food producers and institutions we work with."
          logos={CLIENTS}
          secondsPerLogo={2.4}
        >
          <Link
            href="/clients"
            className="btn-aqua inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
          >
            View All Clients
            <ArrowRight className="h-4 w-4" />
          </Link>
        </LogoRing>

        {/* ======================================================
            DIVISIONS: Clean 8-Card Aqua Minimal Grid
        ====================================================== */}
        <section className="py-20 sm:py-24 bg-[#f5fafa] border-b border-[#e3eeef]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <SectionHeader
                eyebrow="Complete Portfolio"
                title="Every water solution under one roof"
                description="Residential purifiers, commercial dispensers, industrial treatment plants, heat pumps, and ionized alkaline systems."
              />
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#007c8c] hover:text-[#16343b] transition-colors shrink-0"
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
                  <div className="aspect-4/3 w-full overflow-hidden border-b border-[#e3eeef] bg-white">
                    <SkeletonImage
                      src={div.image}
                      sizes="(max-width: 639px) calc(100vw - 34px), (max-width: 1023px) calc(50vw - 36px), 290px"
                      alt={div.title}
                      width={480}
                      height={360}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex flex-1 flex-col">
                    <h3 className="font-sans text-base font-bold text-[#16343b] group-hover:text-[#007c8c] transition-colors">
                      {div.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4a636a] flex-1">
                      {div.desc}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#007c8c]">
                      Explore <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* AUTHORIZED DISTRIBUTOR: Scrolling brand marquee */}
        <DistributorMarquee />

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
                className="inline-flex self-start items-center gap-2 rounded-full border border-[#bfdcdf] hover:border-[#007c8c] bg-[#f7fbfb] px-5 py-2.5 text-xs font-semibold text-[#16343b] transition-colors shrink-0"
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
            INDUSTRIAL RO
        ====================================================== */}
        <section className="py-20 sm:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <SectionHeader
                  eyebrow="Industrial Engineering"
                  title="Industrial RO Plants from 100 to 20,000 LPH"
                  description="Custom-fabricated SS & FRP water treatment skids, DM plants, and genuine spares built for continuous commercial and industrial duty."
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  {["100 LPH", "500 LPH", "1000 LPH", "3000 LPH", "6000 LPH", "20,000 LPH"].map(
                    (cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-[#d9e8ea] bg-[#f7fbfb] px-3.5 py-1 text-xs font-medium text-[#16343b]"
                      >
                        {cap}
                      </span>
                    )
                  )}
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-3 text-sm text-[#4a636a] border-t border-[#e3eeef]">
                  {INDUSTRIAL_SPARES_LIST.slice(0, 8).map((item) => (
                    <li key={item} className="flex items-center gap-2.5 pt-1">
                      <Check className="h-4 w-4 text-[#007c8c] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-3">
                  <Link
                    href="/industrial-solutions"
                    className="inline-flex items-center gap-2 rounded-full btn-aqua px-6 py-3 text-sm font-semibold text-white"
                  >
                    Industrial Solutions
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <QuickQuoteButton
                    productName="Industrial RO Plant (Custom LPH Capacity)"
                    label="Request Technical Quote"
                    className="inline-flex items-center gap-2 rounded-full border border-[#bfdcdf] hover:border-[#007c8c] bg-white px-6 py-3 text-sm font-semibold text-[#16343b] transition-colors"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-[#d9e8ea]">
                  <div className="relative aspect-16/10">
                    <SkeletonImage
                      src="/images/home/hero-industrial-ro.jpg"
                      sizes="(max-width: 1023px) calc(100vw - 50px), 590px"
                      alt="Stainless steel industrial RO water treatment plant with twin blue FRP vessels"
                      fill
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
        <section className="py-20 sm:py-24 bg-[#f5fafa] border-b border-[#e3eeef]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="card-aqua p-7 sm:p-10 lg:p-12 bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#007c8c]">
                    Authorized Distributor · ID {COMPANY.kangenDistributorId}
                  </p>
                  <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#16343b]">
                    Kangen Water®: Japanese Hydrogen-Rich Ionizers
                  </h2>
                  <p className="text-base leading-relaxed text-[#4a636a]">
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
                        className="flex items-center gap-2.5 rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] px-3.5 py-2.5"
                      >
                        <b.icon className="h-4 w-4 text-[#007c8c] shrink-0" />
                        <span className="text-xs font-semibold text-[#16343b]">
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
                      className="inline-flex items-center gap-2 rounded-full border border-[#bfdcdf] hover:border-[#007c8c] bg-white px-6 py-2.5 text-sm font-semibold text-[#16343b] transition-colors"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl overflow-hidden border border-[#d9e8ea] bg-[#f5fafa]">
                    <SkeletonImage
                      src="/images/products/kangen-banner.jpg"
                      sizes="(max-width: 1023px) calc(100vw - 80px), 540px"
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
                <div className="rounded-2xl overflow-hidden border border-[#d9e8ea]">
                  <div className="relative aspect-16/10">
                    <SkeletonImage
                      src="/images/home/hero-wastewater-plant.jpg"
                      sizes="(max-width: 1023px) calc(100vw - 50px), 590px"
                      alt="Modern ETP and STP wastewater treatment facility"
                      fill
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
                  <div className="rounded-2xl border border-[#d9e8ea] p-5 bg-[#f7fbfb]">
                    <h3 className="font-sans text-base font-bold text-[#16343b]">
                      ETP Plant
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4a636a]">
                      Purifies industrial effluent for compliant environmental release or factory process reuse.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#d9e8ea] p-5 bg-[#f7fbfb]">
                    <h3 className="font-sans text-base font-bold text-[#16343b]">
                      STP Plant
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4a636a]">
                      Packaged &amp; civil sewage plants safeguarding public health for apartments, hotels &amp; campuses.
                    </p>
                  </div>
                </div>
                <Link
                  href="/industrial-solutions#etp-stp"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#007c8c] hover:text-[#16343b] transition-colors"
                >
                  Explore ETP &amp; STP Engineering <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Heat Pumps + Spares Minimal 2-Column */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-aqua p-7 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#007c8c]">
                    Only ~30% Energy Consumption
                  </p>
                  <h3 className="mt-2 font-sans text-2xl font-bold text-[#16343b]">
                    Heat Pump Water Heaters
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a636a]">
                    Eco-friendly air-to-water systems from <strong>Ariston / Racold</strong> and <strong>A.O. Smith HPA Series (300 &amp; 450 Ltrs)</strong> for residential and commercial hot water.
                  </p>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="overflow-hidden rounded-xl border border-[#e3eeef] bg-white">
                    <SkeletonImage
                      src="/images/product-cards/heat-pump-racold-card.webp"
                      sizes="(max-width: 639px) calc(50vw - 50px), (max-width: 1023px) 20vw, 264px"
                      alt="Ariston Racold Heat Pump"
                      width={320}
                      height={240}
                      className="aspect-4/3 w-full object-cover"
                    />
                  </div>
                  <div className="overflow-hidden rounded-xl border border-[#e3eeef] bg-white">
                    <SkeletonImage
                      src="/images/product-cards/heat-pump-aosmith-card.webp"
                      sizes="(max-width: 639px) calc(50vw - 50px), (max-width: 1023px) 20vw, 264px"
                      alt="A.O. Smith HPA Series Heat Pump"
                      width={320}
                      height={240}
                      className="aspect-4/3 w-full object-cover"
                    />
                  </div>
                </div>
                <Link
                  href="/products?cat=heat-pumps"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#007c8c] hover:text-[#16343b]"
                >
                  View Heat Pumps <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="card-aqua p-7 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#007c8c]">
                    Stocked Inventory
                  </p>
                  <h3 className="mt-2 font-sans text-2xl font-bold text-[#16343b]">
                    Genuine Spares &amp; Service
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a636a]">
                    Vessels, multiport valves, membranes, dosing pumps, UV sterilizers, ozonators, pressure gauges, and antiscalant chemicals ready for fast dispatch.
                  </p>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="overflow-hidden rounded-xl border border-[#e3eeef] bg-white">
                    <SkeletonImage
                      src="/images/product-cards/spares-grid-left-card.webp"
                      sizes="(max-width: 639px) calc(50vw - 50px), (max-width: 1023px) 20vw, 264px"
                      alt="UF plants, high pressure pumps, ozonators, UV lights"
                      width={320}
                      height={240}
                      className="aspect-4/3 w-full object-cover"
                    />
                  </div>
                  <div className="overflow-hidden rounded-xl border border-[#e3eeef] bg-white">
                    <SkeletonImage
                      src="/images/product-cards/spares-grid-right-card.webp"
                      sizes="(max-width: 639px) calc(50vw - 50px), (max-width: 1023px) 20vw, 264px"
                      alt="Multiport valves, dosing pumps, membranes, rotameters"
                      width={320}
                      height={240}
                      className="aspect-4/3 w-full object-cover"
                    />
                  </div>
                </div>
                <Link
                  href="/industrial-solutions#spares"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#007c8c] hover:text-[#16343b]"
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
        <section className="py-20 sm:py-24 bg-[#f5fafa] border-t border-[#e3eeef]">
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
                {ABOUT_PILLARS.slice(0, 6).map((p) => (
                  <div
                    key={p.title}
                    className="card-aqua p-6 bg-white"
                  >
                    <h3 className="font-sans text-base font-bold text-[#16343b]">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4a636a]">
                      {p.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Brands Strip */}
            <div className="text-center space-y-6">
              <p className="text-sm font-semibold text-[#526b72]">
                Authorized Sales &amp; Multi-Brand Support
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto">
                {AUTHORIZED_BRANDS.map((brand) => (
                  <span
                    key={brand}
                    className="rounded-full border border-[#d9e8ea] bg-white px-4 py-1.5 text-xs font-semibold text-[#16343b]"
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
                      <p className="text-sm leading-relaxed text-[#4a636a]">
                        &ldquo;{review.note}&rdquo;
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#e8f1f2]">
                      <p className="text-sm font-bold text-[#16343b]">
                        {review.name}
                      </p>
                      <p className="text-xs text-[#526b72]">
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
