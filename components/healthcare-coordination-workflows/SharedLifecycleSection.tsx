import Image from "next/image";

const ORIGIN_STEPS = [
  {
    num: "1",
    title: "Initiated",
    lines: [
      "A person or authorized service",
      "creates a request or proposed task.",
    ],
    tag: "Originating source",
  },
  {
    num: "2",
    title: "Sent / transferred",
    lines: [
      "The approved exchange records",
      "sending or a transfer attempt.",
    ],
    tag: "Does not establish receipt",
  },
];

const RECEIVING_STEPS = [
  {
    icon: "/healthcare-coordination-workflows/icons/lifecycle-dot-1.svg",
    title: "Received / acknowledged",
    description:
      "The appropriate receiver explicitly confirms receipt, if applicable.",
    tag: "No review implied",
  },
  {
    icon: "/healthcare-coordination-workflows/icons/lifecycle-dot-2.svg",
    title: "Reviewed",
    description: "An authorized team records a review status, if relevant.",
    tag: "Responsible reviewer",
  },
  {
    icon: "/healthcare-coordination-workflows/icons/lifecycle-dot-3.svg",
    title: "Decision recorded",
    description:
      "The responsible source establishes accepted, declined, confirmed or another valid decision.",
    tag: "Domain decision owner",
  },
  {
    icon: "/healthcare-coordination-workflows/icons/lifecycle-dot-4.svg",
    title: "Next action / closure",
    description:
      "The source names responsibility; closure needs its own evidence.",
    tag: "Not proof of a health outcome",
  },
];

export default function SharedLifecycleSection() {
  return (
    <section
      id="shared-lifecycle"
      className="w-full py-[72px] md:py-[88px]"
      style={{
        background:
          "linear-gradient(100deg, rgba(247, 248, 253, 1) 0%, rgba(241, 238, 254, 1) 55%, rgba(227, 219, 253, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1320px] px-6">
        {/* Header */}
        <div className="max-w-[680px] mb-6">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Shared lifecycle
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            One way to understand a handoff.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678]">
            Many workflows involve a request, transfer and a decision by the
            appropriate team.
            <br className="hidden lg:inline" /> The steps below are educational
            concepts; not every workflow has every step, and
            <br className="hidden lg:inline" /> actual states depend on the
            approved domain contract.
          </p>
        </div>

        {/* Amber Warning Pill + Subnote (stacked as in Figma) */}
        <div className="flex flex-col items-start gap-3 mb-8">
          <span className="inline-flex items-center gap-2 bg-[#FFF6E5] border border-[#F3DDB0] rounded-full px-[14px] py-[6px] text-[12.5px] font-semibold leading-[20px] text-[#B7791F]">
            <Image
              src="/healthcare-coordination-workflows/icons/lifecycle-info.svg"
              alt=""
              width={15}
              height={15}
              className="w-[15px] h-[15px]"
            />
            Illustrative stages only — not live data.
          </span>
          <p className="inline-flex items-start gap-2 text-[13px] font-normal leading-[20.8px] text-[#5B6678]">
            <Image
              src="/healthcare-coordination-workflows/icons/lifecycle-info.svg"
              alt=""
              width={15}
              height={15}
              className="w-[15px] h-[15px] mt-[3px] shrink-0 opacity-60 grayscale"
            />
            <span className="sm:whitespace-nowrap">
              The boundary between transport and domain responsibility is
              explicit. Movement
              <br className="hidden sm:inline" /> does not establish acceptance.
            </span>
          </p>
        </div>

        {/* Main Split Diagram Card */}
        <div className="relative bg-white border border-[#E3E8F1] rounded-[18px] overflow-hidden shadow-[0px_14px_34px_-18px_rgba(36,59,115,0.14)] grid grid-cols-1 lg:grid-cols-[1fr_44px_1.65fr]">
          {/* Left: Origin / transport */}
          <div className="p-[28px] flex flex-col">
            <div className="flex items-center gap-2.5 mb-5">
              <Image
                src="/healthcare-coordination-workflows/icons/lifecycle-left.svg"
                alt=""
                width={20}
                height={20}
                className="w-[20px] h-[20px]"
              />
              <h3 className="text-[13px] font-bold leading-[20.8px] tracking-[0.12em] uppercase text-[#5B6678]">
                Origin / transport
              </h3>
            </div>
            <div className="flex flex-col gap-3">
              {ORIGIN_STEPS.map((step) => (
                <div
                  key={step.title}
                  className="bg-[#F6F9FC] border border-[#E3E8F1] rounded-[12px] p-[18px] flex items-start gap-3"
                >
                  <span className="w-[26px] h-[26px] rounded-[13px] bg-[#E8EEFC] shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <div className="text-[14.5px] font-bold leading-[23.2px] text-[#243B73]">
                      {step.title}
                    </div>
                    <p className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]">
                      {step.lines[0]}
                      <br className="hidden xl:inline" /> {step.lines[1]}
                    </p>
                    <span className="mt-1 text-[12px] font-medium leading-[19.2px] text-[#4267D5]">
                      {step.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center Vertical Divider Line with Centered Rotated Pill */}
          <div className="relative flex items-center justify-center py-3 lg:py-0">
            <span className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-[#DCD3FC]" />
            <span className="lg:hidden absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-[#DCD3FC]" />
            <span className="relative z-10 whitespace-nowrap bg-white border-[0.8px] border-[#DCD3FC] rounded-full px-[12px] py-[4px] lg:px-[5px] lg:py-[14px] text-[10.5px] font-semibold leading-[14px] tracking-[0.1em] uppercase text-[#7657E8] lg:[writing-mode:vertical-rl] lg:rotate-180">
              Movement ≠ acceptance
            </span>
          </div>

          {/* Right: Receiving / domain authority */}
          <div
            className="p-[28px] flex flex-col"
            style={{
              background:
                "linear-gradient(180deg, rgba(250, 249, 255, 1) 0%, rgba(243, 240, 255, 1) 100%)",
            }}
          >
            <div className="flex items-center gap-2.5 mb-5">
              <Image
                src="/healthcare-coordination-workflows/icons/lifecycle-right.svg"
                alt=""
                width={20}
                height={20}
                className="w-[20px] h-[20px]"
              />
              <h3 className="text-[13px] font-bold leading-[20.8px] tracking-[0.12em] uppercase text-[#5B6678]">
                Receiving / domain authority
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
              {RECEIVING_STEPS.map((step) => (
                <div
                  key={step.title}
                  className="bg-white border border-[#E6E0FD] rounded-[12px] p-[18px] flex items-start gap-3"
                >
                  <Image
                    src={step.icon}
                    alt=""
                    width={26}
                    height={26}
                    className="w-[26px] h-[26px] rounded-[13px] shrink-0 mt-0.5"
                  />
                  <div className="flex flex-col gap-1">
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
      </div>
    </section>
  );
}
