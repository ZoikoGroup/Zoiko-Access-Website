"use client";

import { useEffect } from "react";
import { Plus } from "lucide-react";
import { useFaqFilter } from "./FaqFilterContext";
import FindQuestionPanel from "./FindQuestionPanel";
import { questionAnchor, type HelpCategory } from "./questions";
import { CONTAINER, Eyebrow, POPPINS } from "./shared";

function CategoryGroup({ category }: { category: HelpCategory }) {
  const { icon: Icon, questions } = category;
  const first = questions[0].code;
  const last = questions[questions.length - 1].code;

  return (
    <section aria-labelledby={category.id}>
      <div className="flex items-center gap-[14px]">
        <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[15px] bg-[#F2EDFE] text-[#7657E8]">
          <Icon className="h-[20px] w-[20px]" strokeWidth={1.9} aria-hidden="true" />
        </span>
        <h3
          id={category.id}
          className={`${POPPINS} flex-1 text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#16245A] sm:text-[24px]`}
        >
          {category.title}
        </h3>
        <span className="hidden shrink-0 font-mono text-[12px] font-medium text-[#667085] sm:block">
          {first === last ? first : `${first}–${last.slice(3)}`}
        </span>
      </div>
      <div className="mt-[14px] space-y-[10px]">
        {questions.map((item) => (
          <details
            key={item.code}
            id={questionAnchor(item.code)}
            className="group scroll-mt-[84px] rounded-[22px] border border-[#E6E8F2] bg-white transition-colors open:border-[#B9A8F6] hover:border-[#B9A8F6] lg:scroll-mt-[133px]"
          >
            <summary className="flex min-h-[70px] cursor-pointer list-none flex-wrap items-center gap-x-[12px] rounded-[22px] px-[20px] py-[14px] outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#7657E8] sm:flex-nowrap [&::-webkit-details-marker]:hidden">
              <span className="shrink-0 rounded-[8px] bg-[#F2EDFE] px-[11px] py-[4px] font-mono text-[12px] font-semibold leading-[18px] text-[#6440D6]">
                {item.code}
              </span>
              <h4
                className={`${POPPINS} order-last mt-[8px] w-full text-[16px] font-semibold leading-[25px] text-[#16245A] sm:order-none sm:mt-0 sm:w-auto sm:flex-1 sm:text-[17px]`}
              >
                {item.question}
              </h4>
              <span className="ml-auto flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#F6F9FC] text-[#16245A] transition-transform group-open:rotate-45 motion-reduce:transition-none">
                <Plus className="h-[14px] w-[14px]" strokeWidth={2.2} aria-hidden="true" />
              </span>
            </summary>
            <p className="px-[20px] pb-[20px] text-[15.5px] leading-[26px] text-[#4A5270] sm:pl-[90px] sm:pr-[70px]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function BrowseQuestionsSection() {
  const { results, reset } = useFaqFilter();

  // Open the answer when someone arrives on a direct link such as #hf-05.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
  }, []);

  return (
    <div
      className={`${CONTAINER} grid grid-cols-1 gap-[40px] pb-[70px] pt-[60px] lg:grid-cols-[300px_minmax(0,1fr)] lg:pb-[98px] xl:grid-cols-[330px_minmax(0,1fr)] xl:gap-[48px]`}
    >
      <div>
        <FindQuestionPanel />
      </div>
      <section
        id="browse-questions"
        aria-labelledby="browse-questions-title"
        className="min-w-0 scroll-mt-[84px] lg:scroll-mt-[133px] lg:pt-[7px]"
      >
        <Eyebrow>Browse</Eyebrow>
        <h2
          id="browse-questions-title"
          className={`${POPPINS} mt-[6px] text-[32px] font-bold leading-[1.3] tracking-[-0.035em] text-[#16245A] sm:text-[40px]`}
        >
          Browse help questions
        </h2>
        {results.length > 0 ? (
          <div className="mt-[22px] space-y-[44px]">
            {results.map((category) => (
              <CategoryGroup key={category.id} category={category} />
            ))}
          </div>
        ) : (
          <div className="mt-[22px] rounded-[22px] border border-dashed border-[#D5D9E8] p-[28px]">
            <p className="text-[15.5px] leading-[25px] text-[#4A5270]">
              No questions match these filters. Try a broader word or another
              category.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-[10px] cursor-pointer text-[14.5px] font-semibold text-[#6440D6] hover:underline"
            >
              Show all questions
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
