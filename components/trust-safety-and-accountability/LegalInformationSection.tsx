import Image from "next/image";
import { EyebrowLine, TRUST_HEADING_ACCENT } from "./shared";

const DOCS = [
  {
    icon: "/trust-safety-and-accountability/icons/leg-1.svg",
    title: "Privacy policy",
    desc: "No current applicable privacy notice has been verified for this context.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/leg-2.svg",
    title: "Legal notices",
    desc: "No current applicable legal notice has been verified.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/leg-3.svg",
    title: "Terms of use",
    desc: "Shown once the exact destination and scope are approved.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/leg-4.svg",
    title: "Accessibility statement",
    desc: "Shown only if independently verified.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/leg-5.svg",
    title: "Privacy rights channel",
    desc: "Shown only as an independently verified route for the correct organization.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/leg-6.svg",
    title: "Complaint / authority",
    desc: "Shown only when the exact authority and scope are established.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/leg-7.svg",
    title: "Cookie preferences",
    desc: "Separate approved controls and notice — not healthcare consent or a rights request.",
  },
];

export default function LegalInformationSection() {
  return (
    <section id="legal" className="pb-[90px] lg:pb-[110px] scroll-mt-[90px]">
      <EyebrowLine>Legal information</EyebrowLine>
      <h2 className="mt-[12px] max-w-[900px] font-[family-name:var(--font-poppins)] text-[34px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.04] tracking-[-0.04em] text-[#14183A]">
        Find the applicable{" "}
        <span style={TRUST_HEADING_ACCENT}>legal information</span>
      </h2>
      <p className="mt-[16px] max-w-[780px] text-[16px] lg:text-[17.5px] leading-[28px] text-[#5A6080]">
        Legal documents depend on the responsible organization, service and
        applicable context.
        <br className="hidden xl:inline" /> Educational guidance is not a
        substitute for a formal notice.
      </p>

      <div className="mt-[34px] grid grid-cols-1 md:grid-cols-2 gap-[10px]">
        {DOCS.map((doc) => (
          <div
            key={doc.title}
            className="flex items-center gap-[14px] rounded-[20px] border border-white bg-white px-[20px] py-[16px]"
          >
            <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#F3F2EE]">
              <Image
                src={doc.icon}
                alt=""
                width={22}
                height={22}
                unoptimized
                className="h-[22px] w-[22px]"
              />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-[family-name:var(--font-poppins)] text-[15.5px] font-semibold leading-[23px] text-[#14183A]">
                {doc.title}
              </h3>
              <p className="text-[13.5px] leading-[22px] text-[#4A5068]">
                {doc.desc}
              </p>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-[8px] bg-[#F3F2EE] px-[9px] py-[5px] text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#6A7088]">
              Not verified
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
