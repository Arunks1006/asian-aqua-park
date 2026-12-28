import type { Metadata } from "next";
import { Suspense } from "react";
import { WaterBackdrop } from "@/components/WaterBackdrop";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/BrandElements";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import { CATEGORIES, type ProductCategoryId } from "@/lib/data";

export const metadata: Metadata = {
  title: "Products & Solutions Catalog",
  description:
    "Browse Domestic RO, Kent Models, Commercial RO (25/50/100 LPH), Kelvin SS Dispensers, Water Softeners, Industrial RO Plants (100–20,000 LPH), Heat Pumps, Kangen Water®, Spares, and ETP/STP.",
};

const VALID_CATS = new Set<string>(CATEGORIES.map((c) => c.id));

async function CatalogContent({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const params = await searchParams;
  const raw = params.cat ?? "all";
  const initialCategory = (
    VALID_CATS.has(raw) ? raw : "all"
  ) as ProductCategoryId | "all";
  return <ProductCatalogClient key={initialCategory} initialCategory={initialCategory} />;
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  return (
    <>
      <Navbar />
      <main className="hero-aqua relative flex-1 py-14 sm:py-20">
        <WaterBackdrop />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Product Catalog"
            title="Purifiers, Plants &amp; Spares"
            description="Filter by division or search any model, LPH capacity, softener, heat pump, or spare component."
            className="mb-10"
          />

          <Suspense
            fallback={
              <div className="card-aqua p-12 text-center text-sm font-medium text-[#4a636a]">
                Loading catalog...
              </div>
            }
          >
            <CatalogContent searchParams={searchParams} />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
