"use client";

import { useState } from "react";
import type { ImageProps } from "next/image";
import { SiteImage } from "@/components/SiteImage";
import { cn } from "@/lib/utils";

/** next/image with a shimmering placeholder in its own space until the photo arrives. */
export function SkeletonImage({ alt, className, ...props }: ImageProps) {
  const [loading, setLoading] = useState(true);
  return (
    <SiteImage
      {...props}
      alt={alt}
      onLoad={() => setLoading(false)}
      onError={() => setLoading(false)}
      className={cn(className, loading && "skeleton")}
    />
  );
}
