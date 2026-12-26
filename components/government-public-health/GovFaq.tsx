"use client";

import { useState } from "react";
import { fontPoppins } from "./fonts";
import { SectionBannerHeader } from "./ui";

const FAQS = [
  {
    question: "What is public-health coordination?",
    answer:
      "Coordination of healthcare navigation and handoffs between approved participants for a defined public-health purpose. It requires authorized governance and implementation.",
  },
  {
    question: "Does this give government access to medical records?",
    answer:
      "No automatic access is provided. Any future exchange requires a validated applicable authority, approved purpose, scope and participating institutions.",
  },
  {
    question: "Who approves an exchange?",
    answer:
      "The authorized decision-makers and data stewards defined for the program, within applicable rules. The public page cannot approve an exchange.",
  },
  {
    question: "Is a program available in every country?",
    answer:
      "No blanket coverage is claimed. Information is Unknown without current approved evidence for a defined program and scope.",
  },
  {
    question: "Does selecting a jurisdiction establish eligibility?",
    answer:
      "No. A selection only provides informational context and does not authorize access or determine eligibility.",
  },
  {
    question: "Does Zoiko Access perform clinical triage?",
    answer:
      "This page does not provide triage, diagnosis, emergency response or clinical decisions.",
  },
  {
    question: "Can residents enroll here?",
    answer:
      "No. This is an educational page, not an enrollment, booking or reporting portal.",
  },
  {
    question: "What is the difference between a pilot and operation?",
    answer:
      "A pilot is limited authorization to test a defined scope. Operation requires separate verified release evidence; neither grants individual access.",
  },
  {
    question: "Does consent alone authorize an exchange?",
    answer:
      "Not necessarily. The accountable authority must establish applicable legal basis, scope and permissions; this page is not a consent mechanism.",
  },
  {
    question: "Can we discuss a program?",
    answer:
      "Only use a separate verified institutional business route when it is published and staffed. Otherwise, explore the implementation and governance information.",
  },
  {
    question: "Can I upload a medical record?",
    answer:
      "No. Do not provide records, personal health details, credentials or confidential attachments here.",
  },
] as const;

export default function GovFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className={`scroll-mt-24 bg-white py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SectionBannerHeader
          code="A15"
          eyebrow="FAQ"
          title="Answer-first questions."
          lead="Direct answers for public bodies, partners and residents."
          imageSrc="/government-public-health/arch-faq.webp"
          imageAlt="Frequently asked questions for public bodies and partners"
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-3.5 lg:grid-cols-2">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="rounded-[18px] border border-[#E3E8F1] bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-[22px] py-5 text-left"
                >
                  <span className="text-[15.5px] font-semibold leading-[26.4px] text-[#243B73] sm:text-[16px]">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#243B73] text-[18px] font-semibold leading-none text-white"
                  >
                    {isOpen ? "–" : "+"}
                  </span>
                </button>

                {isOpen ? (
                  <div className="px-[22px] pb-5 pt-0 text-[14.5px] leading-[23.92px] text-[#5B6678]">
                    {item.answer}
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
