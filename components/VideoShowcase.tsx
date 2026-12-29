import { cloudinaryLoader, videoUrl } from "@/lib/cloudinary";
import { SectionHeader } from "./BrandElements";
import { LazyVideo } from "./LazyVideo";

const VIDEOS = [
  {
    title: "Home RO Purifier Range",
    description: "Aqua Mars, Aqua Jade, Aqua Flip and more, with their colour options.",
    file: "home-purifiers.mp4",
    poster: "/images/video-thumbnails/home-purifiers-video-thumbnail.jpg",
  },
  {
    title: "Kelvin Water Softener",
    description: "How hard water scale damages pipes, taps and boilers, and how to stop it.",
    file: "kelvin-water-softener.mp4",
    poster: "/images/video-thumbnails/kelvin-softener-video-thumbnail.jpg",
  },
  {
    title: "Industrial Water & Wastewater",
    description: "STP plants, UF & ZLD systems and large softener plants.",
    file: "industrial-solutions.mp4",
    poster: "/images/video-thumbnails/industrial-solutions-video-thumbnail.jpg",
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
              <LazyVideo
                src={videoUrl(video.file)}
                poster={cloudinaryLoader({ src: video.poster, width: 960 })}
                title={video.title}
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
