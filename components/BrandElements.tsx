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
      ? "bg-white text-[#0b2d48] hover:bg-[#e6f5fc] shadow-sm"
      : variant === "outline"
      ? "border border-[#b5d9ec] bg-white/90 text-[#0b2d48] hover:border-[#0284c7] hover:bg-[#f0f9fd]"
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
  dark = false,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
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
          className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${
            dark ? "text-[#67e8f9]" : "text-[#0284c7]"
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              dark ? "bg-[#67e8f9]" : "bg-[#06b6d4]"
            }`}
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2.5 font-sans text-3xl sm:text-4xl font-bold tracking-tight leading-[1.14] ${
          dark ? "text-white" : "text-[#0b2d48]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3.5 text-base leading-relaxed ${
            dark ? "text-sky-100/80" : "text-[#42647d]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
