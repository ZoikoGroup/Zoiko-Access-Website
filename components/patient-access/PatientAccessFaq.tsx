"use client";

import { useState } from "react";
import { fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

type FaqItem = {
  question: string;
  answer: string;
};

const FAQS: FaqItem[] = [
  {
    question: "Who confirms a healthcare appointment?",
    answer:
      "Only the responsible facility or its authorized scheduling source can establish confirmation. A coordination layer may relay an evidenced decision in an approved service.",
  },
  {
    question: "What is an appointment request?",
    answer:
      "It is a proposed request for a visit or service. Receipt, review, possible availability and confirmation are separate from the request itself.",
  },
  {
    question: "Does an offered time guarantee a visit?",
    answer:
      "No. An offer may be withdrawn or expire under source rules. Only a confirmed source decision establishes the appointment.",
  },
  {
    question: "Are waitlists supported?",
    answer:
      "A waitlist, if available through a specific approved service, belongs to the responsible facility's rules. This page does not establish a queue position or wait time.",
  },
  {
    question: "Does a specialist visit require a referral?",
    answer:
      "It depends on the responsible service and applicable rules. This page does not establish whether a referral is required or accepted.",
  },
  {
    question: "What happens if I request a new time?",
    answer:
      "A change request does not update a booking by itself. Only the source scheduler records whether an amended appointment is effective.",
  },
  {
    question: "What happens if I request cancellation?",
    answer:
      "A cancellation request is not an effective cancellation. The responsible scheduler must record the outcome.",
  },
  {
    question: "Can different sites share one schedule?",
    answer:
      "Each site may have its own source and authority. Participation, capacity and scheduling rules must be verified for the specific site.",
  },
  {
    question: "Can a caregiver or proxy act for me?",
    answer:
      "Only under valid permissions and applicable rules in an authorized service. This page does not verify delegation or allow access to records.",
  },
  {
    question: "Are appointments available in my country?",
    answer:
      "This page cannot establish availability. Actual services depend on approved markets, participating organizations, verified integrations and local rules.",
  },
  {
    question: "Can I enter accommodation or patient details here?",
    answer:
      "No. Use the appropriate facility's approved accessible assistance process. Do not enter patient, medical or accommodation details on this informational page.",
  },
  {
    question: "How can an institution explore participation?",
    answer:
      "Review the readiness criteria and verified institutional guidance where available. An inquiry is not approval, partnership or a booking.",
  },
];

export default function PatientAccessFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className={`scroll-mt-24 ${fontPoppins}`}>
      <NumberedSectionHeader
        number="14"
        eyebrow="Questions, answered"
        title="Source ownership, answered plainly."
      />

      <div className="mt-7 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
        {FAQS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.question}
              className="rounded-[18px] border border-[#E3E8F1] bg-white shadow-[0_6px_18px_rgba(36,59,115,0.03)]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
              >
                <span className="text-[14.5px] font-semibold leading-[1.4] text-[#243B73]">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EEF2FD] text-[16px] font-semibold text-[#4267D5]"
                >
                  {isOpen ? "–" : "+"}
                </span>
              </button>

              {isOpen ? (
                <div className="border-t border-[#EDF1F8] px-5 pb-5 pt-3.5 text-[13.5px] leading-[1.65] text-[#4E5D7C]">
                  {item.answer}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
