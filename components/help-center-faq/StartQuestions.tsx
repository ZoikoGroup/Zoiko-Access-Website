"use client";

import { flushSync } from "react-dom";
import { ArrowRight } from "lucide-react";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { useFaqFilter } from "./FaqFilterContext";
import { questionAnchor } from "./questions";
import { CONTAINER, POPPINS } from "./shared";

const SHORTCUTS = [
  { code: "HF-01", label: "What does the Help Center provide?" },
  { code: "HF-05", label: "How do I find a relevant answer?" },
  { code: "HF-10", label: "Do I need to share personal information?" },
  { code: "HF-21", label: "How can I contact support?" },
];

export default function StartQuestions() {
  const { reset } = useFaqFilter();

  const openAnswer = (code: string) => {
    // The question may be filtered out, so restore the list before scrolling.
    flushSync(reset);
    const target = document.getElementById(questionAnchor(code));
    if (target instanceof HTMLDetailsElement) {
      target.open = true;
      target.querySelector("summary")?.focus({ preventScroll: true });
    }
  };

  return (
    <section aria-labelledby="start-questions-title" className={`${CONTAINER} pt-[32px]`}>
      <h2
        id="start-questions-title"
        className="text-[14.5px] font-semibold uppercase leading-[24px] tracking-[0.11em] text-[#565E7C]"
      >
        Start with these questions
      </h2>
      <ul className="mt-[12px] grid grid-cols-1 gap-[15px] sm:grid-cols-2 xl:grid-cols-4">
        {SHORTCUTS.map(({ code, label }) => (
          <li key={code}>
            <SmoothHashLink
              href={`#${questionAnchor(code)}`}
              onClick={() => openAnswer(code)}
              className="group flex h-full min-h-[147px] flex-col rounded-[26px] border border-[#E6E8F2] bg-white px-[22px] pb-[20px] pt-[20px] shadow-[0_16px_32px_-16px_rgba(22,36,90,0.25)] transition-colors hover:border-[#B9A8F6]"
            >
              <span className="font-mono text-[12px] font-semibold leading-[19px] text-[#6440D6]">
                {code}
              </span>
              <span
                className={`${POPPINS} mt-[8px] text-[16.5px] font-semibold leading-[22px] text-[#16245A]`}
              >
                {label}
              </span>
              <span className="mt-auto inline-flex items-center gap-[4px] pt-[10px] text-[14px] font-semibold leading-[22px] text-[#4267D5] group-hover:underline">
                Read answer
                <ArrowRight className="h-[11px] w-[11px]" strokeWidth={2.2} aria-hidden="true" />
              </span>
            </SmoothHashLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
