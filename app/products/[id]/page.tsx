import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import { WaterBackdrop } from "@/components/WaterBackdrop";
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
      className="hero-aqua min-h-screen border-b border-[#d9e8ea] pt-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 h-5 w-56 rounded bg-[#e3eeef]" />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="aspect-square rounded-3xl border border-[#d9e8ea] bg-white sm:aspect-4/3 lg:aspect-square" />
          <div className="space-y-4">
            <div className="h-10 w-3/4 rounded bg-[#e3eeef]" />
            <div className="h-5 w-full rounded bg-[#e3eeef]" />
            <div className="h-9 w-40 rounded bg-[#e3eeef]" />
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
      <section className="hero-aqua relative border-b border-[#d9e8ea] pb-16 pt-8 sm:pb-20">
        <WaterBackdrop variant="faint" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#4a636a]">
              <li>
                <Link href="/products" className="hover:text-[#007c8c]">Products</Link>
              </li>
              {category && (
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <Link href={`/products?cat=${category.id}`} className="hover:text-[#007c8c]">
                    {category.label}
                  </Link>
                </li>
              )}
              <li className="flex items-center gap-1.5 font-semibold text-[#16343b]" aria-current="page">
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
                <p className="text-sm font-semibold text-[#006a78]">{product.subLabel}</p>
              )}
              <h1 className="mt-2 font-sans text-3xl font-bold leading-[1.12] tracking-tight text-[#16343b] sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4a636a]">{product.description}</p>

              {product.price && (
                <div className="mt-6">
                  <p className="text-3xl font-bold tracking-tight text-[#007c8c]">{product.price}</p>
                  <p className="mt-1 text-sm text-[#526b72]">
                    Approximate price. Contact us for the latest quote.
                  </p>
                </div>
              )}

              <ul className="mt-6 space-y-2.5 border-t border-[#d9e8ea] pt-6">
                {product.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-base text-[#16343b]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#007c8c]" />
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
                <dl className="mt-8 divide-y divide-[#e3eeef] rounded-2xl border border-[#d9e8ea] bg-white px-5 text-sm">
                  {details.ordering.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-6 py-3">
                      <dt className="shrink-0 text-[#526b72]">{label}</dt>
                      <dd className="text-right font-semibold text-[#16343b]">{value}</dd>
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
            <h2 className="font-sans text-2xl font-bold tracking-tight text-[#16343b] sm:text-3xl">
              Specifications
            </h2>
            {details.specs ? (
              <dl className="mt-6 overflow-hidden rounded-2xl border border-[#d9e8ea]">
                {details.specs.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-1 gap-x-6 gap-y-0.5 px-5 py-3.5 text-sm odd:bg-[#f7fbfb] sm:grid-cols-5"
                  >
                    <dt className="text-[#526b72] sm:col-span-2">{label}</dt>
                    <dd className="font-semibold text-[#16343b] [overflow-wrap:anywhere] sm:col-span-3">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className="mt-6 rounded-2xl border border-[#d9e8ea] bg-[#f7fbfb] p-6">
                <p className="text-base leading-relaxed text-[#4a636a]">
                  Specifications depend on your site, water quality and required capacity. Tell us what you need and we will share the full details.
                </p>
                <QuickQuoteButton
                  productName={product.name}
                  label="Ask for specifications"
                  className="mt-4 text-sm font-semibold text-[#007c8c] underline underline-offset-4 hover:text-[#16343b]"
                />
              </div>
            )}
          </div>

          <div className="space-y-10 lg:col-span-5">
            {details.overview && (
              <div>
                <h2 className="font-sans text-2xl font-bold tracking-tight text-[#16343b] sm:text-3xl">
                  About this {product.category === "service" ? "service" : "product"}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#4a636a]">{details.overview}</p>
              </div>
            )}
            {details.options && (
              <div>
                <h2 className="font-sans text-lg font-bold text-[#16343b]">{details.options.title}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {details.options.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] px-3.5 py-2 text-sm font-medium text-[#16343b]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {details.youtubeId && (
              <div>
                <h2 className="font-sans text-lg font-bold text-[#16343b]">Product video</h2>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${details.youtubeId}`}
                  title={`${product.name} video`}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="mt-4 aspect-video w-full rounded-2xl border border-[#d9e8ea]"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-[#e3eeef] bg-[#f5fafa] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader title={`More in ${category?.label ?? "Products"}`} className="mb-10" />
            <FeaturedProductsGrid products={related} />
          </div>
        </section>
      )}
    </>
  );
}
