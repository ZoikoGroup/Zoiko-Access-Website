import Image from "next/image";

const PILLS = [
  "Provider-owned decisions",
  "Source-linked information",
  "Locally governed services",
];

export default function DirectAnswerSection() {
  return (
    <section className="w-full bg-white py-[64px] md:py-[80px]">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex items-center gap-2.5 mb-5">
          <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
          <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
            Direct answer
          </span>
        </div>

        {/* Two Separate Cards with Gap matching Figma */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-stretch">
          {/* Left White Card */}
          <div className="bg-white rounded-[18px] border border-[#E3E8F1] shadow-[0px_14px_34px_-18px_rgba(36,59,115,0.14)] p-8 lg:px-[36px] lg:py-[36px] flex flex-col justify-center min-w-0">
            <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-4">
              What is institutional coordination?
            </h2>
            <p className="text-[15.5px] font-normal leading-[25.6px] text-[#273444] mb-6 xl:whitespace-nowrap">
              Institutional coordination is the organization of authorized
              handoffs and next steps between
              <br className="hidden lg:inline" /> healthcare teams. Zoiko Access
              is designed to make those steps easier to understand and track
              where
              <br className="hidden lg:inline" /> approved; it does not replace
              the provider, clinical judgment or the source record.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {PILLS.map((label, i) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 bg-[#F5F2FF] border border-[#E6E0FD] rounded-full px-[14px] py-[6px] text-[12px] font-semibold leading-[19.2px] text-[#7657E8]"
                >
                  <Image
                    src={`/institutional-coordination/icons/hero-trust-${i + 1}.svg`}
                    alt=""
                    width={13}
                    height={13}
                    className="w-[13px] h-[13px]"
                  />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Right Dark Navy Card */}
          <div
            className="rounded-[18px] p-8 lg:p-[34px] text-white flex flex-col justify-center shadow-[0px_14px_34px_-12px_rgba(36,59,115,0.28)]"
            style={{
              background:
                "linear-gradient(160deg, rgba(36, 59, 115, 1) 0%, rgba(52, 48, 122, 1) 100%)",
            }}
          >
            <div className="inline-flex self-start items-center px-[12px] py-[4px] rounded-full bg-white/10 border border-white/15 mb-4">
              <span className="text-[12px] font-semibold leading-[19.2px] text-white">
                P0 · Information only
              </span>
            </div>
            <h3 className="text-[18px] font-semibold leading-[24.3px] tracking-[-0.02em] text-white mb-2.5">
              What this page does
            </h3>
            <p className="text-[14.5px] font-normal leading-[23.2px] text-[#D6DBF0] xl:whitespace-nowrap">
              Explains a proposed coordination model
              <br className="hidden lg:inline" /> for institutions. No
              operational integration,
              <br className="hidden lg:inline" /> provider enrollment, referral
              intake or
              <br className="hidden lg:inline" /> patient-data collection
              happens here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
