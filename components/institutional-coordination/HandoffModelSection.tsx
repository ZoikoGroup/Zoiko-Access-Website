import Image from "next/image";

const SENDING_STEPS = [
  {
    num: "1",
    title: "Prepared",
    description: "Sending team has prepared a proposed handoff.",
    tag: "Originating team; source action",
  },
  {
    num: "2",
    title: "Transmitted",
    description:
      "A message has been sent through an approved transport mechanism.",
    tag: "Transport event; not a receiving decision",
  },
];

const RECEIVING_STEPS = [
  {
    num: "3",
    title: "Acknowledged",
    description: "Receiving service confirms receipt.",
    tag: "No acceptance implied",
  },
  {
    num: "4",
    title: "Under review",
    description: "Receiving team has recorded its review status.",
    tag: "Authorized receiving team",
  },
  {
    num: "5",
    title: "Accepted or declined",
    description: "Receiving organization records the decision.",
    tag: "Source-authorized, with scope",
  },
  {
    num: "6",
    title: "Next owner assigned",
    description:
      "Responsible organization identifies the next-action owner.",
    tag: "No completion unless evidenced",
  },
];

const EXAMPLE_ROWS = [
  { label: "Transport", value: "Transmitted (example source: sending system)" },
  { label: "Receiving status", value: "Acknowledgment not yet evidenced" },
  { label: "Decision", value: "Not established" },
  {
    label: "Next-action owner",
    value: "Sending coordination team — follow its approved exception process",
  },
  {
    label: "Evidence freshness",
    value: "Example only; no actual timestamp or live record",
  },
];

