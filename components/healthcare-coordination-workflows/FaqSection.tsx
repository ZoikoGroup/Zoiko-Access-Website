"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "./data";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-white py-[72px] md:py-[88px]">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-[120px]">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
              <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
                Questions, answered
              </span>
            </div>
            <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
              Know before you
              <br />
              take the next step.
            </h2>
            <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678]">
              Direct answers to the most common workflow questions and
              objections.
            </p>
          </div>

          {/* Right Accordions */}
          <div className="lg:col-span-8 flex flex-col gap-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white border border-[#E3E8F1] rounded-[12px] overflow-hidden transition-colors hover:border-[#C8D3F2]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-[22px] py-[18px] flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[15px] font-semibold leading-[24px] text-[#243B73]">
                      {item.q}
                    </span>
                    <span
                      className={`text-[20px] font-medium leading-none text-[#4267D5] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-[22px] pb-[18px] pt-0 text-[14.5px] font-normal leading-[23.2px] text-[#5B6678]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
