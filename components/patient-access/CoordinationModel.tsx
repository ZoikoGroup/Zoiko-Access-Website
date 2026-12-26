import Image from "next/image";
import { fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

const STEPS = [
  {
    number: "1",
    title: "Discover",
    description: "Find approved access information for a facility or service.",
    note: "Published, locally approved source; no entitlement",
    highlight: false,
  },
  {
    number: "2",
    title: "Choose route",
    description:
      "Understand the permitted request route and any referral condition.",
    note: "Responsible facility rules; no clinical triage",
    highlight: false,
  },
  {
    number: "3",
    title: "Send request",
    description:
      "Through a separately authorized flow, send the request to the owner.",
    note: "Originating / transport event; no booking",
    highlight: false,
  },
  {
    number: "4",
    title: "Source decides",
    description:
      "Facility validates applicable request and availability and records the outcome.",
    note: "Authoritative scheduler; confirmation only with evidence",
    highlight: true,
  },
  {
    number: "5",
    title: "Follow up",
    description: "Relay approved source-reported next steps and status.",
    note: "Responsible team; no implied care outcome",
    highlight: false,
  },
] as const;

export default function CoordinationModel() {
  return (
    <section id="coordination-model" className="scroll-mt-24">
      <NumberedSectionHeader
        number="03"
        eyebrow="Coordination model"
        title="Five steps — one source owns the booking."
        lead="This illustrative model explains what may happen through an authorized pathway. It does not represent active connections or a guaranteed visit."
      />

      {/* Legend Pills */}
      <div className="mt-7 flex flex-wrap items-center gap-2.5">
        <span
          className={`${fontPoppins} rounded-full bg-[#E8EEFC] px-3.5 py-1.5 text-[11.5px] font-semibold uppercase leading-[18.4px] tracking-[0.1em] text-[#4267D5]`}
        >
          Coordination / request path
        </span>
        <span
          className={`${fontPoppins} rounded-full bg-[#EEEAFE] px-3.5 py-1.5 text-[11.5px] font-semibold uppercase leading-[18.4px] tracking-[0.1em] text-[#7657E8]`}
        >
          Source decision
        </span>
        <span
          className={`${fontPoppins} rounded-full border border-[#E3E8F1] bg-[#F6F9FC] px-3.5 py-1.5 text-[11.5px] font-semibold uppercase leading-[18.4px] tracking-[0.1em] text-[#5B6678]`}
        >
          Follow-up
        </span>
      </div>

      {/* Amber Disclaimer Pill */}
      <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FFF5E2] px-3.5 py-1.5">
        <Image
          src="/patient-access/icon-model-warn.svg"
          alt=""
          width={15}
          height={15}
          aria-hidden="true"
        />
        <span
          className={`${fontPoppins} text-[12.5px] font-normal leading-[20px] text-[#A86A12]`}
        >
          Illustrative only. Moving a request through the pathway does not
          confirm a visit.
        </span>
      </div>

      {/* 5-Step Journey */}
      <div className="relative mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
        <div
          className="pointer-events-none absolute left-10 right-10 top-[27px] hidden h-[2px] bg-[linear-gradient(90deg,#4267D5_0%,#7657E8_100%)] lg:block"
          aria-hidden="true"
        />

        {STEPS.map((step) => (
          <div
            key={step.number}
            className="relative z-10 flex flex-col items-start"
          >
            <div
              className={`${fontPoppins} flex h-14 w-14 items-center justify-center rounded-full border-[1.6px] text-[16px] font-bold leading-[25.6px] ${
                step.highlight
                  ? "border-[#7657E8] bg-[#7657E8] text-white shadow-[0_6px_18px_rgba(118,87,232,0.3)]"
                  : "border-[#E3E8F1] bg-white text-[#4267D5]"
              }`}
            >
              {step.number}
            </div>

            <h3
              className={`${fontPoppins} pt-4 text-[16px] font-bold leading-[25.6px] tracking-[-0.02em] text-[#243B73]`}
            >
              {step.title}
            </h3>
            <p
              className={`${fontPoppins} pt-1.5 text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]`}
            >
              {step.description}
            </p>
            <p
              className={`${fontPoppins} mt-auto pt-3 text-[12px] font-normal leading-[19.2px] text-[#243B73]`}
            >
              {step.note}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
