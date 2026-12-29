"use client";

import Image from "next/image";
import { useState } from "react";
import { ACCESS_NEEDS_ITEMS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

interface AccessNeedsExplorerProps {
  pauseMotion: boolean;
}

export function AccessNeedsExplorer({ pauseMotion }: AccessNeedsExplorerProps) {
  const [selectedId, setSelectedId] = useState(ACCESS_NEEDS_ITEMS[0].id);

  const selectedNeed =
    ACCESS_NEEDS_ITEMS.find((item) => item.id === selectedId) ??
    ACCESS_NEEDS_ITEMS[0];

  return (
    <section
      className={`${fontInter} w-full bg-[#120f3d] pb-[53px] pt-[50px]`}
      aria-labelledby="explore-need-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[40px]">
          <h2
            id="explore-need-heading"
            className={`${fontPoppins} text-[34px] font-extrabold leading-[1.04] tracking-[-1.92px] text-white sm:text-[42px] lg:text-[48px] lg:leading-[49.92px]`}
          >
            Press a key to explore a need
          </h2>
          <p className="text-[16.5px] leading-[26.4px] text-[#c9c4f0]">
            For each access need: what this search is expected to support, and
            what it must never assume. These are design requirements; actual
            support is confirmed only by testing.
          </p>
        </div>

        <div
          className="mt-[34px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label="Accessibility needs"
        >
          {ACCESS_NEEDS_ITEMS.map((item) => {
            const isSelected = item.id === selectedNeed.id;

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={`flex min-h-[130px] cursor-pointer flex-col items-start justify-start gap-[14px] rounded-[20px] p-[18px] text-left ${
                  isSelected
                    ? "translate-y-[4px] bg-[#936afc] text-[#120f3d] shadow-[0px_2px_0px_#b39a2a]"
                    : "bg-[#2a2560] text-white shadow-[0px_8px_0px_#07051f] hover:bg-[#342e73]"
                } ${pauseMotion ? "" : "transition-all"}`}
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={26}
                  height={26}
                  className="h-[26px] w-[26px] shrink-0"
                />
                <span className={`${fontPoppins} text-[17px] font-bold`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-[26px]" role="tabpanel" aria-live="polite">
          <h3 className={`${fontPoppins} text-[24px] font-bold text-white`}>
            {selectedNeed.label}
          </h3>

          <div className="mt-[14px] grid grid-cols-1 gap-[14px] md:grid-cols-2">
            <div className="rounded-[20px] bg-white p-[22px]">
              <p className="pb-[6px] text-[12px] font-bold uppercase tracking-[1.2px] text-[#7657e8]">
                Expected interaction
              </p>
              <p className="text-[15.5px] leading-[24.8px] text-[#2e3550]">
                {selectedNeed.expectedInteraction}
              </p>
            </div>

            <div className="rounded-[20px] bg-[#2a2560] p-[22px]">
              <p className="pb-[6px] text-[12px] font-bold uppercase tracking-[1.2px] text-[#ff9c85]">
                Never assumed or promised
              </p>
              <p className="text-[15.5px] leading-[24.8px] text-[#ffd4c9]">
                {selectedNeed.neverAssumed}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-[18px] border-t border-white/14 pt-4">
          <p className="text-[14.5px] leading-[23.2px] text-[#c9c4f0]">
            <strong className="font-bold text-[#936afc]">
              No profiling, no overlays.
            </strong>{" "}
            Search does not ask for disability, health or assistive-technology
            details, does not infer them from your device, and does not rely on
            an accessibility overlay in place of accessible native controls.
          </p>
        </div>
      </div>
    </section>
  );
}
