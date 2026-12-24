import Image from "next/image";
import Link from "next/link";

const TRUST_ITEMS = [
  {
    icon: "/healthcare-coordination-workflows/icons/hero-trust-1.svg",
    lines: ["Request vs", "decision"],
  },
  {
    icon: "/healthcare-coordination-workflows/icons/hero-trust-2.svg",
    lines: ["Named next", "owner"],
  },
  {
    icon: "/healthcare-coordination-workflows/icons/hero-trust-3.svg",
    lines: ["Visible", "exceptions"],
  },
  {
    icon: "/healthcare-coordination-workflows/icons/hero-trust-4.svg",
    lines: ["No data", "entry"],
  },
];

const FLOAT_CARDS = [
  {
    icon: "/healthcare-coordination-workflows/icons/hero-float-1.svg",
    title: "Requested",
    subtitle: "Not a confirmed appointment",
    posClass: "top-[16px] left-[16px] lg:top-[69px] lg:left-0",
    bgClass: "bg-[#EEEAFE]",
  },
  {
    icon: "/healthcare-coordination-workflows/icons/hero-float-2.svg",
    title: "Acknowledged",
    subtitle: "Completion not recorded",
    posClass: "top-[96px] left-[16px] lg:top-[236px] lg:left-[-54px]",
    bgClass: "bg-[#EEEAFE]",
  },
  {
    icon: "/healthcare-coordination-workflows/icons/hero-float-3.svg",
    title: "Next owner",
    subtitle: "Assigned authorized team",
    posClass: "bottom-[16px] left-[16px] lg:bottom-auto lg:top-[403px] lg:left-[-5px]",
    bgClass: "bg-[#EEEAFE]",
  },
];

export default function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden isolate"
      style={{
        background:
          "linear-gradient(100deg, rgba(255, 255, 255, 1) 0%, rgba(246, 244, 255, 1) 50%, rgba(231, 224, 253, 1) 100%)",
      }}
    >
      {/* Exact Figma background pattern image */}
      <Image
        src="/healthcare-coordination-workflows/hero-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover z-0 pointer-events-none select-none opacity-85"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 pt-[56px] pb-[80px] min-h-[613px] flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[714px_1fr] gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="flex flex-col">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-5">
              <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
              <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
                Hospitals &amp; Clinics / Workflows
              </span>
            </div>

            {/* Heading 1 */}
            <h1 className="text-[40px] sm:text-[52px] lg:text-[64px] font-bold leading-[1.06] lg:leading-[58px] tracking-[-0.0162em] text-[#243B73] max-w-[714px]">
              Understand the workflow.{" "}
              <span className="text-[#7657E8]">
                Know who owns the next step.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-[22px] mb-[18px] text-[17px] font-normal leading-[27.2px] text-[#5B6678] max-w-[600px]">
              Explore how healthcare organizations and care teams may coordinate
              requests, handoffs, reviews and next actions where the relevant
              services and permissions are approved.
            </p>

            {/* Informational Notice */}
            <div className="inline-flex items-start gap-2.5 bg-white border-[0.8px] border-[#DCD3FC] rounded-[10px] px-[14px] py-[10px] max-w-[674px] mb-5">
              <span className="pt-[1px] shrink-0">
                <Image
                  src="/healthcare-coordination-workflows/icons/hero-info.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="w-[17px] h-[17px]"
                />
              </span>
              <p className="text-[13.5px] leading-[21.6px] text-[#243B73]">
                <strong className="font-bold">
                  Informational overview only.
                </strong>{" "}
                <span className="font-normal">
                  This is not a live clinical workspace or patient care service.
                </span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-[12px] mb-5">
              <Link
                href="#workflow-explorer"
                className="inline-flex items-center gap-2 bg-[#4267D5] hover:bg-[#3658be] transition-colors text-white text-[14px] font-semibold leading-[14px] px-[22px] py-[14px] rounded-[8px] border-[0.8px] border-transparent shadow-[0px_6px_16px_0px_rgba(66,103,213,0.28)]"
              >
                Explore workflow examples
                <Image
                  src="/healthcare-coordination-workflows/icons/arrow-right-sm.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="w-[16px] h-[16px]"
                />
              </Link>
              <Link
                href="#shared-lifecycle"
                className="inline-flex items-center justify-center bg-white hover:bg-[#f7f9ff] transition-colors text-[#4267D5] text-[14px] font-semibold leading-[14px] px-[22px] py-[14px] rounded-[8px] border-[0.8px] border-[#C8D3F2]"
              >
                Understand the shared lifecycle
              </Link>
            </div>

            {/* 4 Trust Badges */}
            <div className="flex flex-wrap items-center gap-[22px] pt-[6px]">
              {TRUST_ITEMS.map((item) => (
                <div key={item.lines.join(" ")} className="flex items-center gap-2.5">
                  <span className="w-[36px] h-[36px] rounded-[10px] bg-white border border-[#E3E8F1] flex items-center justify-center shrink-0">
                    <Image
                      src={item.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="w-[16px] h-[16px]"
                    />
                  </span>
                  <span className="text-[12px] font-normal leading-[15.6px] text-[#5B6678]">
                    {item.lines[0]}
                    <br />
                    {item.lines[1]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Hero Visual Card */}
          <div className="relative w-full max-w-[578px] mx-auto lg:ml-auto lg:mr-0">
            <div
              className="relative rounded-[28px] overflow-hidden h-[420px] sm:h-[495px] w-full lg:ml-[37px] lg:w-[541px] shadow-[0px_30px_60px_0px_rgba(36,59,115,0.18)]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(220, 211, 252, 1) 0%, rgba(201, 214, 247, 1) 100%)",
              }}
            >
              <Image
                src="/healthcare-coordination-workflows/hero-workflow.webp"
                alt="Healthcare operations professionals mapping a workflow together"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 541px"
                className="object-cover"
              />
              {/* Corner tag */}
              <div className="absolute top-[14px] right-[14px] lg:right-auto lg:left-[289px] bg-[rgba(36,59,115,0.75)] backdrop-blur-sm text-white text-[11px] font-normal leading-[17.6px] px-[10px] py-[4px] rounded-full">
                Illustrative context
              </div>
            </div>

            {/* 3 Floating Status Cards */}
            {FLOAT_CARDS.map((card) => (
              <div
                key={card.title}
                className={`absolute ${card.posClass} bg-[rgba(255,255,255,0.96)] backdrop-blur-md border-[0.8px] border-[#E6E0FD] rounded-[14px] px-[14px] py-[12px] shadow-[0px_12px_30px_-10px_rgba(36,59,115,0.18)] flex items-center gap-[10px] z-20`}
              >
                <span
                  className={`w-[34px] h-[34px] rounded-[9px] ${card.bgClass} flex items-center justify-center shrink-0`}
                >
                  <Image
                    src={card.icon}
                    alt=""
                    width={17}
                    height={17}
                    className="w-[17px] h-[17px]"
                  />
                </span>
                <div>
                  <div className="text-[12.5px] font-bold leading-[20px] text-[#243B73]">
                    {card.title}
                  </div>
                  <div className="text-[12px] font-normal leading-[19.2px] text-[#273444] whitespace-nowrap">
                    {card.subtitle}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
