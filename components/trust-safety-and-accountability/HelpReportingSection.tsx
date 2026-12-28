import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, EyebrowLine, TRUST_HEADING_ACCENT } from "./shared";

const ROUTES = [
  {
    icon: "/trust-safety-and-accountability/icons/help-1.svg",
    title: "Clinical or care concern",
    body: "Contact the responsible care provider using its established channels. No universal provider contact is assumed.",
    linkLabel: null,
    href: null,
  },
  {
    icon: "/trust-safety-and-accountability/icons/help-2.svg",
    title: "General website help",
    body: "Guidance only, unless live support is separately verified.",
    linkLabel: "Explore the Help Center",
    href: "/help-center",
  },
  {
    icon: "/trust-safety-and-accountability/icons/help-3.svg",
    title: "Privacy concern or data rights",
    body: "Understand privacy and permissions. The exact rights channel appears only when independently approved.",
    linkLabel: "Understand privacy and permissions",
    href: "/privacy-permissions",
  },
  {
    icon: "/trust-safety-and-accountability/icons/help-4.svg",
    title: "Security concern",
    body: "A verified security reporting route for the responsible organization is not yet published. Never include credentials, patient details or exploit payloads.",
    linkLabel: null,
    href: null,
  },
  {
    icon: "/trust-safety-and-accountability/icons/help-5.svg",
    title: "Accessibility assistance",
    body: "A verified accessibility assistance route is not yet published. General guidance is available on this page.",
    linkLabel: null,
    href: null,
  },
  {
    icon: "/trust-safety-and-accountability/icons/help-6.svg",
    title: "Formal complaint",
    body: "Only the responsible organization’s approved complaint route will be shown. No generic regulator or cross-jurisdiction substitution.",
    linkLabel: null,
    href: null,
  },
];

export default function HelpReportingSection() {
  return (
    <section id="help" className="pb-[90px] lg:pb-[110px] scroll-mt-[90px]">
      <EyebrowLine>Help &amp; reporting</EyebrowLine>
      <h2 className="mt-[12px] max-w-[900px] font-[family-name:var(--font-poppins)] text-[34px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.04] tracking-[-0.04em] text-[#14183A]">
        Find the right help or{" "}
        <span style={TRUST_HEADING_ACCENT}>reporting route</span>
      </h2>
      <p className="mt-[16px] max-w-[760px] text-[16px] lg:text-[17.5px] leading-[28px] text-[#5A6080]">
        Choose the topic you need. This overview does not collect reports,
        medical questions,
        <br className="hidden xl:inline" /> identity documents, credentials or
        patient information.
      </p>

      <div className="mt-[34px] flex flex-col gap-[14px]">
        {/* Urgent Banner */}
        <article className="flex flex-col sm:flex-row sm:items-center gap-[20px] rounded-[26px] border border-[#F5CFC5] bg-[#FFF0EC] p-[24px]">
          <span className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[16px] bg-[#E0553E]">
            <Image
              src="/trust-safety-and-accountability/icons/help-urgent.svg"
              alt=""
              width={22}
              height={22}
              unoptimized
              className="h-[22px] w-[22px]"
            />
          </span>
          <div>
            <h3 className="font-[family-name:var(--font-poppins)] text-[18px] font-semibold leading-[26px] text-[#7E2A1D]">
              Urgent medical help
            </h3>
            <p className="mt-[2px] text-[14.5px] leading-[23.2px] text-[#7E2A1D]">
              Use emergency or urgent-care services appropriate to your
              location. This page cannot assess urgency or provide medical
              advice.
            </p>
          </div>
        </article>

        {/* 6 Route Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[14px]">
          {ROUTES.map((item) => (
            <article
              key={item.title}
              className="flex flex-col gap-[10px] rounded-[24px] border border-white bg-white p-[24px]"
            >
              <span className="flex h-[50px] w-[50px] items-center justify-center rounded-[16px] bg-[#EAF7F3]">
                <Image
                  src={item.icon}
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="h-[22px] w-[22px]"
                />
              </span>
              <h3 className="font-[family-name:var(--font-poppins)] text-[18px] font-semibold leading-[26px] text-[#14183A]">
                {item.title}
              </h3>
              <p className="text-[14.5px] leading-[23.2px] text-[#4A5068]">
                {item.body}
              </p>
              <div className="mt-auto pt-[6px]">
                {item.href && item.linkLabel ? (
                  <Link
                    href={item.href}
                    className="inline-flex w-fit items-center gap-[8px] border-b-[1.6px] border-[#8264FC] pb-[6px] text-[16px] font-semibold leading-[25.6px] text-[#14183A] hover:opacity-80 transition-opacity"
                  >
                    {item.linkLabel}
                    <ArrowIcon />
                  </Link>
                ) : (
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#A0A6BA]">
                    Route not yet verified
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-[14px] flex items-start gap-[12px] rounded-[20px] bg-[#14183A] px-[22px] py-[18px]">
        <Image
          src="/trust-safety-and-accountability/icons/help-lock.svg"
          alt=""
          width={22}
          height={22}
          unoptimized
          className="mt-[2px] h-[22px] w-[22px] shrink-0"
        />
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.1em] leading-[19.2px] text-[#7FE3C9]">
            No report intake
          </p>
          <p className="text-[14.5px] leading-[23.2px] text-[#E1E4F4]">
            No form, text field, upload, chat triage, symptom checker, login
            requirement or marketing gate on this page.
          </p>
        </div>
      </div>
    </section>
  );
}
