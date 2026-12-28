import Image from "next/image";
import { EyebrowLine, TRUST_HEADING_ACCENT } from "./shared";

const ROLES = [
  {
    icon: "/trust-safety-and-accountability/icons/resp-1.svg",
    title: "Patient / caregiver",
    body: "Explore information and use an authorized pathway where available. A relationship alone does not grant record access.",
    highlight: false,
  },
  {
    icon: "/trust-safety-and-accountability/icons/resp-2.svg",
    title: "Clinical professional",
    body: "Makes clinical judgments within their role and authority; a digital acknowledgement does not establish clinical review.",
    highlight: false,
  },
  {
    icon: "/trust-safety-and-accountability/icons/resp-3.svg",
    title: "Healthcare organization",
    body: "Owns its operational decisions and source records where applicable; corrects and escalates through approved processes.",
    highlight: false,
  },
  {
    icon: "/trust-safety-and-accountability/icons/resp-4.svg",
    title: "Zoiko Access",
    body: "Designed for coordination of approved steps; does not replace the responsible provider or determine care.",
    highlight: true,
  },
  {
    icon: "/trust-safety-and-accountability/icons/resp-5.svg",
    title: "Payer / employer / partner",
    body: "Responsibilities remain limited to approved purpose and role; funding or affiliation is not record permission.",
    highlight: false,
  },
];

export default function ResponsibilitySection() {
  return (
    <section
      id="responsibility"
      className="pb-[90px] lg:pb-[110px] scroll-mt-[90px]"
    >
      <EyebrowLine>Responsibility</EyebrowLine>
      <h2 className="mt-[12px] max-w-[900px] font-[family-name:var(--font-poppins)] text-[34px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.04] tracking-[-0.04em] text-[#14183A]">
        Responsibility stays with{" "}
        <span style={TRUST_HEADING_ACCENT}>the right organization</span>
      </h2>
      <p className="mt-[16px] max-w-[700px] text-[16px] lg:text-[17.5px] leading-[28px] text-[#5A6080]">
        A coordination pathway does not transfer clinical authority or ownership
        of source information.
      </p>

      <div className="mt-[34px] rounded-[32px] border border-[#EAE6DC] bg-white p-[18px] sm:p-[28px] overflow-x-auto">
        <Image
          src="/trust-safety-and-accountability/icons/resp-diagram.svg"
          alt="Diagram showing Patient or authorized representative, Zoiko Access coordination layer, and Responsible health organization"
          width={987}
          height={333}
          unoptimized
          className="w-full min-w-[640px] h-auto"
        />
      </div>

      <div className="mt-[20px] flex flex-col gap-[10px]">
        {ROLES.map((role) => (
          <div
            key={role.title}
            className={`grid grid-cols-1 md:grid-cols-[260px_1fr] gap-[12px] md:gap-[24px] items-center rounded-[22px] border px-[22px] sm:px-[24px] py-[20px] ${
              role.highlight ? "border-[#C9EADF]" : "border-[#EAE6DC] bg-white"
            }`}
            style={
              role.highlight
                ? {
                    backgroundImage:
                      "linear-gradient(90deg, rgba(234, 247, 243, 1) 0%, rgba(255, 255, 255, 1) 100%)",
                  }
                : undefined
            }
          >
            <div className="flex items-center gap-[12px]">
              <span
                className={`flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[22px] ${
                  role.highlight ? "bg-[#8264FC]" : "bg-[#14183A]"
                }`}
              >
                <Image
                  src={role.icon}
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                  className="h-[20px] w-[20px]"
                />
              </span>
              <h3 className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold leading-[24px] text-[#14183A]">
                {role.title}
              </h3>
            </div>
            <p className="text-[15px] leading-[24px] text-[#4A5068]">
              {role.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
