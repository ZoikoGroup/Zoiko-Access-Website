import Image from "next/image";
import { GRADIENT_TEXT_LIGHT, PillEyebrow } from "./shared";

const ITEMS = [
  {
    icon: "/privacy-permissions/icons/ctx-1.svg",
    title: "Care-location preference",
    desc: "Helps select general information about a place.",
    not: "Not eligibility, consent or residency",
  },
  {
    icon: "/privacy-permissions/icons/ctx-2.svg",
    title: "Language",
    desc: "Changes the language of the content.",
    not: "Not your identity, location or rights",
  },
  {
    icon: "/privacy-permissions/icons/ctx-3.svg",
    title: "Account region",
    desc: "Where a separately authorized account is governed.",
    not: "Not set by this public preference",
  },
  {
    icon: "/privacy-permissions/icons/ctx-4.svg",
    title: "Applicable jurisdiction",
    desc: "Specific rules set by the responsible organization and authorized review.",
    not: "Not decided by country selection",
  },
  {
    icon: "/privacy-permissions/icons/ctx-5.svg",
    title: "Data residency",
    desc: "Where data is stored under applicable arrangements.",
    not: "This setting doesn’t move data",
  },
];

export default function WhereYouAre() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[704px_1fr] gap-5 lg:gap-[60px] items-end mb-[44px]">
          <div>
            <div className="mb-[16px]">
              <PillEyebrow>Context</PillEyebrow>
            </div>
            <h2 className="font-[family-name:var(--font-poppins)] text-[32px] sm:text-[40px] lg:text-[44px] font-semibold leading-[1.1] lg:leading-[48.4px] tracking-[-0.025em] text-[#16245A]">
              A location choice does not
              <br className="hidden lg:inline" /> establish{" "}
              <span style={GRADIENT_TEXT_LIGHT}>consent or access</span>
            </h2>
          </div>
          <p className="max-w-[576px] lg:justify-self-end text-[17.5px] font-normal leading-[28px] text-[#5B6678] lg:pb-[2px]">
            Optional country context can help identify published information,
            but
            <br className="hidden xl:inline" /> it cannot determine your legal
            rights or identity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[14px]">
          {ITEMS.map((item) => (
            <article
              key={item.title}
              className="bg-white border border-[#ECE7FB] rounded-[24px] p-[22px] lg:min-h-[256px] flex flex-col gap-[10px]"
            >
              <span
                className="w-[46px] h-[46px] rounded-[14px] flex items-center justify-center shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(238, 233, 253, 1) 0%, rgba(227, 237, 255, 1) 100%)",
                }}
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="w-[22px] h-[22px]"
                />
              </span>
              <h3 className="font-[family-name:var(--font-poppins)] text-[16.5px] font-semibold leading-[22px] text-[#16245A]">
                {item.title}
              </h3>
              <p className="text-[14px] font-normal leading-[22.4px] text-[#273444] flex-1">
                {item.desc}
              </p>
              <div className="mt-auto flex items-start gap-[6px] pt-2 min-h-[40px]">
                <Image
                  src="/privacy-permissions/icons/ctx-cross.svg"
                  alt=""
                  width={15}
                  height={15}
                  unoptimized
                  className="w-[15px] h-[15px] shrink-0 mt-[3px]"
                />
                <span className="text-[12.5px] font-semibold leading-[20px] text-[#B3412F]">
                  {item.not}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="pt-[18px] flex items-center gap-[8px]">
          <Image
            src="/privacy-permissions/icons/ctx-info.svg"
            alt=""
            width={18}
            height={22}
            unoptimized
            className="w-[18px] h-[22px] shrink-0"
          />
          <p className="text-[13.5px] font-normal leading-[21px] text-[#5B6678]">
            Actual applicable law and controller responsibilities need
            independent validation; this page doesn’t decide them.
          </p>
        </div>
      </div>
    </section>
  );
}
