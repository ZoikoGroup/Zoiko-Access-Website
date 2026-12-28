import Image from "next/image";
import { EyebrowPill, SECTION_ACCENT_GRADIENT, StatusDotPill } from "./shared";

const CAPABILITIES = [
  {
    icon: "/healthcare-api-interoperability-principles/icons/cap-1.svg",
    bg: "bg-[#E9FBF4]",
    title: "Electronic health records",
    body: "Encounters, orders and clinical record references.",
  },
  {
    icon: "/healthcare-api-interoperability-principles/icons/cap-2.svg",
    bg: "bg-[#F1EFFF]",
    title: "Laboratory",
    body: "Orders, results and correction notifications.",
  },
  {
    icon: "/healthcare-api-interoperability-principles/icons/cap-3.svg",
    bg: "bg-[#EAF4FF]",
    title: "Imaging",
    body: "Study references, orders and reports.",
  },
  {
    icon: "/healthcare-api-interoperability-principles/icons/cap-4.svg",
    bg: "bg-[#FFF4EA]",
    title: "Pharmacy",
    body: "Prescription routing and dispensing-status messages.",
  },
  {
    icon: "/healthcare-api-interoperability-principles/icons/cap-5.svg",
    bg: "bg-[#FDEFF6]",
    title: "Payer",
    body: "Eligibility, authorization, claims and remittance.",
  },
  {
    icon: "/healthcare-api-interoperability-principles/icons/cap-6.svg",
    bg: "bg-[#EEF7E9]",
    title: "Scheduling",
    body: "Requests, holds, confirmations and cancellations.",
  },
];

export default function CapabilityFamiliesConnect() {
  return (
    <section className="w-full bg-[#FAFBFD] py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <EyebrowPill label="Capabilities" />
          <h2 className="mt-[18px] font-[family-name:var(--font-poppins)] text-[36px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.04em] text-[#16213E]">
            Connect systems{" "}
            <span style={SECTION_ACCENT_GRADIENT}>responsibly</span>
          </h2>
          <p className="mt-[14px] text-[16.5px] leading-[26.4px] text-[#4C5672]">
            Example categories for technical discovery. Detailed subtopics
            appear here only
            <br /> once published.
          </p>
        </div>

        <div className="mt-[40px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[18px]">
          {CAPABILITIES.map((cap) => (
            <article
              key={cap.title}
              className={`relative flex min-h-[250px] flex-col rounded-[32px] p-[26px] ${cap.bg}`}
            >
              <span className="absolute right-[24px] top-[24px] text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#6B7490]">
                Example
              </span>
              <span className="flex h-[60px] w-[60px] items-center justify-center rounded-[20px] bg-white shadow-[0px_10px_20px_0px_rgba(22,33,62,0.06)]">
                <Image
                  src={cap.icon}
                  alt=""
                  width={28}
                  height={28}
                  unoptimized
                  className="h-[28px] w-[28px]"
                />
              </span>
              <h3 className="mt-[18px] font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-[26px] text-[#16213E]">
                {cap.title}
              </h3>
              <p className="mt-[6px] text-[14.5px] leading-[23.2px] text-[#4C5672]">
                {cap.body}
              </p>
              <div className="mt-auto pt-[18px]">
                <StatusDotPill label="Subtopic not yet published" white />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
