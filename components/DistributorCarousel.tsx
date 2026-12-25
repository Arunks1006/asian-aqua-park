"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SectionHeader } from "./BrandElements";
import { DISTRIBUTOR_BRANDS } from "@/lib/data";

const AUTOPLAY_MS = 3000;

const CONTROL_CLASS =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#b5d9ec] bg-white text-[#0b2d48] transition-colors hover:border-[#0284c7] hover:text-[#0284c7]";

/** Moves one card at a time, wrapping around at either end. */
function scrollByCard(track: HTMLUListElement | null, direction: 1 | -1) {
  if (!track || track.children.length < 2) return;
  const [first, second] = Array.from(track.children) as HTMLElement[];
  const step = second.offsetLeft - first.offsetLeft;
  const max = track.scrollWidth - track.clientWidth;
  const atEnd = track.scrollLeft >= max - 4;
  const atStart = track.scrollLeft <= 4;

  let left = track.scrollLeft + direction * step;
  if (direction === 1 && atEnd) left = 0;
  if (direction === -1 && atStart) left = max;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  track.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
}

export function DistributorCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(true);
  const [interacting, setInteracting] = useState(false);

  useEffect(() => {
    if (!playing || interacting) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => scrollByCard(trackRef.current, 1), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [playing, interacting]);

  return (
    <section
      aria-label="Authorized distributor brands"
      className="py-16 sm:py-20 bg-white border-b border-[#dceff8]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Our Brands"
            title="Authorized Distributor"
            description="Genuine purifiers, pumps, membranes and RO parts from the brands we represent."
          />
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Previous brand"
              onClick={() => scrollByCard(trackRef.current, -1)}
              className={CONTROL_CLASS}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label={playing ? "Pause carousel" : "Play carousel"}
              onClick={() => setPlaying((value) => !value)}
              className={`${CONTROL_CLASS} motion-reduce:hidden`}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              aria-label="Next brand"
              onClick={() => scrollByCard(trackRef.current, 1)}
              className={CONTROL_CLASS}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <ul
          ref={trackRef}
          tabIndex={0}
          aria-label="Brand logos"
          onPointerEnter={() => setInteracting(true)}
          onPointerLeave={() => setInteracting(false)}
          onPointerCancel={() => setInteracting(false)}
          onFocus={() => setInteracting(true)}
          onBlur={() => setInteracting(false)}
          className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5"
        >
          {DISTRIBUTOR_BRANDS.map((brand) => (
            <li
              key={brand.name}
              className="w-[70%] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#cde5f2] sm:w-[calc((100%-2.5rem)/3)] lg:w-[calc((100%-3.75rem)/4)]"
            >
              <Image
                src={brand.image}
                alt={brand.name}
                width={600}
                height={400}
                sizes="(max-width: 640px) 70vw, (max-width: 1024px) 33vw, 300px"
                className="h-auto w-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
