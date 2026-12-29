"use client";

import { useState } from "react";
import { PRODUCT_PHOTO_SIZES, SiteImage, preloadPhoto } from "@/components/SiteImage";
import { SkeletonImage } from "@/components/SkeletonImage";
import { WHITE_BACKGROUND_PHOTOS } from "@/lib/white-background-photos";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const onWhite = WHITE_BACKGROUND_PHOTOS.has(images[active]);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-[#d9e8ea] bg-white sm:aspect-4/3 lg:aspect-square">
        {/* Room photos: a soft copy of the photo fills the space beside it */}
        {!onWhite && (
          <SiteImage
            key={`${images[active]}-fill`}
            src={images[active]}
            alt=""
            fill
            sizes="64px"
            quality={60}
            className="scale-125 object-cover blur-2xl"
          />
        )}
        <SkeletonImage
          key={images[active]}
          src={images[active]}
          alt={images.length > 1 ? `${name}, photo ${active + 1} of ${images.length}` : name}
          fill
          loading="eager"
          fetchPriority="high"
          sizes={PRODUCT_PHOTO_SIZES}
          className={`object-contain ${onWhite ? "p-4 sm:p-6" : ""}`}
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-2.5 sm:grid-cols-8 lg:grid-cols-6">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(index)}
              onPointerEnter={() => preloadPhoto(src, PRODUCT_PHOTO_SIZES)}
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={index === active}
              className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-white transition-colors ${
                index === active ? "border-[#007c8c]" : "border-[#e3eeef] hover:border-[#8cc9cd]"
              }`}
            >
              <SkeletonImage src={src} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
