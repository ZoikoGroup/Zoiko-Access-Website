import Image from "next/image";
import Link from "next/link";

const TRUST_ITEMS = [
  {
    icon: "/institutional-coordination/icons/hero-trust-1.svg",
    label: "Provider-owned decisions",
  },
  {
    icon: "/institutional-coordination/icons/hero-trust-2.svg",
    label: "Source-linked information",
  },
  {
    icon: "/institutional-coordination/icons/hero-trust-3.svg",
    label: "Locally governed services",
  },
];

const FLOAT_CARDS = [
  {
    icon: "/institutional-coordination/icons/hero-float-1.svg",
    title: "Handoff transmitted",
    subtitle: "Not yet a receiving decision",
    posClass: "top-[16px] left-[16px] lg:top-[190.5px] lg:left-[-16px]",
  },
  {
    icon: "/institutional-coordination/icons/hero-float-2.svg",
    title: "Decision owner",
    subtitle: "Receiving qualified team",
    posClass: "top-[96px] left-[16px] lg:top-[287.5px] lg:left-[47px]",
  },
  {
    icon: "/institutional-coordination/icons/hero-float-3.svg",
    title: "Source of record",
    subtitle: "Stays with each organization",
    posClass: "bottom-[16px] left-[16px] lg:bottom-auto lg:top-[385.5px] lg:left-[-16px]",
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
      <div className="relative z-10 mx-auto max-w-[1320px] px-6 pt-[56px] pb-[80px] min-h-[727px] flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_582px] gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="flex flex-col">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-5">
              <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
              <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
                Hospitals &amp; Clinics / Institutional Coordination
              </span>
            </div>

            {/* Heading 1 */}
            <h1 className="text-[38px] sm:text-[46px] lg:text-[52px] font-bold leading-[1.08] lg:leading-[56.16px] tracking-[-0.02em] text-[#243B73] max-w-[660px]">
              Coordinate the next step{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(66, 103, 213, 1) 0%, rgba(118, 87, 232, 1) 100%)",
                }}
              >
                across healthcare organizations.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-[22px] mb-[20px] text-[17px] font-normal leading-[27.2px] text-[#5B6678] xl:whitespace-nowrap">
              Zoiko Access is designed to help authorized healthcare
              organizations
              <br className="hidden lg:inline" /> understand and coordinate
              patient access, referrals and care transitions,
              <br className="hidden lg:inline" /> while clinical decisions and
              source records stay with the responsible
              <br className="hidden lg:inline" /> teams.
            </p>

            {/* Informational Overview Box */}
            <div className="inline-flex items-start gap-2.5 bg-white border-[0.8px] border-[#DCD3FC] rounded-[10px] px-[14px] py-[10px] max-w-[630px] mb-6">
              <span className="pt-[1px] shrink-0">
                <Image
                  src="/institutional-coordination/icons/hero-info.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="w-[17px] h-[17px]"
                />
              </span>
              <p className="text-[13.5px] leading-[21.6px] text-[#243B73]">
                <strong className="font-bold">Informational overview.</strong>{" "}
                <span className="font-normal">
                  Operational services depend on local authorization and
                  approved integrations.
                </span>
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-[12px] mb-3.5">
              <Link
                href="#coordination-workflows"
                className="inline-flex items-center gap-2 bg-[#4267D5] hover:bg-[#3658be] transition-colors text-white text-[14px] font-semibold leading-[14px] px-[22px] py-[14px] rounded-[8px] border-[0.8px] border-transparent shadow-[0px_6px_16px_0px_rgba(66,103,213,0.28)]"
              >
                Explore coordination workflows
                <Image
                  src="/institutional-coordination/icons/arrow-right-sm.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="w-[16px] h-[16px]"
                />
              </Link>
              <Link
                href="#institutional-evaluation"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#f7f9ff] transition-colors text-[#4267D5] text-[14px] font-semibold leading-[14px] px-[22px] py-[14px] rounded-[8px] border-[0.8px] border-[#C8D3F2]"
              >
                Review institutional evaluation
              </Link>
            </div>

            {/* Micro disclaimer */}
            <div className="flex items-center gap-2 text-[13px] font-normal leading-[20.8px] text-[#5B6678] mb-5">
              <Image
                src="/institutional-coordination/icons/hero-btn-icon.svg"
                alt=""
                width={15}
                height={15}
                className="w-[15px] h-[15px] shrink-0"
              />
              <span>
                Not a patient care, referral submission or emergency service.
              </span>
            </div>

            {/* 3 Trust Items */}
            <div className="flex flex-wrap lg:flex-nowrap items-center gap-[18px] pt-[6px]">
              {TRUST_ITEMS.map((item) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <span className="w-[36px] h-[36px] rounded-[10px] bg-white border border-[#E3E8F1] flex items-center justify-center shrink-0">
                    <Image
                      src={item.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="w-[16px] h-[16px]"
                    />
                  </span>
                  <span className="text-[12px] font-normal leading-[15.6px] text-[#5B6678] whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Hero Visual Card */}
          <div className="relative w-full max-w-[582px] mx-auto lg:mx-0">
            <div
              className="relative rounded-[28px] overflow-hidden h-[420px] sm:h-[495px] w-full shadow-[0px_30px_60px_0px_rgba(36,59,115,0.18)]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(220, 211, 252, 1) 0%, rgba(201, 214, 247, 1) 100%)",
              }}
            >
              <Image
                src="/institutional-coordination/hero-meeting.webp"
                alt="Healthcare operations professionals collaborating in an institutional meeting"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 582px"
                className="object-cover"
              />
              {/* Illustrative context tag */}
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
                <span className="w-[34px] h-[34px] rounded-[9px] bg-[#EEEAFE] flex items-center justify-center shrink-0">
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
