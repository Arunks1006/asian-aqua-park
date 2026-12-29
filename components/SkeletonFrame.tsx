"use client";

import { useState, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** An embedded page (map or video) with a shimmering placeholder until it loads. */
export function SkeletonFrame({ title, className, ...props }: ComponentProps<"iframe"> & { title: string }) {
  const [loading, setLoading] = useState(true);
  return (
    <iframe
      {...props}
      title={title}
      onLoad={() => setLoading(false)}
      className={cn(className, loading && "skeleton")}
    />
  );
}
