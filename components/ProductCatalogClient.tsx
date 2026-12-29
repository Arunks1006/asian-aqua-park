"use client";

import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { CATEGORIES, PRODUCTS, type ProductCategoryId } from "@/lib/data";
import { ProductCard } from "./ProductCard";
import { QuoteModal } from "./QuoteModal";

export function ProductCatalogClient({
  initialCategory = "all",
}: {
  initialCategory?: ProductCategoryId | "all";
}) {
  const [selectedCat, setSelectedCat] = useState<ProductCategoryId | "all">(
    initialCategory
  );
  const [query, setQuery] = useState("");
  const [quoteProduct, setQuoteProduct] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = selectedCat === "all" || p.category === selectedCat;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        CATEGORIES.some((c) => c.id === p.category && c.label.toLowerCase().includes(q)) ||
        (p.subLabel ?? "").toLowerCase().includes(q) ||
        (p.capacity ?? "").toLowerCase().includes(q) ||
        p.features.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [selectedCat, query]);

  return (
    <div>
      {/* Minimal Aqua Filter Bar */}
      <div className="card-aqua p-4 sm:p-5 mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4a707a]" />
            <input
              type="search"
              aria-label="Search products"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Kent Pearl, 1000 LPH RO, Softener, Heat Pump, Kangen..."
              className="w-full rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] pl-10 pr-9 py-2.5 text-sm text-[#16343b] placeholder:text-[#557b85] focus:border-[#007c8c] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007c8c]/25"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4a707a] hover:text-[#16343b]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <p className="text-xs font-medium text-[#4a636a]">
            Showing <span className="font-semibold text-[#16343b]">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "product" : "products"}
          </p>
        </div>

        {/* Clean Aqua Category Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5 pt-4 border-t border-[#e8f1f2]">
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#007c8c] text-white shadow-xs"
                    : "bg-[#e6f5f5] text-[#4a636a] hover:bg-[#dcefef] hover:text-[#16343b]"
                }`}
              >
                {cat.label}{" "}
                <span className={active ? "text-white" : "text-[#4a707a]"}>
                  {cat.id === "all"
                    ? PRODUCTS.length
                    : PRODUCTS.filter((p) => p.category === cat.id).length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="card-aqua p-14 text-center">
          <p className="text-lg font-bold text-[#16343b]">
            No matching solutions found
          </p>
          <p className="mt-1 text-sm text-[#4a636a]">
            Try clearing your filter. We also engineer custom-capacity RO plants and spares on request.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCat("all");
            }}
            className="btn-aqua mt-5 rounded-full px-5 py-2 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              eager={index < 3}
              onQuote={(name) => setQuoteProduct(name)}
            />
          ))}
        </div>
      )}

      <QuoteModal
        open={quoteProduct !== null}
        productName={quoteProduct ?? ""}
        onClose={() => setQuoteProduct(null)}
      />
    </div>
  );
}
