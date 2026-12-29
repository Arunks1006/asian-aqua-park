"use client";

import { preload as preloadResource } from "react-dom";
import Image, { getImageProps, type ImageProps } from "next/image";
import { avifLoader, cloudinaryLoader, isOnCloudinary } from "@/lib/cloudinary";

/** Phones with very sharp screens: more than about twice the detail is not visible */
const SHARP_PHONE = "(max-width: 767px) and (min-resolution: 2.5dppx)";
const SHARP_PHONE_MAX_WIDTH = 828;

function avifSrcSets(props: Omit<ImageProps, "preload">) {
  const { srcSet, sizes } = getImageProps({ ...props, loader: avifLoader }).props;
  if (!srcSet) return null;
  const capped = srcSet
    .split(", ")
    .filter((entry) => Number(entry.match(/ (\d+)w$/)?.[1] ?? 0) <= SHARP_PHONE_MAX_WIDTH)
    .join(", ");
  return { full: srcSet, capped: capped || srcSet, sizes };
}

/**
 * next/image served by Cloudinary. Browsers that can show AVIF, the smallest format, use the
 * <source>s; the <img> inside is the fallback for the rest.
 */
export function SiteImage({ preload, ...props }: ImageProps) {
  if (typeof props.src !== "string" || !isOnCloudinary(props.src)) {
    return <Image {...props} alt={props.alt} preload={preload} />;
  }
  const avif = avifSrcSets(props);
  const link = { rel: "preload", as: "image", type: "image/avif", crossOrigin: props.crossOrigin } as const;
  return (
    <>
      {preload && avif && (
        <>
          <link {...link} media={SHARP_PHONE} imageSrcSet={avif.capped} imageSizes={avif.sizes} fetchPriority="high" />
          <link {...link} media={`not all and ${SHARP_PHONE}`} imageSrcSet={avif.full} imageSizes={avif.sizes} fetchPriority="high" />
        </>
      )}
      <picture className="contents">
        {avif && (
          <>
            <source type="image/avif" media={SHARP_PHONE} srcSet={avif.capped} sizes={avif.sizes} />
            <source type="image/avif" srcSet={avif.full} sizes={avif.sizes} />
          </>
        )}
        <Image
          {...props}
          alt={props.alt}
          loader={cloudinaryLoader}
          {...(preload && { loading: "eager", fetchPriority: "high" })}
        />
      </picture>
    </>
  );
}

/** Starts downloading a picture that is about to be shown, such as when a card is pointed at. */
export function preloadPhoto(src: string, sizes: string) {
  const avif = isOnCloudinary(src) && avifSrcSets({ src, alt: "", fill: true, sizes });
  if (!avif) return;
  preloadResource(avifLoader({ src, width: SHARP_PHONE_MAX_WIDTH }), {
    as: "image",
    type: "image/avif",
    imageSrcSet: window.matchMedia(SHARP_PHONE).matches ? avif.capped : avif.full,
    imageSizes: avif.sizes,
  });
}

/** Space the main photo takes on a product page */
export const PRODUCT_PHOTO_SIZES = "(max-width: 1023px) calc(100vw - 34px), 580px";
