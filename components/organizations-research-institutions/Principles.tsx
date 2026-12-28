import Image from "next/image";
import { fontPoppins } from "@/components/find-care/fonts";
import { Eyebrow } from "./shared";

const PRINCIPLES = [
  {
    num: "01",
    title: "Ethics",
    desc: "Establish independent ethical review where applicable, with documented scope and conditions.",
    evidence:
      "Appropriate reviewer and study-specific determination; no implied committee approval.",
    icon: "/organizations-research-institutions/icons/prin-1.svg",
  },
  {
    num: "02",
    title: "Lawful use",
    desc: "Establish the applicable authority and permitted purpose for any data use.",
    evidence:
      "Approved legal basis, scope, jurisdiction and restrictions; consent not presumed.",
    icon: "/organizations-research-institutions/icons/prin-2.svg",
  },
  {
    num: "03",
    title: "Participant protection",
    desc: "Consider rights, safety, representation, safeguarding and appropriate communication.",
    evidence:
      "Study-specific protections and responsible channels; no consent capture here.",
    icon: "/organizations-research-institutions/icons/prin-3.svg",
  },
  {
    num: "04",
    title: "Source stewardship",
    desc: "Keep source-data accountability and authorized use with the responsible institutions.",
    evidence:
      "Source owner and custodian agreements, minimum scope and review.",
    icon: "/organizations-research-institutions/icons/prin-4.svg",
  },
];

export default function Principles() {
  return (
    <section className="w-full bg-[#F6F9FC] py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="mb-[40px]">
          <div className="mb-[16px]">
            <Eyebrow>Guiding principles</Eyebrow>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[56px] items-end">
            <h2
              className={`${fontPoppins} text-[30px] sm:text-[36px] font-semibold leading-[43.2px] tracking-[-0.02em] text-[#16245A]`}
            >
              Four requirements before data can be considered
            </h2>
            <p className="text-[17px] font-normal leading-[27.2px] text-[#5B6678]">
              Each requirement must be evaluated under the applicable study and
              institution-specific arrangements. No compliance or ethics
              approval is represented here.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px] mb-[24px]">
          {PRINCIPLES.map((item) => (
            <article
              key={item.num}
              className="relative bg-white border border-[#E3E8F2] rounded-[22px] px-[24px] py-[28px] shadow-[0px_10px_20px_0px_rgba(0,0,0,0.06)] flex flex-col overflow-hidden"
            >
              {/* Ghost Number */}
              <span
                aria-hidden="true"
                className={`${fontPoppins} absolute top-[6px] right-[18px] text-[70px] font-bold leading-[70px] text-[#F1EDFD] select-none pointer-events-none`}
              >
                {item.num}
              </span>

              {/* Icon Badge */}
              <div
                className="relative z-10 w-[54px] h-[54px] rounded-[16px] flex items-center justify-center shrink-0 mb-[16px]"
                style={{
                  background:
                    "linear-gradient(140deg, rgba(118, 87, 232, 1) 0%, rgba(66, 103, 213, 1) 100%)",
                }}
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px] brightness-0 invert"
                />
              </div>

              <h3
                className={`${fontPoppins} relative z-10 text-[19px] font-semibold leading-[25.65px] text-[#16245A] mb-[8px]`}
              >
                {item.title}
              </h3>

              <p className="relative z-10 text-[14.5px] font-normal leading-[23.2px] text-[#273444] mb-[14px] flex-1">
                {item.desc}
              </p>

              <div className="relative z-10 pt-[12px] border-t border-dashed border-[#E3E8F2]">
                <div className="text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#7657E8] mb-1">
                  Separate evidence
                </div>
                <p className="text-[13px] font-normal leading-[20.8px] text-[#5B6678]">
                  {item.evidence}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Independence Dark Callout */}
        <div className="bg-[#16245A] rounded-[18px] px-[26px] py-[22px] flex flex-col sm:flex-row sm:items-center gap-[18px]">
          <div className="w-[52px] h-[52px] rounded-[14px] bg-[#7657E8]/40 flex items-center justify-center shrink-0">
            <Image
              src="/organizations-research-institutions/icons/prin-indep.svg"
              alt=""
              width={22}
              height={22}
              className="w-[22px] h-[22px] brightness-0 invert"
            />
          </div>
          <div className="min-w-0">
            <div className="text-[13px] font-semibold tracking-[0.14em] uppercase text-white mb-1">
              Independence
            </div>
            <p className="text-[16px] font-normal leading-[25.6px] text-[#D6DDF2]">
              A positive ethics decision does not itself establish lawful
              authority, consent, custodian approval, data entitlement, security
              readiness or an operational program.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
