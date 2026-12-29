"use client";

import Image from "next/image";
import { TextScale } from "./data";
import { fontInter, fontPoppins } from "./fonts";

interface AccessibilityToolbarProps {
  textScale: TextScale;
  onTextScaleChange: (scale: TextScale) => void;
  pauseMotion: boolean;
  onToggleMotion: () => void;
}

const SCALE_OPTIONS: { id: TextScale; label: string; ariaLabel: string }[] = [
  { id: "standard", label: "A", ariaLabel: "Standard text size" },
  { id: "large", label: "A+", ariaLabel: "Larger text size" },
  { id: "largest", label: "A++", ariaLabel: "Largest text size" },
];

export function AccessibilityToolbar({
  textScale,
  onTextScaleChange,
  pauseMotion,
  onToggleMotion,
}: AccessibilityToolbarProps) {
  return (
    <section
      className={`${fontInter} w-full bg-[#120f3d]`}
      aria-label="Page display settings"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-4 sm:px-6 lg:px-[50px]">
        <span className="text-[14px] font-semibold text-white">
          Results text size
        </span>

        <div
          className="inline-flex h-[45.6px] overflow-hidden rounded-[12px] border border-white/30"
          role="group"
          aria-label="Results text size"
        >
          {SCALE_OPTIONS.map((opt, idx) => {
            const active = textScale === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-label={opt.ariaLabel}
                aria-pressed={active}
                onClick={() => onTextScaleChange(opt.id)}
                className={`${fontPoppins} min-h-[44px] min-w-[52px] cursor-pointer px-3 text-[15px] font-bold ${
                  idx > 0 ? "border-l border-white/30" : ""
                } ${
                  active
                    ? "bg-[#936afc] text-[#120f3d]"
                    : "bg-transparent text-white hover:bg-white/10"
                } ${pauseMotion ? "" : "transition-colors"}`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={pauseMotion}
          onClick={onToggleMotion}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[12px] border px-4 text-[14px] font-semibold ${
            pauseMotion
              ? "border-[#936afc] bg-[#936afc] text-[#120f3d]"
              : "border-white/30 bg-transparent text-white hover:bg-white/10"
          } ${pauseMotion ? "" : "transition-colors"}`}
        >
          <Image
            src="/help-search-accessibility/icon-motion-pause.svg"
            alt=""
            width={22}
            height={22}
            className="h-[22px] w-[22px] shrink-0"
          />
          <span>{pauseMotion ? "Page motion paused" : "Pause page motion"}</span>
        </button>

        <p className="text-[12.5px] leading-[20px] text-[#c9c4f0]">
          Applies to this page only and is not saved. Browser zoom and device
          settings still work.
        </p>
      </div>
    </section>
  );
}
