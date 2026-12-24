import Image from "next/image";
import Link from "next/link";
import { WORKFLOW_CARDS } from "./data";

export default function CoordinationWorkflowsSection() {
  return (
    <section
      id="coordination-workflows"
      className="w-full py-[72px] md:py-[88px]"
      style={{
        background:
          "linear-gradient(100deg, rgba(247, 248, 253, 1) 0%, rgba(241, 238, 254, 1) 55%, rgba(227, 219, 253, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="max-w-[700px] mb-11">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Coordination workflows
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            Three coordination workflows,
            <br />
            one accountability principle.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678]">
            Each example describes a possible governed workflow. A capability
            is available only after separate approval and validation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WORKFLOW_CARDS.map((card) => (
            <div
              key={card.title}
              className="group bg-white border border-[#E3E8F1] rounded-[16px] p-[26px] flex flex-col shadow-[0px_8px_24px_-14px_rgba(36,59,115,0.12)]"
            >
              <span className="w-[46px] h-[46px] rounded-[12px] bg-[#EEEAFE] flex items-center justify-center mb-5">
                <Image
                  src={card.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px]"
                />
              </span>

              <h3 className="text-[18px] font-semibold leading-[24.3px] tracking-[-0.02em] text-[#243B73] mb-2.5">
                {card.title}
              </h3>

              <p className="text-[14.5px] font-normal leading-[23.2px] text-[#5B6678] mb-5">
                {card.description}
              </p>

              {/* Decision owner pill box matching Figma */}
              <div className="bg-[#F6F9FC] border border-[#E3E8F1] rounded-[8px] px-[12px] py-[9px] flex items-start gap-2 mb-6">
                <Image
                  src="/institutional-coordination/icons/wf-owner-icon.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="w-[16px] h-[16px] mt-[2px] shrink-0"
                />
                <p className="text-[13px] leading-[20.8px] text-[#243B73]">
                  <strong className="font-semibold">Decision owner:</strong>{" "}
                  <span className="font-normal text-[#5B6678]">
                    {card.owner}
                  </span>
                </p>
              </div>

              {/* Link aligned at bottom with exact Figma RIGHT arrow */}
              <Link
                href={card.href}
                className="mt-auto inline-flex items-center gap-1.5 text-[13.5px] font-semibold leading-[21.6px] text-[#4267D5] hover:underline"
              >
                {card.linkLabel}
                <Image
                  src="/institutional-coordination/icons/wf-link-arrow.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="w-[15px] h-[15px] group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
