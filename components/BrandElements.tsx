import { Phone } from "lucide-react";
import { COMPANY } from "@/lib/data";

/** Sleek brochure-inspired aqua pill CTA */
export function PhonePill({
  className = "",
  label,
  variant = "aqua",
}: {
  className?: string;
  label?: string;
  variant?: "aqua" | "outline" | "light";
}) {
  const styles =
    variant === "light"
      ? "bg-white text-[#16343b] hover:bg-[#eaf6f6] shadow-sm"
      : variant === "outline"
      ? "border border-[#bfdcdf] bg-white/90 text-[#16343b] hover:border-[#007c8c] hover:bg-[#e3f7f7]"
      : "btn-aqua text-white";

  return (
    <a
      href={COMPANY.phoneHref}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-tight transition-all ${styles} ${className}`}
    >
      <Phone className="h-3.5 w-3.5" />
      <span>{label ?? COMPANY.phone}</span>
    </a>
  );
}

/** Modern aqua-editorial section header */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  as: Heading = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Use "h1" when this is the page's main heading. */
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div
      className={`${
        align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"
      } ${className}`}
    >
      {eyebrow && (
        <p
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#007c8c]"
        >
          {eyebrow}
        </p>
      )}
      <Heading
        className="mt-2.5 font-sans text-3xl sm:text-4xl font-bold tracking-tight leading-[1.14] text-[#16343b]"
      >
        {title}
      </Heading>
      {description && (
        <p
          className="mt-3.5 text-base leading-relaxed text-[#4a636a]"
        >
          {description}
        </p>
      )}
    </div>
  );
}
