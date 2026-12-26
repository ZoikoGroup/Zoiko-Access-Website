import Image from "next/image";
import Link from "next/link";
import { WORKFLOW_CARDS } from "./data";

const CARD_DESC_LINES: Record<string, [string, string]> = {
  scheduling: [
    "See why a request or proposed time differs from a",
    "booking confirmed by the responsible facility.",
  ],
  referral: [
    "Follow the distinction between sending a referral",
    "and receiving a decision.",
  ],
  discharge: [
    "Understand the next-action owner and unresolved",
    "transfers between responsible teams.",
  ],
  tasks: [
    "See how a task may be proposed, assigned,",
    "acknowledged and closed under local authority.",
  ],
  results: [
    "Distinguish source publication, authorized receipt",
    "and qualified clinical review.",
  ],
  communication: [
    "Understand how delivery and acknowledgment",
    "differ from review and clinical action.",
  ],
};

export default function WorkflowExplorerSection() {
  return (
    <section
      id="workflow-explorer"
      className="w-full bg-[#F6F9FC] py-[72px] md:py-[88px]"
    >
      <div className="mx-auto max-w-[1320px] px-6">
        {/* Heading */}
        <div className="max-w-[780px] mb-11">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Workflow explorer
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            Choose the workflow
            <br />
            you want to understand.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678]">
            Each example identifies the steps, the team responsible for
            decisions, and what can happen if
            <br className="hidden lg:inline" /> evidence is missing. Explore any
            topic; no identity or access check is performed.
          </p>
        </div>

        {/* 6 Workflow Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WORKFLOW_CARDS.map((card) => (
            <Link
              key={card.id}
              href={card.anchor}
              className="group bg-white border border-[#E3E8F1] rounded-[16px] overflow-hidden flex flex-col hover:border-[#C8D3F2] hover:shadow-[0px_14px_30px_-14px_rgba(36,59,115,0.16)] transition-all"
            >
              {/* Card Image */}
              <div className="relative h-[180px] w-full overflow-hidden bg-[#EEF2F7]">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>

              {/* Card Body */}
              <div className="p-[20px] xl:p-[22px] flex flex-col flex-1">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <Image
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="w-[20px] h-[20px] shrink-0"
                  />
                  <h3 className="text-[18px] font-semibold leading-[24.3px] tracking-[-0.02em] text-[#243B73]">
                    {card.title}
                  </h3>
                </div>

                <p className="text-[13.5px] xl:text-[14px] font-normal leading-[22px] text-[#5B6678] mb-4 flex-1 xl:whitespace-nowrap">
                  {CARD_DESC_LINES[card.id] ? (
                    <>
                      {CARD_DESC_LINES[card.id][0]}
                      <br className="hidden lg:inline" />{" "}
                      {CARD_DESC_LINES[card.id][1]}
                    </>
                  ) : (
                    card.description
                  )}
                </p>

                {/* Owner focus pill box */}
                <div className="bg-[#F6F9FC] border border-[#E3E8F1] rounded-[8px] px-[12px] py-[8px] flex items-center gap-2 mb-4">
                  <Image
                    src="/healthcare-coordination-workflows/icons/wf-step-1.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="w-[16px] h-[16px] shrink-0"
                  />
                  <span className="text-[13px] leading-[20.8px] text-[#243B73]">
                    <strong className="font-semibold">Owner focus:</strong>{" "}
                    <span className="font-normal text-[#5B6678]">
                      {card.ownerFocus}
                    </span>
                  </span>
                </div>

                {/* Blue CTA Button */}
                <span className="inline-flex self-start items-center gap-2 bg-[#4267D5] group-hover:bg-[#3658be] transition-colors text-white text-[13px] font-semibold leading-[13px] px-[16px] py-[11px] rounded-[8px]">
                  Explore this workflow
                  <Image
                    src="/healthcare-coordination-workflows/icons/arrow-right-sm.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="w-[14px] h-[14px] group-hover:translate-x-0.5 transition-transform"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
