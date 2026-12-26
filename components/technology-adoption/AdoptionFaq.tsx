"use client";

import { useState } from "react";
import { fontPoppins } from "./fonts";
import { SheetHeader, blueprintGridStyle } from "./ui";

const FAQS = [
  {
    question: "What is Zoiko Access Technology & Adoption?",
    answer:
      "An educational institutional overview of the intended permissioned coordination model and requirements for approved adoption. It is not a live connection or enrollment service.",
  },
  {
    question: "Does it replace our EHR?",
    answer:
      "No. The authoritative source retains its own records. An approved coordination layer would exchange only permitted task context within defined scope.",
  },
  {
    question: "Is an EHR connector currently live?",
    answer:
      "No connection is verified for public listing on this page. Actual connections require validated scoped evidence and approval.",
  },
  {
    question: "Which interoperability standards are supported?",
    answer:
      "No specific standard is verified for public listing in this context. A future claim needs exact version, scope and validation evidence.",
  },
  {
    question: "Who makes clinical decisions?",
    answer:
      "Appropriately authorized healthcare professionals and responsible organizations; the coordination layer does not make clinical decisions.",
  },
  {
    question: "What does acknowledgment mean?",
    answer:
      "It establishes only the defined source event. Technical delivery, operational receipt, review, acceptance and appointment confirmation are separate.",
  },
  {
    question: "Can we enroll now?",
    answer:
      "Enterprise onboarding is not open through this page. Any future operational program needs verified contracting, support and independent approval.",
  },
  {
    question: "Is the readiness self-check an assessment?",
    answer:
      "No. It is optional, local educational self-checking. It does not score or submit readiness or start onboarding.",
  },
  {
    question: "Does selecting a care location grant access?",
    answer:
      "No. Location is context only; tenant, identity and authorization are independent.",
  },
  {
    question: "Are the proposed security controls certified?",
    answer:
      "No such certification is claimed here. Actual controls require scoped review, implementation and evidence.",
  },
  {
    question: "Can I enter patient data or integration credentials?",
    answer:
      "No. Do not provide patient records, clinical details, credentials, secrets or attachments on this page.",
  },
  {
    question: "How can my organization explore next steps?",
    answer:
      "Review the readiness matrix, institutional overview and verified related topics. Use separate business guidance only when a verified route is available.",
  },
] as const;

export default function AdoptionFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      style={blueprintGridStyle}
      className={`scroll-mt-28 border-t border-[#E3E8F1] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="13"
          badge="FAQ"
          title="Direct answers to institutional questions."
          imageSrc="/technology-adoption/circle-faq.webp"
          imageAlt="Frequently asked institutional questions"
          imageSide="left"
        />

        <div className="mt-12 border-b border-[#243B73]">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="border-t border-[#243B73]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-4.5 text-left"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <span className="hidden w-7 shrink-0 text-[12px] font-semibold text-[#7657E8] sm:inline-block">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[15px] font-semibold leading-[24.75px] text-[#243B73]">
                      {item.question}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="shrink-0 text-[20px] font-semibold leading-[33px] text-[#7657E8]"
                  >
                    {isOpen ? "–" : "+"}
                  </span>
                </button>

                {isOpen ? (
                  <div className="pb-4 pl-0 text-[14px] leading-[23.1px] text-[#5B6678] sm:pl-11">
                    <p className="max-w-[780px]">{item.answer}</p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
