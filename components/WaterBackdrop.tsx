import { SiteImage } from "@/components/SiteImage";

/**
 * Pale water splash behind a page intro. The parent needs `relative`, and so does
 * the content after it. "hero" fills the section, "band" stays along the
 * top edge, and "faint" is a quieter band for pages with text across the full width.
 */
export function WaterBackdrop({ variant = "band" }: { variant?: "hero" | "band" | "faint" }) {
  return (
    <div
      aria-hidden="true"
      className={`water-backdrop pointer-events-none absolute inset-x-0 top-0 overflow-hidden ${
        variant === "hero" ? "h-full" : "h-72 sm:h-96"
      }`}
    >
      <SiteImage
        src="/images/home/water-splash-banner.jpg"
        alt=""
        fill
        // HeroDroplets copies this photo onto a canvas, which needs cross-origin access
        crossOrigin="anonymous"
        preload={variant === "hero"}
        sizes="100vw"
        quality={60}
        className={`water-splash water-splash-${variant} object-cover object-top`}
      />
    </div>
  );
}
