"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A video whose still picture downloads only when the visitor scrolls near it,
 * with a shimmering placeholder until that picture is ready.
 */
export function LazyVideo({ poster, title, src }: { poster: string; title: string; src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = new window.Image();
    still.onload = () => setState("ready");
    still.onerror = () => setState("failed");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        still.src = poster;
        observer.disconnect();
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      still.onload = still.onerror = null;
    };
  }, [poster]);

  return (
    <video
      ref={ref}
      src={src}
      poster={state === "ready" ? poster : undefined}
      width={478}
      height={850}
      controls
      playsInline
      preload="none"
      aria-label={title}
      onPlaying={() => setState((now) => (now === "loading" ? "failed" : now))}
      className={cn(
        "aspect-[478/850] h-auto w-full rounded-2xl border border-[#d9e8ea] bg-[#f5fafa] object-cover",
        state === "loading" && "skeleton"
      )}
    />
  );
}
