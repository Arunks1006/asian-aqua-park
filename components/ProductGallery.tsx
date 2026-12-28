"use client";

import { useState } from "react";
import Image from "next/image";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-[#d9e8ea] bg-white sm:aspect-4/3 lg:aspect-square">
        <Image
          key={images[active]}
          src={images[active]}
          alt={images.length > 1 ? `${name}, photo ${active + 1} of ${images.length}` : name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 560px"
          className="object-contain p-4 sm:p-6"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-2.5 sm:grid-cols-8 lg:grid-cols-6">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={index === active}
              className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-white transition-colors ${
                index === active ? "border-[#007c8c]" : "border-[#e3eeef] hover:border-[#8cc9cd]"
              }`}
            >
              <Image src={src} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
