"use client";

import Image from "next/image";
import Link from "next/link";
import { fontMono, fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

type ReadinessItem = {
  number: string;
  question: string;
  owner: string;
};

const READINESS_ITEMS: ReadinessItem[] = [
  {
    number: "01",
    question: "Approved participating legal entity, market and service scope?",
    owner: "Institution / Legal / Product",
  },
  {
    number: "02",
    question: "Named scheduling owner and authoritative source system?",
    owner: "Facility operations / domain",
  },
  {
    number: "03",
    question:
      "Defined referral, change, cancellation and exception semantics?",
    owner: "Clinical Safety / domain",
  },
  {
    number: "04",
    question: "Approved purpose, data roles, proxy rules and retention?",
    owner: "Privacy / Legal",
  },
  {
    number: "05",
    question: "Clinical safety and accessibility reviews completed?",
    owner: "Clinical Safety / A11y",
  },
  {
    number: "06",
    question: "Interface contract, source evidence, testing and incident owner?",
    owner: "IT / Security / QA",
  },
  {
    number: "07",
    question:
      "Verified support route, independent commercial evaluation and rollback plan?",
    owner: "Operations / Partnerships / Release",
  },
];

export default function ReadinessActivation() {
  return (
    <section id="readiness" className={`scroll-mt-24 ${fontPoppins}`}>
      <NumberedSectionHeader
        number="12"
        eyebrow="Readiness and activation"
        title="What should be in place before activation?"
        lead="Use these questions for an internal institutional evaluation. This is education only — not a readiness score, submission or approval."
      />

      <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-3">
          {READINESS_ITEMS.map((item) => (
            <div
              key={item.number}
              className="flex items-start gap-4 rounded-[20px] border border-[#E3E8F1] bg-white p-5 shadow-[0_6px_18px_rgba(36,59,115,0.03)]"
            >
              <span
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FD] text-[12px] font-bold text-[#4267D5] ${fontMono}`}
              >
                {item.number}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-[14.5px] font-semibold leading-[1.45] text-[#243B73]">
                  {item.question}
                </h3>
                <p className="mt-1.5 inline-flex rounded-full bg-[#F5F7FC] px-2.5 py-0.5 text-[11.5px] font-medium text-[#526285]">
                  {item.owner}
                </p>
              </div>
            </div>
          ))}
        </div>

        <aside className="overflow-hidden rounded-[24px] border border-[#E3E8F1] bg-white shadow-[0_20px_40px_rgba(36,59,115,0.08)] lg:sticky lg:top-24">
          <div className="relative h-[180px] w-full bg-[#EEF2FA]">
            <Image
              src="/patient-access/readiness-team-card.webp"
              alt="Institutional readiness review team"
              fill
              sizes="(max-width: 1024px) 100vw, 320px"
              className="object-cover"
            />
          </div>

          <div className="p-6">
            <h3 className="text-[16px] font-bold leading-[1.35] text-[#243B73]">
              Take the checklist to your teams
            </h3>
            <p className="mt-2 text-[13px] leading-[1.6] text-[#526285]">
              Static guidance only — no hidden form, stored ticks, score or
              personalized recommendation.
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#243B73] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1B2D59]"
              >
                <span>How Zoiko Access works</span>
                <Image
                  src="/patient-access/icon-readiness-arrow.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4"
                />
              </Link>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D7E0F1] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#243B73] transition-colors hover:bg-[#F5F7FC]"
              >
                <Image
                  src="/patient-access/icon-readiness-print.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4"
                />
                <span>Print</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