export default function HandoffModelSection() {
  return (
    <section
      id="handoff-model"
      className="w-full bg-white py-[72px] md:py-[88px]"
    >
      <div className="mx-auto max-w-[1320px] px-6">
        {/* Header */}
        <div className="max-w-[720px] mb-6">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Handoff model
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            Know the difference between
            <br />a message and a decision.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678]">
            A message can move between systems without establishing that the
            receiving organization has accepted responsibility.
          </p>
        </div>

        {/* Amber Warning Pill */}
        <div className="flex flex-wrap items-center gap-3.5 mb-9">
          <span className="inline-flex items-center gap-2 bg-[#FFF6E5] border border-[#F3DDB0] rounded-full px-[14px] py-[6px] text-[12.5px] font-semibold leading-[20px] text-[#B7791F]">
            <Image
              src="/institutional-coordination/icons/handoff-info.svg"
              alt=""
              width={15}
              height={15}
              className="w-[15px] h-[15px]"
            />
            Illustrative example only — no patient information, live connection,
            clinical task or actual referral.
          </span>
        </div>

        {/* Side-by-Side: Two-Lane Card (Left) + Illustrative Card (Right) */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_410px] gap-6 items-start">
          {/* Left: Two-Lane Handoff Card + Footnote */}
          <div className="flex flex-col gap-4">
            <div className="bg-white border border-[#E3E8F1] rounded-[18px] overflow-hidden shadow-[0px_14px_34px_-18px_rgba(36,59,115,0.14)] grid grid-cols-1 lg:grid-cols-[1fr_32px_1.28fr]">
              {/* Lane A */}
              <div className="p-[24px] flex flex-col">
                <div className="flex items-center gap-2.5 mb-5">
                  <Image
                    src="/institutional-coordination/icons/handoff-left.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="w-[20px] h-[20px]"
                  />
                  <h3 className="text-[12.5px] font-bold leading-[20px] tracking-[0.12em] uppercase text-[#5B6678]">
                    A · Sending / transport
                  </h3>
                </div>
                <div className="flex flex-col gap-3">
                  {SENDING_STEPS.map((step) => (
                    <div
                      key={step.title}
                      className="bg-[#F6F9FC] border border-[#E3E8F1] rounded-[12px] p-[16px] flex items-start gap-3"
                    >
                      <span className="w-[24px] h-[24px] rounded-full bg-[#E8EEFC] shrink-0 mt-0.5" />
                      <div className="flex flex-col gap-0.5">
                        <div className="text-[14.5px] font-bold leading-[23.2px] text-[#243B73]">
                          {step.title}
                        </div>
                        <p className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]">
                          {step.description}
                        </p>
                        <span className="mt-1 text-[12px] font-medium leading-[19.2px] text-[#4267D5]">
                          {step.tag}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Center Vertical Divider with Rotated Pill */}
              <div className="relative flex items-center justify-center py-3 lg:py-0">
                <span className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-[#DCD3FC]" />
                <span className="lg:hidden absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-[#DCD3FC]" />
                <span className="relative z-10 whitespace-nowrap bg-white border-[0.8px] border-[#DCD3FC] rounded-full px-[12px] py-[4px] lg:px-[4px] lg:py-[12px] text-[10px] font-semibold leading-[14px] tracking-[0.1em] uppercase text-[#7657E8] lg:[writing-mode:vertical-rl] lg:rotate-180">
                  Responsibility boundary
                </span>
              </div>

              {/* Lane B (Single vertical stack matching Figma) */}
              <div
                className="p-[24px] flex flex-col"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(250, 249, 255, 1) 0%, rgba(243, 240, 255, 1) 100%)",
                }}
              >
                <div className="flex items-center gap-2.5 mb-5">
                  <Image
                    src="/institutional-coordination/icons/handoff-right.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="w-[20px] h-[20px]"
                  />
                  <h3 className="text-[12.5px] font-bold leading-[20px] tracking-[0.12em] uppercase text-[#5B6678]">
                    B · Receiving organization
                  </h3>
                </div>
                <div className="flex flex-col gap-3">
                  {RECEIVING_STEPS.map((step) => (
                    <div
                      key={step.title}
                      className="bg-white border border-[#E6E0FD] rounded-[12px] p-[16px] flex items-start gap-3"
                    >
                      <span className="w-[24px] h-[24px] rounded-full bg-[#EEEAFE] shrink-0 mt-0.5" />
                      <div className="flex flex-col gap-0.5">
                        <div className="text-[14.5px] font-bold leading-[23.2px] text-[#243B73]">
                          {step.title}
                        </div>
                        <p className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]">
                          {step.description}
                        </p>
                        <span className="mt-1 text-[12px] font-medium leading-[19.2px] text-[#4267D5]">
                          {step.tag}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footnote below left card */}
            <div className="flex items-center gap-2 text-[13px] font-normal leading-[20.8px] text-[#5B6678]">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                className="w-[14px] h-[14px] shrink-0 text-[#5B6678]"
              >
                <circle
                  cx="7"
                  cy="7"
                  r="5.6"
                  stroke="currentColor"
                  strokeWidth="1.15"
                />
                <path
                  d="M7 6.3v3.3M7 4.4h.006"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
              <span>
                Arrows are illustrative, not automatic advancement. Each state
                is shown in text, never by colour alone.
              </span>
            </div>
          </div>

          {/* Right: Illustrative Referral Handoff Card (#F6F9FC header & footer) */}
          <div className="bg-white border border-[#E3E8F1] rounded-[16px] overflow-hidden shadow-[0px_14px_34px_-18px_rgba(36,59,115,0.14)]">
            <div className="bg-[#F6F9FC] border-b border-[#E3E8F1] px-[20px] py-[16px] flex items-center justify-between gap-3">
              <h3 className="text-[14px] font-bold leading-[22.4px] text-[#243B73]">
                Illustrative referral handoff
              </h3>
              <span className="inline-flex items-center gap-1 bg-[#FFF6E5] border border-[#F3DDB0] text-[#B7791F] text-[12px] font-semibold px-[10px] py-[3px] rounded-full shrink-0">
                <Image
                  src="/institutional-coordination/icons/handoff-info.svg"
                  alt=""
                  width={12}
                  height={12}
                  className="w-[12px] h-[12px]"
                />
                Illustrative
              </span>
            </div>

            <div className="px-[20px] py-[6px] divide-y divide-[#E3E8F1]">
              {EXAMPLE_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="py-[12px] grid grid-cols-[142px_1fr] gap-3 items-start"
                >
                  <span className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678] whitespace-nowrap">
                    {row.label}
                  </span>
                  <span className="text-[13.5px] font-medium leading-[21.6px] text-[#273444]">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-[#F6F9FC] border-t border-[#E3E8F1] px-[20px] py-[12px] flex items-start gap-2 text-[12px] leading-[19.2px] text-[#5B6678]">
              <svg
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                className="w-[13px] h-[13px] mt-[2px] shrink-0 text-[#5B6678]"
              >
                <rect
                  x="2.8"
                  y="6.2"
                  width="8.4"
                  height="5.8"
                  rx="1.2"
                  stroke="currentColor"
                  strokeWidth="1.15"
                />
                <path
                  d="M4.6 6.2V4.7a2.4 2.4 0 0 1 4.8 0v1.5"
                  stroke="currentColor"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
              </svg>
              <span>
                Synthetic example — no patient identifier, live record or action
                control.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
