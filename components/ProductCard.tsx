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
      {/* Glacial Aqua Studio Image Canvas */}
      <div className="relative h-56 w-full bg-linear-to-b from-[#f0f9fd] to-[#e4f3fa] border-b border-[#d5ecf7] flex items-center justify-center overflow-hidden">
        {product.capacity && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-white/95 border border-[#bde0f2] px-2.5 py-0.5 text-[11px] font-semibold text-[#0b2d48] shadow-2xs">
            {product.capacity}
          </span>
        )}
        {product.badge && (
          <span className="absolute right-4 top-4 z-10 rounded-full bg-[#0a3a57] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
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
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0891b2]">
            {product.subLabel}
          </p>
        )}
        <h3 className="mt-1.5 font-sans text-lg font-bold tracking-tight text-[#0b2d48] leading-snug">
          {/* Stretched link: the whole card opens the product page */}
          <Link
            href={`/products/${product.id}`}
            className="transition-colors after:absolute after:inset-0 after:z-10 after:rounded-[1.25rem] group-hover:text-[#0284c7]"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#42647d] line-clamp-2">
          {product.description}
        </p>

        {product.price && (
          <p className="mt-3 text-lg font-bold text-[#0284c7]">{product.price}</p>
        )}

        <ul className="mt-4 space-y-1.5 flex-1 border-t border-[#e6f3f9] pt-4">
          {product.features.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2.5 text-xs font-medium text-[#35566f]"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06b6d4]"
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#0284c7]" aria-hidden="true">
          View full details <ArrowUpRight className="h-4 w-4" />
        </p>

        <button
          type="button"
          onClick={() => onQuote(product.name)}
          className="relative z-20 mt-3 w-full inline-flex items-center justify-between rounded-xl border border-[#cde5f2] bg-[#f4fafe] px-4 py-2.5 text-sm font-semibold text-[#0b2d48] hover:bg-[#0284c7] hover:border-[#0284c7] hover:text-white transition-colors"
        >
          <span>Request Quote</span>
          <ArrowUpRight className="h-4 w-4 opacity-70" />
        </button>
      </div>
    </article>
  );
}
