import { SkeletonImage } from "@/components/SkeletonImage";
import { SectionHeader } from "./BrandElements";
import { Marquee } from "@/components/ui/marquee";
import { DISTRIBUTOR_BRANDS } from "@/lib/data";

export function DistributorMarquee() {
  return (
    <section
      aria-label="Authorized distributor brands"
      className="border-b border-[#e3eeef] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Our Brands"
          title="Authorized Distributor"
          description="Genuine purifiers, pumps, membranes and RO parts from the brands we represent."
        />
      </div>

      {/* With reduced motion the row stands still, so it can be scrolled by hand instead */}
      <Marquee
        pauseOnHover
        repeat={3}
        className="mt-8 [--duration:20s] [--gap:1.25rem] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-x-auto"
      >
        {DISTRIBUTOR_BRANDS.map((brand) => (
          <SkeletonImage
            key={brand.name}
            src={brand.image}
            alt={brand.name}
            width={brand.width}
            height={brand.height}
            sizes="264px"
            loading="eager"
            fetchPriority="low"
            className="h-auto w-48 shrink-0 rounded-2xl border border-[#d9e8ea] transition-colors hover:border-[#8cc9cd] sm:w-66"
          />
        ))}
      </Marquee>
    </section>
  );
}
