"use client";

import { useState } from "react";
import { FAQ_CATEGORIES } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function CategorizedFaqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  function toggleQuestion(id: string) {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <section
      id="frequently-asked-questions"
      className={`${fontInter} w-full scroll-mt-20 bg-white py-16 lg:py-[100px]`}
      aria-labelledby="plp-faq-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <p
          className={`${fontMono} text-[12px] font-semibold uppercase tracking-[0.96px] text-[#4267d5]`}
        >
          Direct answers
        </p>

        <h2
          id="plp-faq-heading"
          className={`${fontPoppins} mt-3 text-[34px] font-bold leading-[1.08] tracking-[-1.1px] text-[#16245a] sm:text-[40px] lg:text-[44px] lg:leading-[47.52px] lg:tracking-[-1.54px]`}
        >
          Frequently asked questions
        </h2>

        <div className="mt-[34px] grid grid-cols-1 gap-x-[18px] gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {FAQ_CATEGORIES.map((column) => (
            <div key={column.category} className="flex flex-col">
              <h3 className="border-b-[1.6px] border-[#16245a] pb-[10px] text-[13px] font-semibold uppercase tracking-[1.04px] text-[#4267d5]">
                {column.category}
              </h3>

              <div className="mt-2">
                {column.items.map((item) => {
                  const isOpen = Boolean(openIds[item.id]);
                  return (
                    <div
                      key={item.id}
                      className="border-b-[0.8px] border-[#e5e8f1]"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`plp-faq-panel-${item.id}`}
                        id={`plp-faq-trigger-${item.id}`}
                        onClick={() => toggleQuestion(item.id)}
                        className="flex min-h-[44px] w-full cursor-pointer items-start justify-between gap-3 py-4 text-left transition-colors hover:text-[#4267d5] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4267d5]"
                      >
                        <span
                          className={`${fontPoppins} text-[15px] font-semibold leading-snug text-[#16245a]`}
                        >
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="shrink-0 text-[20px] font-medium leading-[1.1] text-[#4267d5]"
                        >
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen ? (
                        <div
                          id={`plp-faq-panel-${item.id}`}
                          role="region"
                          aria-labelledby={`plp-faq-trigger-${item.id}`}
                          className="pb-4"
                        >
                          <p className="text-[14.5px] leading-[23.2px] text-[#4a5470]">
                            {item.answer}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
