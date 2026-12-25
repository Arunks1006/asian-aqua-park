import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PhonePill, SectionHeader } from "@/components/BrandElements";
import { FeaturedProductsGrid, QuickQuoteButton } from "@/components/HomeClientSections";
import { ProductGallery } from "@/components/ProductGallery";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
import { PRODUCT_DETAILS } from "@/lib/product-details";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: { title: product.name, description: product.description, images: [product.image] },
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<ProductSkeleton />}>
          <ProductContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

/** Matches the top section's layout so nothing jumps when the product loads. */
function ProductSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading product"
      className="hero-aqua-atmosphere min-h-screen border-b border-[#d5ecf7] pt-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 h-5 w-56 rounded bg-[#dceff8]" />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="aspect-square rounded-3xl border border-[#cde5f2] bg-white sm:aspect-4/3 lg:aspect-square" />
          <div className="space-y-4">
            <div className="h-10 w-3/4 rounded bg-[#dceff8]" />
            <div className="h-5 w-full rounded bg-[#dceff8]" />
            <div className="h-9 w-40 rounded bg-[#dceff8]" />
          </div>
        </div>
      </div>
    </div>
  );
}

async function ProductContent({ params }: Props) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) notFound();

  const details = PRODUCT_DETAILS[product.id] ?? {};
  const category = CATEGORIES.find((c) => c.id === product.category);
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  return (
    <>
      <section className="hero-aqua-atmosphere border-b border-[#d5ecf7] pb-16 pt-8 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#42647d]">
              <li>
                <Link href="/products" className="hover:text-[#0284c7]">Products</Link>
              </li>
              {category && (
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <Link href={`/products?cat=${category.id}`} className="hover:text-[#0284c7]">
                    {category.label}
                  </Link>
                </li>
              )}
              <li className="flex items-center gap-1.5 font-semibold text-[#0b2d48]" aria-current="page">
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
            <ProductGallery
              key={product.id}
              images={[product.image, ...(details.gallery ?? [])]}
              name={product.name}
            />

            <div>
              {product.subLabel && (
                <p className="text-sm font-semibold text-[#0e7490]">{product.subLabel}</p>
              )}
              <h1 className="mt-2 font-sans text-3xl font-bold leading-[1.12] tracking-tight text-[#0b2d48] sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#42647d]">{product.description}</p>

              {product.price && (
                <div className="mt-6">
                  <p className="text-3xl font-bold tracking-tight text-[#0284c7]">{product.price}</p>
                  <p className="mt-1 text-sm text-[#52748d]">
                    Approximate price. Contact us for the latest quote.
                  </p>
                </div>
              )}

              <ul className="mt-6 space-y-2.5 border-t border-[#cde5f2] pt-6">
                {product.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-base text-[#0b2d48]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#0284c7]" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <QuickQuoteButton
                  productName={product.name}
                  label="Request Quote"
                  className="btn-aqua rounded-full px-7 py-3 text-sm font-semibold text-white"
                />
                <PhonePill variant="outline" className="px-6 py-3" />
              </div>

              {details.ordering && (
                <dl className="mt-8 divide-y divide-[#dceff8] rounded-2xl border border-[#cde5f2] bg-white px-5 text-sm">
                  {details.ordering.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-6 py-3">
                      <dt className="shrink-0 text-[#52748d]">{label}</dt>
                      <dd className="text-right font-semibold text-[#0b2d48]">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h2 className="font-sans text-2xl font-bold tracking-tight text-[#0b2d48] sm:text-3xl">
              Specifications
            </h2>
            {details.specs ? (
              <dl className="mt-6 overflow-hidden rounded-2xl border border-[#cde5f2]">
                {details.specs.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-1 gap-x-6 gap-y-0.5 px-5 py-3.5 text-sm odd:bg-[#f4fafe] sm:grid-cols-5"
                  >
                    <dt className="text-[#52748d] sm:col-span-2">{label}</dt>
                    <dd className="font-semibold text-[#0b2d48] [overflow-wrap:anywhere] sm:col-span-3">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className="mt-6 rounded-2xl border border-[#cde5f2] bg-[#f4fafe] p-6">
                <p className="text-base leading-relaxed text-[#42647d]">
                  Specifications depend on your site, water quality and required capacity. Tell us what you need and we will share the full details.
                </p>
                <QuickQuoteButton
                  productName={product.name}
                  label="Ask for specifications"
                  className="mt-4 text-sm font-semibold text-[#0284c7] underline underline-offset-4 hover:text-[#0b2d48]"
                />
              </div>
            )}
          </div>

          <div className="space-y-10 lg:col-span-5">
            {details.overview && (
              <div>
                <h2 className="font-sans text-2xl font-bold tracking-tight text-[#0b2d48] sm:text-3xl">
                  About this {product.category === "service" ? "service" : "product"}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#42647d]">{details.overview}</p>
              </div>
            )}
            {details.options && (
              <div>
                <h2 className="font-sans text-lg font-bold text-[#0b2d48]">{details.options.title}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {details.options.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-[#cde5f2] bg-[#f4fafe] px-3.5 py-2 text-sm font-medium text-[#0b2d48]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {details.youtubeId && (
              <div>
                <h2 className="font-sans text-lg font-bold text-[#0b2d48]">Product video</h2>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${details.youtubeId}`}
                  title={`${product.name} video`}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="mt-4 aspect-video w-full rounded-2xl border border-[#cde5f2]"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-[#dceff8] bg-[#f3fafe] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader title={`More in ${category?.label ?? "Products"}`} className="mb-10" />
            <FeaturedProductsGrid products={related} />
          </div>
        </section>
      )}
    </>
  );
}
