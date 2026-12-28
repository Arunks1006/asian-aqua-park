import { SectionHeader } from "./BrandElements";

const VIDEOS = [
  {
    title: "Home RO Purifier Range",
    description: "Aqua Mars, Aqua Jade, Aqua Flip and more, with their colour options.",
    file: "WhatsApp Video 2026-12-25 at 12.43.20 PM.mp4",
    poster: "/images/videos/home-purifiers.jpg",
  },
  {
    title: "Kelvin Water Softener",
    description: "How hard water scale damages pipes, taps and boilers, and how to stop it.",
    file: "WhatsApp Video 2026-12-25 at 12.43.20 PM (1).mp4",
    poster: "/images/videos/kelvin-softener.jpg",
  },
  {
    title: "Industrial Water & Wastewater",
    description: "STP plants, UF & ZLD systems and large softener plants.",
    file: "WhatsApp Video 2026-12-25 at 12.43.23 PM.mp4",
    poster: "/images/videos/industrial-solutions.jpg",
  },
];

export function VideoShowcase() {
  return (
    <section className="border-y border-[#e3eeef] bg-[#f5fafa] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Videos"
          title="See Our Solutions in Action"
          description="Short videos on our home purifiers, water softeners and industrial treatment plants."
          className="mb-10"
        />
        <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-4 md:mx-auto md:grid md:max-w-5xl md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
          {VIDEOS.map((video) => (
            <li key={video.file} className="w-[75%] max-w-xs shrink-0 snap-start md:w-auto md:max-w-none">
              <video
                src={`/vid/${encodeURIComponent(video.file)}`}
                poster={video.poster}
                width={478}
                height={850}
                controls
                playsInline
                preload="none"
                aria-label={video.title}
                className="aspect-[478/850] h-auto w-full rounded-2xl border border-[#d9e8ea] bg-[#f5fafa] object-cover"
              />
              <h3 className="mt-4 font-sans text-base font-bold text-[#16343b]">{video.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#4a636a]">{video.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
