import Image from "next/image";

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
      <Image
        src="/images/water-splash-banner.jpg"
        alt=""
        fill
        preload={variant === "hero"}
        sizes="100vw"
        className={`water-splash water-splash-${variant} object-cover object-top`}
      />
    </div>
  );
}
