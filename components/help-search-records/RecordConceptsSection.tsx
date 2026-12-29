"use client";

import Image from "next/image";
import { useState } from "react";
import { RECORD_CONCEPTS } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function RecordConceptsSection() {
  const [openNumbers, setOpenNumbers] = useState<Record<string, boolean>>({
    "01": true,
  });

  function toggleRow(number: string) {
    setOpenNumbers((prev) => ({
      ...prev,
      [number]: !prev[number],
    }));
  }

  return (
    <section
      className={`${fontInter} w-full bg-[#f1eee6] py-[70px] lg:py-[90px]`}
      aria-labelledby="record-concepts-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[481.5fr_802.5fr] lg:gap-[56px]">
          <div>
            <h2
              id="record-concepts-heading"
              className={`${fontPoppins} text-[34px] font-bold leading-[1.08] tracking-[-1.84px] text-[#16245a] sm:text-[42px] lg:text-[46px] lg:leading-[48.3px]`}
            >
              Eight record ideas, explained carefully
            </h2>
            <p className="mt-[14px] text-[16px] leading-[25.6px] text-[#4a5470]">
              Each concept shows what public help can explain, and what it must
              never infer or show. Open any row.
            </p>

            <div
              className="relative mt-6 h-[240px] w-full overflow-hidden rounded-[24px] sm:h-[260px]"
              style={{
                backgroundImage:
                  "linear-gradient(163deg, rgb(66, 103, 213) 7.7%, rgb(22, 36, 90) 92.3%)",
              }}
            >
              <Image
                src="/help-search-records/concepts-desk-documents.webp"
                alt="Paper documents on a desk"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 482px"
              />
            </div>
          </div>

          <div>
            <div className="border-t-[1.6px] border-[#16245a]">
              {RECORD_CONCEPTS.map((row) => {
                const isOpen = Boolean(openNumbers[row.number]);

                return (
                  <div
                    key={row.number}
                    className="border-b border-[#d9d3c5]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleRow(row.number)}
                      aria-expanded={isOpen}
                      className="grid w-full min-h-[72px] cursor-pointer grid-cols-[44px_minmax(0,1fr)_38px] items-center gap-[10px] py-[22px] text-left sm:grid-cols-[64px_minmax(0,1fr)_40px]"
                    >
                      <span
                        className={`${fontMono} text-[20px] font-bold text-[#b7a6ff] sm:text-[22px]`}
                      >
                        {row.number}
                      </span>
                      <span
                        className={`${fontPoppins} text-[19px] font-semibold text-[#16245a] sm:text-[22px]`}
                      >
                        {row.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex size-[37.6px] items-center justify-center rounded-full border border-[#16245a] text-[20px] font-medium transition-colors ${
                          isOpen
                            ? "bg-[#16245a] text-white"
                            : "bg-transparent text-[#16245a]"
                        }`}
                      >
                        {isOpen ? "–" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="grid grid-cols-1 gap-3 pb-[22px] sm:grid-cols-2 sm:pl-[74px]">
                        <div className="rounded-[14px] bg-white px-4 py-[14px]">
                          <p className="pb-1 text-[11px] font-bold uppercase tracking-[1.1px] text-[#1f8a66]">
                            Can explain
                          </p>
                          <p className="text-[14.5px] leading-[23.2px] text-[#14563f]">
                            {row.canExplain}
                          </p>
                        </div>

                        <div className="rounded-[14px] bg-[#fff1ee] px-4 py-[14px]">
                          <p className="pb-1 text-[11px] font-bold uppercase tracking-[1.1px] text-[#c2410c]">
                            Never inferred or shown
                          </p>
                          <p className="text-[14.5px] leading-[23.2px] text-[#7e2a1d]">
                            {row.neverShown}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-[22px] rounded-[16px] bg-[#16245a] px-[20px] py-[18px] text-[14.5px] leading-[23.2px] text-white">
              <strong className="font-bold">Hard boundary.</strong>
              <span className="text-[#dde3f7]">
                {" "}
                Public search has no read or write path to health record,
                diagnostic, upload, identity, record-request, consent or patient
                systems. Selecting a result is not a request, disclosure,
                correction, download or clinical interpretation.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
