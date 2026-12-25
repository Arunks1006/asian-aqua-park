import type { Metadata } from "next";
import Link from "next/link";
import { Check, Star } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PhonePill, SectionHeader } from "@/components/BrandElements";
import {
  COMPANY,
  AUTHORIZED_BRANDS,
  CUSTOMER_REVIEWS,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "About Our Organization",
  description:
    "Established in 2004, Asian Aqua Park provides water purification and water treatment solutions for residential, commercial and industrial requirements.",
};

const FOUNDED = "2004";

const MISSION = [
  "To provide quality water purification solutions at competitive prices.",
  "To deliver reliable products for domestic, commercial and industrial applications.",
  "To offer professional installation, maintenance and after-sales service.",
  "To build long-term relationships through trust, transparency and customer satisfaction.",
];

const WHY_CHOOSE = [
  `Established industry experience since ${FOUNDED}.`,
  "Wide range of domestic and industrial water treatment products.",
  "Quality-focused product selection.",
  "Customized water treatment solutions.",
  "Professional installation and service support.",
  "Competitive pricing and dependable customer care.",
];

const RANGE = [
  { label: "Domestic RO, UV and UF Water Purifiers", href: "/products?cat=domestic" },
  { label: "Commercial RO Water Purification Plants", href: "/products?cat=commercial" },
  { label: "Industrial RO Plants", href: "/products?cat=industrial" },
  { label: "Water Softeners and DM Plants", href: "/products?cat=softeners" },
  { label: "Sewage Treatment Plants (STP)", href: "/products?cat=etp-stp" },
  { label: "Effluent Treatment Plants (ETP)", href: "/products?cat=etp-stp" },
  { label: "Water Coolers and Hot & Cold Dispensers", href: "/products?cat=dispensers" },
  { label: "RO Pumps, Membranes and Spare Parts", href: "/products?cat=spares" },
  { label: "Filter Media, FRP Vessels and Multiport Valves", href: "/products?cat=spares" },
  { label: "Installation, Maintenance and Repair Services", href: "/products?cat=service" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Intro */}
        <section className="hero-aqua-atmosphere border-b border-[#d5ecf7] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-6">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891b2]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" />
                About Asian Aqua Park
              </p>
              <h1 className="font-sans text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0b2d48]">
                Pure Water. Healthy Life.
              </h1>
              <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#42647d]">
                <p>
                  Established in {FOUNDED}, Asian Aqua Park is a trusted name in the water purification and water treatment industry, providing comprehensive solutions for residential, commercial and industrial requirements.
                </p>
                <p>
                  Headquartered in Tamil Nadu, we specialize in the supply, manufacturing, trading, installation and servicing of a wide range of water purification systems and treatment equipment.
                </p>
              </div>
              <PhonePill />
            </div>

            {/* Clean Metrics Bar */}
            <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { label: "Established", value: FOUNDED, sub: `${COMPANY.yearsExperience} Years Experience` },
                { label: "Satisfied Customers", value: COMPANY.customers, sub: "Homes & Industries" },
                { label: "Branch Network", value: "2 Offices", sub: "Tirupur HO & Coimbatore" },
                { label: "GST Verified", value: "Active", sub: COMPANY.gst },
              ].map((item) => (
                <div
                  key={item.label}
                  className="card-aqua p-6 bg-white"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0891b2]">
                    {item.label}
                  </p>
                  <p className="mt-2 font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#0b2d48]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-[#52748d]">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who We Are */}
        <section className="py-20 bg-white border-b border-[#dceff8]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <SectionHeader
              eyebrow="Who We Are"
              title="Reliable water treatment, tailored to you"
              className="lg:col-span-5"
            />
            <div className="space-y-4 text-base leading-relaxed text-[#42647d] lg:col-span-7">
              <p>
                Our product portfolio includes Domestic RO Water Purifiers, Commercial RO Plants, Industrial RO Systems, Water Softeners, DM Plants, STP, ETP, Water Dispensers, Pumps, Filter Media, RO Membranes and Water Treatment Accessories.
              </p>
              <p>
                With a strong focus on product quality, technical expertise and customer satisfaction, we aim to deliver reliable and cost-effective water treatment solutions tailored to individual requirements.
              </p>
              <p>
                We believe that access to clean and quality water is essential for a healthier life and a sustainable future.
              </p>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20 bg-[#f3fafe] border-b border-[#dceff8]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="ocean-marine-surface rounded-[1.25rem] p-8 text-white sm:p-10">
              <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight">Our Vision</h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-sky-100/90">
                To become a trusted and preferred water purification solutions provider by delivering innovative technology, dependable products and excellent customer support.
              </p>
            </div>
            <div className="card-aqua p-8 sm:p-10">
              <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#0b2d48]">Our Mission</h2>
              <ul className="mt-4 space-y-3">
                {MISSION.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed text-[#42647d]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#0284c7]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-white border-b border-[#dceff8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader eyebrow="Why Us" title="Why Choose Asian Aqua Park" className="mb-10" />
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE.map((item) => (
                <li key={item} className="card-aqua flex gap-3 p-6 text-base font-semibold leading-relaxed text-[#0b2d48]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#0284c7]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Product & Service Range */}
        <section className="py-20 bg-[#f3fafe] border-b border-[#dceff8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader eyebrow="What We Offer" title="Our Product & Service Range" className="mb-10" />
            <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
              {RANGE.map((item) => (
                <li key={item.label} className="border-b border-[#cde5f2]">
                  <Link href={item.href} className="block py-4 text-base font-semibold text-[#0b2d48] transition-colors hover:text-[#0284c7]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-lg font-bold text-[#0b2d48]">
              Asian Aqua Park – Your Trusted Partner for Complete Water Purification Solutions.
            </p>
          </div>
        </section>

        {/* Corporate Video & Facts */}
        <section className="py-20 bg-white border-b border-[#dceff8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-5">
                <SectionHeader
                  eyebrow="Company Profile"
                  title="Corporate Overview"
                  description="Explore our full product range, installation expertise, and industrial capabilities."
                />
                <dl className="divide-y divide-[#dceff8] rounded-2xl border border-[#cde5f2] bg-[#f4fafe] px-5 text-sm">
                  {[
                    ["Proprietor", COMPANY.proprietor],
                    ["GSTIN", COMPANY.gst],
                    ["Kangen ID", COMPANY.kangenDistributorId],
                    ["Direct Phone", COMPANY.phone],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between py-3">
                      <dt className="text-[#52748d]">{k}</dt>
                      <dd className="font-semibold text-[#0b2d48]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[#cde5f2] overflow-hidden bg-[#0b2d48] shadow-md">
                  <div className="relative aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${COMPANY.corporateVideoId}`}
                      title="Asian Aqua Park Corporate Video"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Brands & Reviews */}
        <section className="py-20 bg-[#f3fafe]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="text-center space-y-6">
              <SectionHeader
                align="center"
                eyebrow="Partnerships"
                title="Brands We Support"
              />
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

            <div>
              <SectionHeader
                align="center"
                eyebrow="Testimonials"
                title="Customer Feedback"
                className="mb-10"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {CUSTOMER_REVIEWS.map((r) => (
                  <div
                    key={r.name}
                    className="card-aqua p-6 bg-white flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex gap-0.5 text-amber-400 mb-3">
                        {Array.from({ length: r.rating }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm leading-relaxed text-[#42647d]">
                        &ldquo;{r.note}&rdquo;
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#e6f3f9]">
                      <p className="text-sm font-bold text-[#0b2d48]">{r.name}</p>
                      <p className="text-xs text-[#52748d]">
                        {r.location} · {r.product}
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
