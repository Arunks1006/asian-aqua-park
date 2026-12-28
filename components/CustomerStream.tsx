"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { CUSTOMERS, type Customer } from "@/lib/customers";

/** Geometry of the winding stream, in px. `step` is the drop from one customer to the next. */
const WIDE = { step: 38, amplitude: 66, wave: 640, before: 104, after: 104 };
const NARROW = { step: 68, amplitude: 11, wave: 380, before: 84, after: 88 };
type Shape = typeof WIDE;

const largestPlant = (customer: Customer) =>
  Math.max(...customer.capacity.map((plant) => Number(plant.match(/\d+/)?.[0] ?? 0)));

const SIZES = [...new Set(CUSTOMERS.map(largestPlant))].sort((a, b) => a - b);

/** How far the stream sits from its centre line at a given height. */
const swing = (y: number, { amplitude, wave }: Shape) => amplitude * Math.sin((2 * Math.PI * y) / wave);

/** Places every plant size and customer along the stream. */
function layOut(shape: Shape) {
  let y = 0;
  const groups = SIZES.map((size) => {
    const node = y + shape.before;
    const members = CUSTOMERS.filter((customer) => largestPlant(customer) === size);
    const spots = members.map((_, index) => node + shape.after + index * shape.step);
    y = spots[spots.length - 1];
    return { size, node, members, spots };
  });
  return { groups, height: y + shape.before / 2 };
}

const wide = layOut(WIDE);
const narrow = layOut(NARROW);

/** Smooth path that follows `swing` between two heights. */
function streamPath(from: number, to: number, shape: Shape) {
  const slope = (y: number) =>
    ((shape.amplitude * 2 * Math.PI) / shape.wave) * Math.cos((2 * Math.PI * y) / shape.wave);
  const n = (value: number) => value.toFixed(1);
  const parts = Math.max(1, Math.ceil((to - from) / 70));
  const rise = (to - from) / parts;
  let path = `M${n(swing(from, shape))} ${n(from)}`;
  for (let i = 0; i < parts; i++) {
    const a = from + i * rise;
    const b = a + rise;
    path += `C${n(swing(a, shape) + (slope(a) * rise) / 3)} ${n(a + rise / 3)} ${n(
      swing(b, shape) - (slope(b) * rise) / 3
    )} ${n(b - rise / 3)} ${n(swing(b, shape))} ${n(b)}`;
  }
  return path;
}

/** One stretch per plant size, each wider than the last. */
function stretches({ groups, height }: typeof wide, shape: Shape) {
  return groups.map(({ size, node }, index) => ({
    size,
    width: 4 + index * (shape === WIDE ? 1.9 : 1.1),
    path: streamPath(index === 0 ? 0 : node, groups[index + 1]?.node ?? height, shape),
  }));
}

const VIEWS = [
  { id: "wide", layout: wide, shape: WIDE, className: "left-1/2 hidden md:block" },
  { id: "narrow", layout: narrow, shape: NARROW, className: "left-10 md:hidden" },
].map((view) => ({ ...view, stretches: stretches(view.layout, view.shape) }));

const px = (value: number) => `${value.toFixed(1)}px`;

function spot(yWide: number, yNarrow: number) {
  return {
    "--y": px(yWide),
    "--x": px(swing(yWide, WIDE)),
    "--y-narrow": px(yNarrow),
    "--x-narrow": px(swing(yNarrow, NARROW)),
  } as CSSProperties;
}

