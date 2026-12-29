"use client";

import Image, { type ImageProps } from "next/image";
import { cloudinaryLoader, isOnCloudinary } from "@/lib/cloudinary";

/** next/image that takes the picture from Cloudinary when it is there, else from /public. */
export function SiteImage({ alt, ...props }: ImageProps) {
  const remote = typeof props.src === "string" && isOnCloudinary(props.src);
  return <Image {...props} alt={alt} loader={remote ? cloudinaryLoader : undefined} />;
}
