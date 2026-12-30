"use client";

import { useState } from "react";
import { SUPPORT_FAQ_ITEMS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function CommonQuestionsSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  function toggleItem(id: string) {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <section
      id="common-questions"
      className={`${fontInter} w-full scroll-mt-20 bg-[#f7f8fc] py-12 lg:py-[50px]`}
      aria-labelledby="common-questions-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[516fr_774fr] lg:gap-[50px]">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#7657e8]"
                aria-hidden="true"
              />
              <p className="text-[11.5px] font-semibold uppercase tracking-[1.61px] text-[#7657e8]">
                Questions, answered
              </p>
            </div>

            <h2
              id="common-questions-heading"
              className={`${fontPoppins} mt-[14px] text-[30px] font-semibold leading-[1.15] tracking-[-0.9px] text-[#16245a] sm:text-[36px] lg:text-[40px] lg:leading-[44.8px] lg:tracking-[-1.2px]`}
            >
              Common questions
            </h2>

            <p className="mt-[14px] max-w-[640px] text-[16px] leading-[1.6] text-[#4a5470] lg:text-[16.5px] lg:leading-[26.4px]">
              Direct answers about support, reporting barriers and what this
              page can and cannot do.
            </p>
          </div>

          <div className="border-t-[0.8px] border-[#e6e8f2]">
            {SUPPORT_FAQ_ITEMS.map((item) => {
              const isOpen = Boolean(openIds[item.id]);
              return (
                <div
                  key={item.id}
                  className="border-b-[0.8px] border-[#e6e8f2]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    id={`faq-trigger-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-4 px-1 py-5 text-left transition-colors hover:bg-[#f0ecfe]/40 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7657e8]"
                  >
                    <span
                      className={`${fontPoppins} text-[16px] font-semibold leading-snug text-[#16245a]`}
                    >
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[15px] bg-[#f3effe] text-[20px] font-medium leading-none text-[#7657e8]"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen ? (
                    <div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${item.id}`}
                      className="max-w-[640px] px-1 pb-5"
                    >
                      <p className="text-[15px] leading-6 text-[#4a5470]">
                        {item.answer}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