export function CustomerStream() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const water = Array.from(root.querySelectorAll<HTMLElement>("[data-water]"));
    const tips = Array.from(root.querySelectorAll<HTMLElement>("[data-tip]"));
    const stops = Array.from(root.querySelectorAll<HTMLElement>("[data-stop]"));
    const twoSided = window.matchMedia("(min-width: 768px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let level = 0;
    let reached = 0;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const { top, height } = root.getBoundingClientRect();
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const goal =
        still.matches || atEnd ? height : Math.max(0, Math.min(height, window.innerHeight * 0.72 - top));
      const gap = goal - level;
      level = still.matches || Math.abs(gap) < 0.5 ? goal : level + gap * 0.16;

      for (const layer of water) layer.style.clipPath = `inset(0 -200px ${level === height ? -20 : height - level}px -200px)`;
      const shape = twoSided.matches ? WIDE : NARROW;
      for (const tip of tips) {
        tip.style.transform = `translate(${swing(level, shape)}px, ${level}px)`;
        tip.style.opacity = level > 4 && level < height - 4 ? "1" : "0";
      }
      // Stops are in height order, so only the next ones need checking
      const key = twoSided.matches ? "wide" : "narrow";
      while (reached < stops.length && Number(stops[reached].dataset[key]) <= level) {
        stops[reached].dataset.reached = "";
        reached++;
      }
      if (level !== goal) frame = requestAnimationFrame(draw);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    still.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      still.removeEventListener("change", queue);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative h-(--height-narrow) md:h-(--height)"
      style={{ "--height": px(wide.height), "--height-narrow": px(narrow.height) } as CSSProperties}
    >
      {VIEWS.map((view) => (
        <div key={view.id} aria-hidden="true" className={`absolute top-0 h-full w-0 ${view.className}`}>
          {["bed", "water"].map((layer) => (
            <svg
              key={layer}
              data-water={layer === "water" ? "" : undefined}
              width="1"
              height={view.layout.height}
              className={`absolute left-0 top-0 overflow-visible ${layer === "water" ? "stream-water" : ""}`}
              fill="none"
              strokeLinecap="round"
            >
              {view.stretches.map((stretch) => (
                <path
                  key={stretch.size}
                  d={stretch.path}
                  stroke={layer === "bed" ? "#dcebed" : "#35bcc6"}
                  strokeWidth={stretch.width}
                />
              ))}
              {/* Light catching the surface */}
              {layer === "water" &&
                view.stretches.map((stretch) => (
                  <path
                    key={stretch.size}
                    d={stretch.path}
                    stroke="#c9f4f5"
                    strokeWidth={stretch.width * 0.28}
                    transform={`translate(${-stretch.width * 0.18} 0)`}
                  />
                ))}
            </svg>
          ))}
          <span data-tip="" className="absolute left-0 top-0 opacity-0">
            <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full border-4 border-white bg-[#007c8c] shadow-[0_4px_14px_rgba(0,124,140,0.45)]" />
          </span>
        </div>
      ))}

      {wide.groups.map((group, groupIndex) => {
        const small = narrow.groups[groupIndex];
        return (
          <section key={group.size} aria-labelledby={`plants-${group.size}`}>
            <div
              data-stop=""
              data-wide={group.node}
              data-narrow={small.node}
              className="stream-node"
              style={spot(group.node, small.node)}
            >
              <h2 id={`plants-${group.size}`} className="stream-disc font-sans">
                <span className={`font-bold leading-none tracking-tight ${group.size < 10000 ? "text-xl md:text-3xl" : "text-lg md:text-2xl"}`}>{group.size}</span>
                <span className="mt-1 text-xs font-semibold leading-none md:text-sm">LPH</span>
              </h2>
              <p className="stream-count text-sm font-semibold text-[#4a636a] md:text-base">
                {group.members.length} {group.members.length === 1 ? "customer" : "customers"}
              </p>
            </div>

            <ol>
              {group.members.map((customer, index) => (
                <li
                  key={index}
                  data-stop=""
                  data-wide={group.spots[index]}
                  data-narrow={small.spots[index]}
                  data-side={index % 2 === 0 ? "left" : "right"}
                  className="stream-stop"
                  style={spot(group.spots[index], small.spots[index])}
                >
                  <span aria-hidden="true" className="stream-drop" />
                  <div className="stream-text">
                    <p className="font-sans text-base font-bold leading-tight tracking-tight text-[#16343b] md:text-xl">
                      {customer.name}
                    </p>
                    <p className="mt-1 text-xs leading-tight text-[#526b72] md:text-sm">
                      {customer.location && <span className="mr-2">{customer.location}</span>}
                      <span className="font-semibold text-[#007c8c]">{customer.capacity.join(", ")}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
