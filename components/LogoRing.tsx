"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { SkeletonImage } from "@/components/SkeletonImage";
import { SectionHeader } from "./BrandElements";

export interface RingLogo {
  name: string;
  /** Shown after the name under the ring. */
  capacity?: string;
  image: string;
  width: number;
  height: number;
}

/** Angle between neighbouring cards, and the ring's radius in card widths. */
const STEP = (22 * Math.PI) / 180;
const RADIUS = 3.1;

const wrap = (index: number, count: number) => ((index % count) + count) % count;

/** Signed distance from the front, going the short way round. */
function offsetFromFront(index: number, position: number, count: number) {
  const distance = wrap(index - position, count);
  return distance > count / 2 ? distance - count : distance;
}

/** Pure, so the server and the browser place the cards identically. */
function cardStyle(index: number, position: number, count: number): CSSProperties {
  const offset = offsetFromFront(index, position, count);
  const distance = Math.abs(offset);
  const angle = Math.max(-Math.PI, Math.min(Math.PI, offset * STEP));
  const x = (Math.sin(angle) * RADIUS).toFixed(4);
  const z = ((Math.cos(angle) - 1) * RADIUS).toFixed(4);
  const opacity = Math.max(0, Math.min(1, 3.6 - distance));
  return {
    transform: `translate3d(calc(var(--card) * ${x}), 0, calc(var(--card) * ${z})) rotateY(${angle.toFixed(4)}rad)`,
    opacity: opacity.toFixed(3),
    zIndex: 100 - Math.round(distance * 10),
    pointerEvents: opacity < 0.3 ? "none" : "auto",
  };
}

/**
 * Logos on a slowly turning 3D ring. It never stops on its own; hovering, dragging or
 * keyboard focus holds it still. Clicking a side logo or using the arrow keys turns to it.
 */
export function LogoRing({
  title,
  description,
  logos,
  secondsPerLogo,
  children,
}: {
  title: string;
  description: string;
  logos: RingLogo[];
  secondsPerLogo: number;
  /** Placed under the ring, e.g. a link to the full list. */
  children?: ReactNode;
}) {
  const count = logos.length;
  const ringRef = useRef<HTMLUListElement>(null);
  const position = useRef(0);
  const target = useRef<number | null>(null);
  const hovered = useRef(false);
  const focused = useRef(false);
  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null);
  const [front, setFront] = useState(0);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let drawn = 0;
    let speed = 0;

    const tick = (now: number) => {
      const elapsed = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (drag.current?.moved) {
        speed = 0;
      } else if (target.current !== null) {
        const gap = target.current - position.current;
        const done = motion.matches || Math.abs(gap) < 0.002;
        position.current = done ? target.current : position.current + gap * (1 - Math.exp(-elapsed * 6));
        if (done) target.current = null;
        speed = 0;
      } else {
        const held = hovered.current || focused.current || drag.current || motion.matches;
        // Settles to a stop, or back up to speed, in a fraction of a second
        speed += ((held ? 0 : 1 / secondsPerLogo) - speed) * (1 - Math.exp(-elapsed * 10));
        if (held && speed < 0.004) speed = 0;
        position.current += speed * elapsed;
      }

      if (position.current !== drawn) {
        drawn = position.current;
        Array.from(ring.children).forEach((card, index) => {
          const { transform, opacity, zIndex, pointerEvents } = cardStyle(index, drawn, count);
          Object.assign((card as HTMLElement).style, {
            transform,
            opacity,
            zIndex: String(zIndex),
            pointerEvents,
          });
        });
        setFront(wrap(Math.round(drawn), count));
      }
      frame = requestAnimationFrame(tick);
    };

    // Only animate while the ring is on screen
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ring);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [count, secondsPerLogo]);

  return (
    <section
      aria-label={title}
      className="overflow-hidden border-b border-[#e3eeef] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader align="center" title={title} description={description} />
      </div>

      <ul
        ref={ringRef}
        tabIndex={0}
        aria-label={`${title} logos. Use the left and right arrow keys to turn.`}
        className="logo-ring relative mx-auto mt-8 max-w-7xl cursor-grab select-none active:cursor-grabbing"
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          const from = Math.round(target.current ?? position.current);
          target.current = from + (event.key === "ArrowRight" ? 1 : -1);
        }}
        onFocus={(event) => {
          focused.current = event.currentTarget.matches(":focus-visible");
        }}
        onBlur={() => {
          focused.current = false;
        }}
        onPointerEnter={() => {
          hovered.current = true;
        }}
        onPointerLeave={() => {
          hovered.current = false;
        }}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          target.current = null;
          drag.current = { x: event.clientX, from: position.current, moved: false };
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          const card = event.currentTarget.firstElementChild as HTMLElement | null;
          if (!start || !card) return;
          const distance = event.clientX - start.x;
          if (!start.moved) {
            if (Math.abs(distance) < 6) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            start.moved = true;
          }
          position.current = start.from - distance / (card.offsetWidth * 1.15);
        }}
        onPointerUp={(event) => {
          const card = (event.target as HTMLElement).closest("li");
          if (drag.current && !drag.current.moved && card) {
            const index = Array.from(event.currentTarget.children).indexOf(card);
            target.current = position.current + offsetFromFront(index, position.current, count);
          }
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
          hovered.current = false;
        }}
      >
        {logos.map((logo, index) => (
          <li
            key={logo.name}
            style={cardStyle(index, 0, count)}
            className={`logo-ring-card absolute left-1/2 top-1/2 flex items-center justify-center rounded-2xl border bg-white p-4 transition-[border-color,box-shadow] duration-500 sm:p-5 ${
              index === front
                ? "border-[#8cc9cd] shadow-[0_22px_40px_-22px_rgba(0,124,140,0.45)]"
                : "border-[#d9e8ea]"
            }`}
          >
            <SkeletonImage
              src={logo.image}
              alt={logo.capacity ? `${logo.name}, ${logo.capacity}` : logo.name}
              width={logo.width}
              height={logo.height}
              sizes={`${Math.round(Math.min(224, (150 * logo.width) / logo.height))}px`}
              draggable={false}
              className="h-full w-full object-contain"
            />
          </li>
        ))}
      </ul>

      <p className="mt-4 px-4 text-center text-sm font-semibold text-[#16343b]" aria-hidden="true">
        {logos[front].name}
        {logos[front].capacity && (
          <span className="text-[#007c8c]"> - {logos[front].capacity}</span>
        )}
      </p>

      {children && <div className="mt-7 flex justify-center px-4">{children}</div>}
    </section>
  );
}
