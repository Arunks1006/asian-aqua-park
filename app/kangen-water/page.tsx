import type { Metadata } from "next";
import { SkeletonImage } from "@/components/SkeletonImage";
import { Check, Flame, Zap, Clock, IndianRupee } from "lucide-react";
import { WaterBackdrop } from "@/components/WaterBackdrop";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PhonePill, SectionHeader } from "@/components/BrandElements";
import { KangenPhExplorer } from "@/components/KangenPhExplorer";
import { QuickQuoteButton } from "@/components/HomeClientSections";
import { COMPANY } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kangen Water® (Enagic) | Authorized Distributor",
  description: `Asian Aqua Park is an authorized Kangen Water® Distributor (ID: ${COMPANY.kangenDistributorId}) offering Japanese hydrogen-rich alkalized water ionizers including Leveluk K8 & SD501 in Tirupur & Coimbatore.`,
};

export default function KangenWaterPage() {
  return (
    <>
      <Navbar />
      <main className="hero-aqua relative flex-1 py-14 sm:py-20">
        <WaterBackdrop />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Clean Editorial Split Header */}
          <div className="card-aqua p-7 sm:p-10 lg:p-12 bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#007c8c]">
                  Authorized Distributor · ID {COMPANY.kangenDistributorId}
                </p>
                <h1 className="font-sans text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#16343b]">
                  Kangen Water®
                </h1>
                <p className="text-base sm:text-lg font-medium text-[#007c8c]">
                  Change Your Water. Change Your Life.
                </p>
                <p className="text-sm sm:text-base text-[#4a636a] leading-relaxed">
                  Japanese hydrogen-rich alkalized water ionizers (Leveluk K8 &amp; SD501) engineered to produce <strong>5 distinct water types</strong> from pH 2.5 to 11.5 for hydration, cooking, beauty care, and surface hygiene.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <QuickQuoteButton
                    productName="Kangen Water® Leveluk K8 / SD501 Free Demo"
                    label="Book Free Live Demo"
                    className="btn-aqua rounded-full px-6 py-3 text-sm font-semibold text-white"
                  />
                  <PhonePill variant="outline" />
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-[#d9e8ea] bg-[#f5fafa]">
                  <SkeletonImage
                    src="/images/products/kangen-banner.jpg"
                    sizes="(max-width: 1023px) calc(100vw - 80px), 540px"
                    alt="Kangen Water Leveluk K8 Enagic Ionizer Machines"
                    width={960}
                    height={520}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 4 Benefits */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Flame,
                title: "Lowers Boiling Point",
                desc: "Heats and extracts flavors faster for everyday cooking & beverages.",
              },
              {
                icon: Zap,
                title: "Saves Energy",
                desc: "Shorter cooking cycles help reduce daily kitchen gas and power use.",
              },
              {
                icon: Clock,
                title: "Saves Time",
                desc: "From produce washing to steaming, everyday kitchen prep speeds up.",
              },
              {
                icon: IndianRupee,
                title: "Saves Money",
                desc: "Replaces packaged water bottles and multiple household sprays.",
              },
            ].map((item) => (
              <div key={item.title} className="card-aqua p-6 bg-white">
                <item.icon className="h-5 w-5 text-[#007c8c] mb-3" />
                <h2 className="font-sans text-base font-bold text-[#16343b]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4a636a] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive pH Explorer */}
          <section className="space-y-8">
            <SectionHeader
              eyebrow="pH Spectrum"
              title="The pH Scale &amp; Daily Applications"
              description="Click any pH level below to explore uses across all five water profiles."
            />
            <KangenPhExplorer />
          </section>

          {/* Reference Diagrams */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-aqua p-6 space-y-4">
              <h3 className="font-sans text-lg font-bold text-[#16343b]">
                Cooking with Alkaline Water
              </h3>
              <div className="rounded-xl overflow-hidden border border-[#d9e8ea] bg-[#f7fbfb] p-2">
                <SkeletonImage
                  src="/images/products/kangen-ph-benefits.jpg"
                  sizes="(max-width: 767px) calc(100vw - 80px), (max-width: 1280px) calc(50vw - 80px), 530px"
                  alt="pH scale comparison from acidic to neutral to alkaline wellness"
                  width={680}
                  height={354}
                  className="w-full h-auto object-contain rounded-lg"
                />
              </div>
              <ul className="space-y-2 text-sm text-[#4a636a]">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#007c8c] shrink-0 mt-0.5" />
                  <span>Ideal for washing vegetables, fruits, rice &amp; pulses</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#007c8c] shrink-0 mt-0.5" />
                  <span>Brings out natural aroma in tea, coffee &amp; home-cooked meals</span>
                </li>
              </ul>
            </div>

            <div className="card-aqua p-6 space-y-4">
              <h3 className="font-sans text-lg font-bold text-[#16343b]">
                Leveluk SD501 Output Range
              </h3>
              <div className="rounded-xl overflow-hidden border border-[#d9e8ea] bg-[#f7fbfb] p-2">
                <SkeletonImage
                  src="/images/products/kangen-sd501-ph.jpg"
                  sizes="(max-width: 767px) calc(100vw - 80px), (max-width: 1280px) calc(50vw - 80px), 530px"
                  alt="Leveluk SD501 pH output range from 2.5 pH to 11.5 pH"
                  width={680}
                  height={354}
                  className="w-full h-auto object-contain rounded-lg"
                />
              </div>
              <ul className="space-y-2 text-sm text-[#4a636a]">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#007c8c] shrink-0 mt-0.5" />
                  <span>Kangen Water / Clean Water / Beauty Water / Strong Acidic / Strong Kangen</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#007c8c] shrink-0 mt-0.5" />
                  <span>Complete demo, installation &amp; local support by Asian Aqua Park</span>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
