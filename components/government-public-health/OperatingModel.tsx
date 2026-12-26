import { fontPoppins } from "./fonts";
import { SectionBannerHeader } from "./ui";

const STEPS = [
  {
    number: "01",
    title: "Define purpose",
    description:
      "Identify the public objective, intended population and accountable sponsor.",
    requirement: "Approved purpose statement.",
    stopText: "Stop if undefined",
    highlight: false,
  },
  {
    number: "02",
    title: "Verify authority",
    description:
      "Establish applicable legal powers, basis, jurisdiction and restrictions with authorized reviewers.",
    requirement: "Documented authority and exclusions.",
    stopText: "Unresolved → stop",
    highlight: false,
  },
  {
    number: "03",
    title: "Agree minimum data",
    description:
      "Define the least information needed, source, recipient, purpose and retention.",
    requirement: "Steward-approved scope and agreements.",
    stopText: "Reject excessive data",
    highlight: false,
  },
  {
    number: "04",
    title: "Validate safeguards",
    description:
      "Review privacy, security, accessibility and clinical risk with accountable owners.",
    requirement: "Recorded controls and review decisions.",
    stopText: "Unresolved risk → no activation",
    highlight: false,
  },
  {
    number: "05",
    title: "Approve activation",
    description:
      "Obtain explicit authorization for a defined program and limited operating scope.",
    requirement: "Signed go/no-go, readiness and release evidence.",
    stopText: "No assumed approval",
    highlight: true,
  },
] as const;

export default function OperatingModel() {
  return (
    <section
      id="operating-model"
      className={`scroll-mt-24 bg-[#F6F9FC] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SectionBannerHeader
          code="A05"
          eyebrow="Operating model"
          title="Start with the mandate, not the technology."
          lead="Five requirements for consideration; this is not a live workflow or agency approval."
          imageSrc="/government-public-health/arch-operating-model.webp"
          imageAlt="Mandate-first operating model"
        />

        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#E3E8F1] bg-white md:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, index) => (
            <div
              key={step.number}
              className={`relative flex flex-col justify-between border-b border-[#E3E8F1] px-[22px] py-7 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0 ${
                step.highlight
                  ? "bg-[linear-gradient(180deg,#F4F1FF_0%,#FFFFFF_100%)]"
                  : "bg-white"
              }`}
            >
              {/* Diamond step divider on desktop */}
              {index < STEPS.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 top-11 z-10 hidden h-6 w-6 rotate-45 border-r border-t border-[#E3E8F1] bg-white lg:block"
                />
              ) : null}

              <div>
                <p className="bg-[linear-gradient(180deg,#C7B8FF_0%,#EEEAFE_100%)] bg-clip-text text-[56px] font-extrabold leading-none text-transparent">
                  {step.number}
                </p>
                <h3 className="mt-3 text-[17px] font-bold leading-[28.05px] tracking-[-0.02em] text-[#243B73]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[22.27px] text-[#5B6678]">
                  {step.description}
                </p>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="rounded-[10px] bg-[#F6F9FC] p-2.5">
                  <p className="text-[12.5px] leading-[20.63px] text-[#273444]">
                    {step.requirement}
                  </p>
                </div>

                <div>
                  <span className="inline-block rounded-[6px] bg-[#FDECEB] px-2 py-1 text-[11.5px] font-bold leading-[18.98px] text-[#B93A34]">
                    {step.stopText}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
