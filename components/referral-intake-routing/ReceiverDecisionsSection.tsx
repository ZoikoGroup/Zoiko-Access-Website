import Image from "next/image";
import type { ReactNode } from "react";

const DECISIONS: {
  badgeColor: string;
  badgeBg: string;
  icon: string;
  title: string;
  description: ReactNode;
  next: ReactNode;
}[] = [
  {
    badgeColor: "#1D7A4C",
    badgeBg: "#EAF6EE",
    icon: "/referral-intake-routing/icons/dec-1.svg",
    title: "Acceptance example",
    description: (
      <>
        Authorized reviewer records acceptance within
        <br className="hidden xl:inline" /> defined service scope.
      </>
    ),
    next: (
      <>
        Responsible organization records follow-up owner
        <br className="hidden xl:inline" /> separately; no booking implied.
      </>
    ),
  },
  {
    badgeColor: "#B93A34",
    badgeBg: "#FCEAEA",
    icon: "/referral-intake-routing/icons/dec-2.svg",
    title: "Decline example",
    description: (
      <>
        Authorized reviewer records decline for that
        <br className="hidden xl:inline" /> referral and scope.
      </>
    ),
    next: (
      <>
        Origin/receiver follows the approved notification
        <br className="hidden xl:inline" /> or alternative-route process.
      </>
    ),
  },
  {
    badgeColor: "#A86A12",
    badgeBg: "#FFF5DF",
    icon: "/referral-intake-routing/icons/dec-3.svg",
    title: "Information request example",
    description: (
      <>
        Receiver reports required information is missing
        <br className="hidden xl:inline" /> or needs clarification.
      </>
    ),
    next: (
      <>
        Permitted sender process resolves it; review stays
        <br className="hidden xl:inline" /> unresolved unless the source
        reports a new
        <br className="hidden xl:inline" /> decision.
      </>
    ),
  },
];

export default function ReceiverDecisionsSection() {
  return (
    <section
      id="decisions"
      className="w-full bg-white border-t border-[#E3E8F1] py-[56px] md:py-[68px]"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="mb-9">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] whitespace-nowrap">
              R08 · RECEIVER DECISIONS
            </span>
            <span className="h-[1px] w-[72px] bg-[#E3E8F1]" />
          </div>
          <h2 className="text-[30px] md:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-3">
            The receiving professional makes the decision.
          </h2>
          <p className="text-[15.5px] font-normal leading-[24.8px] text-[#5B6678]">
            Review the three illustrative decisions. Only an appropriate
            authorized receiving source
            <br className="hidden md:inline" /> can record a real decision. This
            page cannot change any referral.
          </p>
        </div>

        {/* 3 Joined Decision Cards with Divider Node Dots */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0 mb-6">
          {DECISIONS.map((item, idx) => (
            <div
              key={item.title}
              className={`relative bg-white border border-[#E3E8F1] rounded-[16px] flex flex-col ${
                idx > 0 ? "md:-ml-px" : ""
              }`}
            >
              {/* Top Half */}
              <div className="p-[24px] flex flex-col gap-3 flex-1">
                <span
                  className="inline-flex self-start items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-[11.5px] font-bold"
                  style={{
                    color: item.badgeColor,
                    backgroundColor: item.badgeBg,
                  }}
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={13}
                    height={13}
                    className="w-[13px] h-[13px]"
                  />
                  Example
                </span>
                <h3 className="text-[17px] font-bold leading-[25.6px] tracking-[-0.02em] text-[#243B73]">
                  {item.title}
                </h3>
                <p className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]">
                  {item.description}
                </p>
              </div>

              {/* Divider with subtle circular joint node */}
              <div className="relative border-t border-[#E3E8F1]">
                <span
                  aria-hidden="true"
                  className="hidden md:block w-[16px] h-[16px] rounded-full bg-[#F4F6FA] border border-[#E3E8F1] absolute -right-[8.5px] top-1/2 -translate-y-1/2 z-10"
                />
              </div>

              {/* Bottom Half */}
              <div className="p-[24px] pt-[18px]">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#243B73] mb-1.5">
                  What happens next, conceptually
                </p>
                <p className="text-[13px] font-normal leading-[20.5px] text-[#273444]">
                  {item.next}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Horizontal 4-Column Illustrative Status Strip */}
        <div className="bg-white border border-[#E3E8F1] rounded-[12px] overflow-hidden grid grid-cols-1 md:grid-cols-[190px_1fr_1fr_1fr] mb-3.5">
          <div className="bg-[#7657E8] px-5 py-4 flex items-center">
            <span className="text-[11px] font-bold leading-[15.5px] tracking-[0.08em] uppercase text-white">
              ILLUSTRATIVE — NOT
              <br />A LIVE REFERRAL
            </span>
          </div>
          <div className="px-5 py-4 border-t md:border-t-0 md:border-l border-[#E3E8F1] flex flex-col justify-center">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#5B6678] mb-1">
              Technical delivery
            </div>
            <div className="text-[13.5px] font-bold text-[#243B73]">
              Reported
            </div>
          </div>
          <div className="px-5 py-4 border-t md:border-t-0 md:border-l border-[#E3E8F1] flex flex-col justify-center">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#5B6678] mb-1">
              Receiver decision
            </div>
            <div className="text-[13.5px] font-bold text-[#243B73]">
              Information requested
            </div>
          </div>
          <div className="px-5 py-4 border-t md:border-t-0 md:border-l border-[#E3E8F1] flex flex-col justify-center">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#5B6678] mb-1">
              Follow-up owner
            </div>
            <div className="text-[13.5px] font-bold text-[#243B73]">
              Not yet evidenced
            </div>
          </div>
        </div>

        <p className="text-[12.5px] font-normal leading-[19px] text-[#5B6678]">
          No acceptance established. Only the approved sender/receiver process
          can resolve missing information.
        </p>
      </div>
    </section>
  );
}
