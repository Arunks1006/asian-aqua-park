"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProductItem } from "@/lib/data";

export function ProductCard({
  product,
  onQuote,
}: {
  product: ProductItem;
  onQuote: (productName: string) => void;
}) {
  return (
    <article className="card-aqua group relative flex flex-col overflow-hidden h-full">
      {/* Image */}
      <div className="relative h-56 w-full bg-[#f5fafa] border-b border-[#d9e8ea] flex items-center justify-center overflow-hidden">
        {product.capacity && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-white/95 border border-[#d9e8ea] px-2.5 py-0.5 text-[11px] font-semibold text-[#16343b] shadow-2xs">
            {product.capacity}
          </span>
        )}
        {product.badge && (
          <span className="absolute right-4 top-4 z-10 rounded-full bg-[#e6f5f5] px-2.5 py-0.5 text-[11px] font-semibold text-[#007c8c]">
            {product.badge}
          </span>
        )}
        <Image
          src={product.image}
          alt={product.name}
          width={520}
          height={360}
          className={`h-full w-full ${
            product.imageFit === "cover" ? "object-cover" : "object-contain p-5 mix-blend-multiply"
          } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        {product.subLabel && (
          <p className="text-sm font-semibold text-[#007c8c]">
            {product.subLabel}
          </p>
        )}
        <h3 className="mt-1.5 font-sans text-lg font-bold tracking-tight text-[#16343b] leading-snug">
          {/* Stretched link: the whole card opens the product page */}
          <Link
            href={`/products/${product.id}`}
            className="transition-colors after:absolute after:inset-0 after:z-10 after:rounded-[1.25rem] group-hover:text-[#007c8c]"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4a636a] line-clamp-2">
          {product.description}
        </p>

        {product.price && (
          <p className="mt-3 text-lg font-bold text-[#007c8c]">{product.price}</p>
        )}

        <ul className="mt-4 space-y-1.5 flex-1 border-t border-[#e8f1f2] pt-4">
          {product.features.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2.5 text-xs font-medium text-[#4a636a]"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#12b5bd]"
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#007c8c]" aria-hidden="true">
          View full details <ArrowUpRight className="h-4 w-4" />
        </p>

        <button
          type="button"
          onClick={() => onQuote(product.name)}
          className="relative z-20 mt-3 w-full inline-flex items-center justify-between rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] px-4 py-2.5 text-sm font-semibold text-[#16343b] hover:bg-[#007c8c] hover:border-[#007c8c] hover:text-white transition-colors"
        >
          <span>Request Quote</span>
          <ArrowUpRight className="h-4 w-4 opacity-70" />
        </button>
      </div>
    </article>
  );
}
