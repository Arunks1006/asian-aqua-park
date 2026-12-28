"use client";

import { useEffect, useRef } from "react";
import { createDroplets } from "@/components/canvasui/Droplets";

/** Redraws `.hero-aqua` and `.water-backdrop` from globals.css; keep the two in step. */
function paintWater(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  photo: HTMLImageElement,
  pixelsPerUnit: number
) {
  const base = context.createLinearGradient(0, 0, 0, Math.max(736 * pixelsPerUnit, 1));
  base.addColorStop(0, "#e3f6f8");
  base.addColorStop(352 / 736, "#f3fbfc");
  base.addColorStop(1, "#ffffff");
  context.fillStyle = base;
  context.fillRect(0, 0, width, height);

  const layer = document.createElement("canvas");
  layer.width = width;
  layer.height = height;
  const water = layer.getContext("2d");
  if (!water) return;

  const { filter, opacity } = getComputedStyle(photo);
  const cover = Math.max(width / photo.naturalWidth, height / photo.naturalHeight);
  const drawnWidth = photo.naturalWidth * cover;
  water.filter = filter;
  water.drawImage(photo, (width - drawnWidth) / 2, 0, drawnWidth, photo.naturalHeight * cover);
  water.filter = "none";

  water.globalCompositeOperation = "destination-in";
  const across = water.createLinearGradient(0, 0, width, 0);
  across.addColorStop(0, "rgb(0 0 0 / 0.18)");
  across.addColorStop(0.4, "rgb(0 0 0 / 0.26)");
  across.addColorStop(0.68, "#000");
  const down = water.createLinearGradient(0, 0, 0, height);
  down.addColorStop(0.45, "#000");
  down.addColorStop(1, "transparent");
  for (const mask of [across, down]) {
    water.fillStyle = mask;
    water.fillRect(0, 0, width, height);
  }

  context.globalCompositeOperation = "multiply";
  context.globalAlpha = Number(opacity);
  context.drawImage(layer, 0, 0);
}

/**
 * Rain drops running down the hero's water background. Place it after the backdrop and
 * before the content, inside a `relative` parent: the drops then stay behind the text
 * and photo, and moving the pointer anywhere over the parent wipes them away.
 */
export function HeroDroplets() {
  const outputRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const output = outputRef.current;
    const hero = output?.parentElement;
    const photo = hero?.querySelector<HTMLImageElement>("img.water-splash");
    if (!output || !hero || !photo) return;

    const droplets = createDroplets(
      {
        source: document.createElement("canvas"),
        content: hero,
        output,
        paintBackdrop: (context, width, height) => {
          if (photo.naturalWidth) {
            paintWater(context, width, height, photo, width / Math.max(output.clientWidth, 1));
          }
        },
      },
      {
        intensity: 0.5,
        scale: 0.4,
        refraction: 0.6,
        staticDrops: 0.2,
        interactionRadius: 0.3,
        interactionStrength: 0.6,
        interactionDistortion: 3,
        tint: [0.42, 0.62, 0.66],
        tintStrength: 0.75,
      }
    );
    if (!droplets) return;

    const repaint = () => droplets.resize();
    photo.addEventListener("load", repaint);
    return () => {
      photo.removeEventListener("load", repaint);
      droplets.destroy();
    };
  }, []);

  return (
    <canvas
      ref={outputRef}
      aria-hidden="true"
      className="hero-droplets pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
