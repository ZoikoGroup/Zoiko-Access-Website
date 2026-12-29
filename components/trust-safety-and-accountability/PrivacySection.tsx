import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, EyebrowLine, TRUST_HEADING_ACCENT } from "./shared";

const PRIVACY_ITEMS = [
  {
    icon: "/trust-safety-and-accountability/icons/priv-1.svg",
    title: "Identity",
    body: "Knowing who a person or system is does not establish which information it may access.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/priv-2.svg",
    title: "Role",
    body: "Patient, caregiver, clinician, employer, payer and partner roles differ; role alone is not authorization.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/priv-3.svg",
    title: "Purpose and scope",
    body: "Any permitted use needs a defined action, purpose and information scope, with authority and validity.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/priv-4.svg",
    title: "Source records",
    body: "A provider or responsible institution may remain authoritative for its own records. This page is not a record viewer.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/priv-5.svg",
    title: "Representative authority",
    body: "A family or caregiver relationship alone does not confer access; separate verification may be required.",
  },
  {
    icon: "/trust-safety-and-accountability/icons/priv-6.svg",
    title: "Choices and rights",
    body: "Rights depend on the responsible organization and rules. Withdrawing permission is not automatic deletion.",
  },
];

export default function PrivacySection() {
  return (
    <section id="privacy" className="pb-[90px] lg:pb-[110px] scroll-mt-[90px]">
      <EyebrowLine>Privacy</EyebrowLine>
      <h2 className="mt-[12px] max-w-[900px] font-[family-name:var(--font-poppins)] text-[34px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.04] tracking-[-0.04em] text-[#14183A]">
        Access depends on verified authority,{" "}
        <span style={TRUST_HEADING_ACCENT}>not affiliation</span>
      </h2>
      <p className="mt-[16px] max-w-[700px] text-[16px] lg:text-[17.5px] leading-[28px] text-[#5A6080]">
        The applicable notice, responsible organization and approved purpose
        determine what information may be used.
      </p>

      <div className="mt-[34px] grid grid-cols-1 lg:grid-cols-[408px_1fr] gap-[24px] items-stretch">
        <div
          className="relative min-h-[340px] lg:min-h-[495px] overflow-hidden rounded-[30px]"
          style={{
            background:
              "linear-gradient(150deg, rgba(118, 87, 232, 1) 0%, rgba(20, 24, 58, 1) 100%)",
          }}
        >
          <Image
            src="/trust-safety-and-accountability/ts-privacy-portrait.webp"
            alt="A clinician talking with a patient about their information"
            fill
            sizes="(max-width: 1024px) 100vw, 408px"
            className="object-cover"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
          {PRIVACY_ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-[8px] rounded-[22px] border border-[#EAE6DC] bg-white p-[20px]"
            >
              <div className="flex items-center gap-[10px]">
                <Image
                  src={item.icon}
                  alt=""
                  width={20}
                  height={22}
                  unoptimized
                  className="h-[22px] w-[20px] shrink-0"
                />
                <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[24px] text-[#14183A]">
                  {item.title}
                </h3>
              </div>
              <p className="text-[14px] leading-[25.6px] text-[#4A5068]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-[20px] rounded-[22px] bg-[#F1EEFC] px-[22px] py-[18px]">
        <p className="text-[14.5px] leading-[23.2px] text-[#3A2E7A]">
          Privacy and permissions guidance is educational — not a formal privacy
          notice, consent form or rights request.
        </p>
        <Link
          href="/privacy-permissions"
          className="mt-[10px] inline-flex items-center gap-[8px] text-[14.5px] font-semibold leading-[23.2px] text-[#3A2E7A] underline hover:opacity-80 transition-opacity"
        >
          Understand privacy and permissions
          <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}
