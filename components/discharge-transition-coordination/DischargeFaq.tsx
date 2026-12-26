"use client";

import { useState } from "react";
import { fontPoppins } from "./fonts";
import { BannerHeader, containerClass } from "./ui";

const FAQS = [
  {
    question: "What is discharge transition coordination?",
    answer:
      "It concerns authorized handoffs and next-step ownership between a hospital and other care organizations. It is not discharge authorization or treatment advice.",
  },
  {
    question: "Who decides readiness to discharge?",
    answer:
      "The responsible sending healthcare professionals decide within their approved local process. This page cannot authorize discharge.",
  },
  {
    question: "Does technical delivery prove the receiver accepted?",
    answer:
      "No. Delivery is a technical fact. Receiving-side recognition, clinical review and scoped acceptance require separate evidence.",
  },
  {
    question: "Does acceptance transfer all clinical responsibility?",
    answer:
      "No. Acceptance applies to its recorded scope. Organizations establish their continuing responsibilities under their approved procedures.",
  },
  {
    question: "Who owns follow-up?",
    answer:
      "The responsible organization explicitly records the assigned owner and defined next step. Assignment does not establish completion.",
  },
  {
    question: "Does a handoff confirm an appointment?",
    answer:
      "No. The responsible scheduling source confirms a booking independently.",
  },
  {
    question: "What if a receiver is missing or unavailable?",
    answer:
      "The responsible sending organization uses its approved verification and escalation process. The page does not arrange alternative care.",
  },
  {
    question: "What if evidence is missing or disputed?",
    answer:
      "The responsible source owners reconcile it. Uncertainty is not proof of acceptance, decline or completion.",
  },
  {
    question: "Can a caregiver see transition status?",
    answer:
      "Only in a separate permitted service with verified authority and permissions. Not on this page.",
  },
  {
    question: "Can I upload discharge paperwork or ask for advice?",
    answer:
      "No. Contact your responsible care team through its approved channels. Do not provide health information here.",
  },
  {
    question: "Is this available in my country?",
    answer:
      "This page does not establish operational coverage. Participation depends on verified local service and approvals.",
  },
  {
    question: "How can an institution evaluate this approach?",
    answer:
      "Review the readiness criteria and verified institutional links. Use separate business guidance only when a verified route is available.",
  },
] as const;

export default function DischargeFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]">
      <div className={containerClass}>
        <BannerHeader
          src="/discharge-transition-coordination/banner-faq.webp"
          alt="Discharge and transition support FAQ"
          eyebrow="T15 · FAQ"
          title="Answers before you ask."
          lead="Direct answers to common questions and objections about discharge transitions."
        />

        <div className="mt-10 divide-y divide-[#E3E8F1] border-y border-[#E3E8F1]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                >
                  <span
                    className={`${fontPoppins} text-[15px] font-semibold leading-[24.75px] text-[#243B73]`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`${fontPoppins} flex h-8 w-8 shrink-0 items-center justify-center text-[22px] font-medium leading-none text-[#7657E8]`}
                    aria-hidden="true"
                  >
                    {isOpen ? "–" : "+"}
                  </span>
                </button>

                {isOpen ? (
                  <p
                    className={`${fontPoppins} pb-4 pr-10 text-[14px] font-normal leading-[23.1px] text-[#5B6678]`}
                  >
                    {item.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
