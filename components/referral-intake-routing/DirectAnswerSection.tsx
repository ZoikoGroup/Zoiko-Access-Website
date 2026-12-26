import Image from "next/image";

const CHAIN_STEPS = [
  { title: "Delivered", subtitle: "Transport event" },
  { title: "Received", subtitle: "Intake recognized" },
  { title: "Accepted", subtitle: "Professional decision" },
  { title: "Booked", subtitle: "Scheduler confirms" },
];

export default function DirectAnswerSection() {
  return (
    <section
      id="overview"
      className="w-full bg-white py-[56px] md:py-[68px]"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] xl:grid-cols-[396px_1fr] gap-8 lg:gap-[64px] items-start">
          {/* Left Column: Eyebrow + Heading */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] whitespace-nowrap">
                R02 · DIRECT ANSWER
              </span>
              <span className="h-[1px] flex-1 max-w-[72px] bg-[#E3E8F1]" />
            </div>
            <h2 className="text-[30px] md:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73]">
              What is referral
              <br />
              intake and routing?
            </h2>
          </div>

          {/* Right Column: Copy + Connected ≠ Strip + Amber Notice */}
          <div>
            <div className="text-[18px] md:text-[20px] font-normal leading-[1.68] text-[#243B73] max-w-[835px] mb-7">
              <p className="mb-1.5">
                Referral intake is the receiving service&apos;s process for
                recognizing and handling an
                <br className="hidden xl:inline" /> authorized referral. Routing
                helps a permitted referral reach an intended and
                <br className="hidden xl:inline" /> verified destination.
              </p>
              <p>
                Technical delivery does not prove that the service logged the
                referral, a clinician
                <br className="hidden xl:inline" />{" "}
                <span className="inline-block bg-[#EBE5FF] px-1 -mx-1">
                  reviewed it or an appointment was arranged.
                </span>
              </p>
            </div>

            {/* Single Connected 4-Column ≠ Distinction Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E3E8F1] rounded-[16px] bg-white mb-6">
              {CHAIN_STEPS.map((step, i) => (
                <div
                  key={step.title}
                  className={`relative px-[22px] py-[20px] flex flex-col justify-center ${
                    i > 0
                      ? "border-t sm:border-t-0 lg:border-l border-[#E3E8F1]"
                      : ""
                  }`}
                >
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:flex items-center justify-center w-[24px] h-[24px] rounded-full bg-[#7657E8] text-white text-[13px] font-bold leading-none absolute -left-[12px] top-1/2 -translate-y-1/2 z-10 shadow-[0_2px_6px_rgba(118,87,232,0.28)]"
                    >
                      ≠
                    </span>
                  )}
                  <div className="text-[15px] font-bold leading-[22px] text-[#243B73] mb-0.5">
                    {step.title}
                  </div>
                  <div className="text-[13px] font-normal leading-[19px] text-[#5B6678]">
                    {step.subtitle}
                  </div>
                </div>
              ))}
            </div>

            {/* Amber Patient/Caregiver Advisory Bar */}
            <div className="bg-[#FFF7E6] border-l-[4px] border-l-[#D97706] rounded-r-[12px] px-[20px] py-[16px] flex items-start gap-3">
              <Image
                src="/referral-intake-routing/icons/direct-lock.svg"
                alt=""
                width={18}
                height={18}
                className="w-[18px] h-[18px] mt-[3px] shrink-0"
              />
              <p className="text-[14px] leading-[22.4px] text-[#243B73]">
                <strong className="font-bold">
                  For patients and caregivers:
                </strong>{" "}
                <span className="font-normal text-[#273444]">
                  for questions about an actual referral, use your responsible
                  care
                  <br className="hidden xl:inline" /> provider&apos;s approved
                  channel. For emergencies, use local emergency services.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
