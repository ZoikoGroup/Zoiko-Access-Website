import Image from "next/image";
import { EyebrowLine, TRUST_HEADING_ACCENT } from "./shared";

const TIMELINE = [
  {
    title: "Prepared",
    body: "Scoped message prepared at source; not sent.",
    ring: "border-[#8264FC]",
  },
  {
    title: "Sent",
    body: "Sender dispatch recorded; no proof of recipient receipt.",
    ring: "border-[#8264FC]",
  },
  {
    title: "Delivered",
    body: "Transport acknowledgement; no proof a responsible person reviewed it.",
    ring: "border-[#8264FC]",
  },
  {
    title: "Acknowledged",
    body: "Accountable recipient confirmed receipt; not acceptance or clinical judgment.",
    ring: "border-[#8264FC]",
  },
  {
    title: "Reviewed / decision",
    body: "Responsible clinician or organization recorded review or a specific decision; not automatic completion.",
    ring: "border-[#8264FC]",
  },
  {
    title: "Action completed",
    body: "Responsible source confirms the required next action actually occurred.",
    ring: "border-[#8264FC]",
  },
  {
    title: "Unknown / conflicting",
    body: "Outcome cannot be established; the responsible owner must reconcile.",
    ring: "border-[#D89A2B]",
  },
  {
    title: "Correction / withdrawal",
    body: "Authoritative revision or withdrawal recorded and downstream effects reconciled.",
    ring: "border-[#7657E8]",
  },
];

const EXAMPLES = [
  {
    icon: "/trust-safety-and-accountability/icons/hand-1.svg",
    title: "Appointment request",
    before: "A submitted or held request ",
    after: " a provider-confirmed booking.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/hand-2.svg",
    title: "Referral transmission",
    before: "Receipt ",
    after: " clinical acceptance or scheduling.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/hand-3.svg",
    title: "Diagnostic result",
    before: "Delivery ",
    after: " clinician review or interpretation.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/hand-4.svg",
    title: "Prescription routing",
    before: "Receipt ",
    after: " pharmacist acceptance or dispensing.",
  },
];

export default function HandoffStatesSection() {
  return (
    <section
      id="handoff-states"
      className="pb-[90px] lg:pb-[110px] scroll-mt-[90px]"
    >
      <EyebrowLine>Handoff states</EyebrowLine>
      <h2 className="mt-[12px] max-w-[900px] font-[family-name:var(--font-poppins)] text-[34px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.04] tracking-[-0.04em] text-[#14183A]">
        A status is only as meaningful{" "}
        <span style={TRUST_HEADING_ACCENT}>as its evidence</span>
      </h2>
      <p className="mt-[16px] max-w-[700px] text-[16px] lg:text-[17.5px] leading-[28px] text-[#5A6080]">
        A technical message, confirmed receipt, clinical decision and completed
        action are separate events.
      </p>

      <div className="mt-[34px] grid grid-cols-1 lg:grid-cols-[561fr_459fr] gap-[24px] items-start">
        <div>
          <div className="relative pl-[34px]">
            <span
              aria-hidden="true"
              className="absolute left-[11px] top-[14px] bottom-[22px] w-[2px]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(217, 211, 199, 1) 0%, rgba(20, 168, 137, 1) 100%)",
              }}
            />
            <ol className="flex flex-col gap-[10px]">
              {TIMELINE.map((step) => (
                <li
                  key={step.title}
                  className="relative rounded-[18px] border border-[#EAE6DC] bg-white px-[18px] py-[14px]"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] top-[18px] h-[18px] w-[18px] rounded-full border-[2.4px] bg-white ${step.ring}`}
                  />
                  <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[24px] text-[#14183A]">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-[25.6px] text-[#4A5068]">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <p className="pt-[10px] text-[13px] leading-[20.8px] text-[#8A90A8]">
            Educational definitions — no status tracker exists on this page.
          </p>
        </div>

        <div className="flex flex-col gap-[12px]">
          {EXAMPLES.map((ex) => (
            <div
              key={ex.title}
              className="rounded-[22px] bg-[#14183A] px-[22px] py-[20px]"
            >
              <div className="flex items-center gap-[10px]">
                <Image
                  src={ex.icon}
                  alt=""
                  width={20}
                  height={22}
                  unoptimized
                  className="h-[22px] w-[20px] shrink-0"
                />
                <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[24px] text-white">
                  {ex.title}
                </h3>
              </div>
              <p className="mt-[6px] text-[14.5px] leading-[23.2px] text-[#C9CDE6]">
                {ex.before}
                <strong className="font-semibold text-white">is not</strong>
                {ex.after}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
