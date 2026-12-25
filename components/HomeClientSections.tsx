"use client";

import { useState } from "react";
import { QuoteModal } from "./QuoteModal";
import { ProductCard } from "./ProductCard";
import type { ProductItem } from "@/lib/data";

export function FeaturedProductsGrid({ products }: { products: ProductItem[] }) {
  const [quoteProduct, setQuoteProduct] = useState<string | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuote={(name) => setQuoteProduct(name)}
          />
        ))}
      </div>
      <QuoteModal
        open={quoteProduct !== null}
        productName={quoteProduct ?? ""}
        onClose={() => setQuoteProduct(null)}
      />
    </>
  );
}

export function QuickQuoteButton({
  productName,
  label = "Request Free Quote",
  className = "",
}: {
  productName: string;
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {label}
      </button>
      <QuoteModal
        open={open}
        productName={productName}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
