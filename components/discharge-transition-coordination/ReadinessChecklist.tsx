"use client";

import Image from "next/image";
import Link from "next/link";
import { fontPoppins } from "./fonts";
import {
  containerClass,
  FigureCard,
  InfoFootnote,
  SectionEyebrow,
  SectionHeading,
  SectionLead,
} from "./ui";

const CHECKLIST = [
  {
    question: "Which care settings and services are approved?",
    owner: "Institution / Legal / Product",
  },
  {
    question: "Who decides readiness and prescribing?",
    owner: "Clinical leadership",
  },
  {
    question: "How is the receiving service verified?",
    owner: "Operations / IT",
  },
  {
    question: "Who acknowledges, reviews and accepts?",
    owner: "Receiving organization",
  },
  {
    question: "How are residual duties and next steps assigned?",
    owner: "Clinical / domain owners",
  },
  {
    question: "How is follow-up completion evidenced?",
    owner: "Responsible source",
  },
  {
    question: "How are consent, delegation and local privacy handled?",
    owner: "Legal / Privacy",
  },
  {
    question: "How are disputes, duplicates and undelivered notices resolved?",
    owner: "IT / Security / Operations",
  },
  {
    question: "Is institutional contact approved and staffed?",
    owner: "Partnerships",
  },
] as const;

export default function ReadinessChecklist() {
  return (
    <section
      id="readiness"
      className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]"
    >
      <div
        className={`${containerClass} grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,470fr)_minmax(0,780fr)] lg:gap-14`}
      >
        <FigureCard
          src="/discharge-transition-coordination/t13-readiness.webp"
          alt="Institutional review"
          caption="Institutional review"
        />

        <div className="flex flex-col items-start">
          <SectionEyebrow>T13 · READINESS</SectionEyebrow>
          <SectionHeading>
            Evaluate accountable transition coordination for your organization.
          </SectionHeading>
          <SectionLead>
            Use these questions in an institutional review. This checklist is
            non-binding, does not give a score and is not a service application.
          </SectionLead>

          <ol className="mt-8 w-full divide-y divide-[#E3E8F1] border-t border-[#E3E8F1]">
            {CHECKLIST.map((item, idx) => (
              <li
                key={item.question}
                className="grid grid-cols-[32px_minmax(0,1fr)] items-start gap-4 py-3.5"
              >
                <span
                  className={`${fontPoppins} flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#243B73] text-[13px] font-bold text-white`}
                >
                  {idx + 1}
                </span>
                <div>
                  <p
                    className={`${fontPoppins} text-[15px] font-bold leading-[24.75px] text-[#243B73]`}
                  >
                    {item.question}
                  </p>
                  <p
                    className={`${fontPoppins} pt-0.5 text-[13.5px] font-normal leading-[22px] text-[#5B6678]`}
                  >
                    {item.owner}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <InfoFootnote iconSrc="/discharge-transition-coordination/icon-t13-info.svg">
            Value is directional: clearer accountability and evaluation of
            handoffs. No claimed reduction in readmissions, length of stay, cost
            or turnaround time.
          </InfoFootnote>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/hospitals-clinics"
              className={`${fontPoppins} inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#243B73] px-6 py-4 text-[14px] font-semibold leading-[14px] text-white transition-opacity hover:opacity-90`}
            >
              <span>Explore Hospitals &amp; Clinics</span>
              <Image
                src="/discharge-transition-coordination/icon-t13-explore.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className={`${fontPoppins} inline-flex cursor-pointer items-center justify-center gap-2 rounded-[6px] border-[1.6px] border-[#243B73] bg-white px-6 py-4 text-[14px] font-semibold leading-[14px] text-[#243B73] transition-colors hover:bg-[#F4F6FB]`}
            >
              <Image
                src="/discharge-transition-coordination/icon-t13-print.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
              <span>Print checklist</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
