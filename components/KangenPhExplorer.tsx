"use client";

import { useState } from "react";
import { KANGEN_PH_LEVELS } from "@/lib/data";

export function KangenPhExplorer({ compact = false }: { compact?: boolean }) {
  const [selectedIndex, setSelectedIndex] = useState(1); // 9.5 pH default
  const current = KANGEN_PH_LEVELS[selectedIndex];

  return (
    <div className="card-aqua p-6 sm:p-8 bg-white">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <p className="text-sm font-semibold text-[#007c8c]">
            Interactive pH Selector
          </p>
          <h3 className="mt-1 font-sans text-xl sm:text-2xl font-bold tracking-tight text-[#16343b]">
            5 Water Types Across 7 pH Levels
          </h3>
        </div>
        <span className="text-xs font-medium text-[#526b72]">
          Select a setting to inspect its daily use
        </span>
      </div>

      {/* Glacial Aqua Segmented Selector */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2 rounded-2xl bg-[#e6f5f5] p-1.5 border border-[#d9e8ea]">
        {KANGEN_PH_LEVELS.map((level, idx) => {
          const active = idx === selectedIndex;
          return (
            <button
              key={level.ph}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`relative flex flex-col items-center justify-center rounded-xl py-2.5 px-1 transition-all duration-200 ${
                active
                  ? "bg-white text-[#16343b] shadow-sm ring-1 ring-[#8cc9cd]"
                  : "text-[#4a636a] hover:text-[#16343b] hover:bg-white/70"
              }`}
              aria-pressed={active}
            >
              <span
                className="mb-1.5 h-1.5 w-6 rounded-full"
                style={{ backgroundColor: level.color }}
              />
              <span className="text-xs sm:text-sm font-bold leading-none">
                {level.ph.replace(" pH", "")}
              </span>
              <span className="mt-0.5 text-[10px] font-medium text-[#4a707a]">
                pH
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Detail View */}
      <div className="mt-5 rounded-2xl border border-[#d9e8ea] bg-[#f7fbfb] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: current.color }}
            />
            <span className="text-xs font-semibold text-[#4a636a]">
              {current.category}
            </span>
          </div>
          <h4 className="font-sans text-lg sm:text-xl font-bold text-[#16343b]">
            {current.ph} · {current.name}
          </h4>
          <p className="text-sm leading-relaxed text-[#4a636a] max-w-2xl">
            {current.uses}
          </p>
        </div>
        <div
          className="shrink-0 self-start sm:self-center rounded-xl px-4 py-2 text-xs font-bold border"
          style={{
            backgroundColor: current.bg,
            color: current.color,
            borderColor: `${current.color}33`,
          }}
        >
          {current.ph}
        </div>
      </div>

      {!compact && (
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
          {[
            "Kangen Water",
            "Clean Water",
            "Beauty Water",
            "Strong Acidic",
            "Strong Kangen",
          ].map((type) => (
            <div
              key={type}
              className="rounded-xl border border-[#d9e8ea] bg-[#f7fbfb] px-3 py-2 text-xs font-semibold text-[#16343b]"
            >
              {type}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
