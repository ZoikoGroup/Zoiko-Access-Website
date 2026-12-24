import Image from "next/image";
import type { ReactNode } from "react";
import { INFO_CATEGORIES } from "./data";

const INFO_DESC_LINES: Record<string, ReactNode> = {
  Destination: (
    <>
      Intended verified facility or service
      <br className="hidden xl:inline" /> identity.
    </>
  ),
  "Reason / category": (
    <>
      Purpose described by the referring
      <br className="hidden xl:inline" /> professional.
    </>
  ),
  "Initiating authority": (
    <>
      Responsible sender and scoped
      <br className="hidden xl:inline" /> permission.
    </>
  ),
  "Lawful basis / permissions": (
    <>
      Appropriate purpose and applicable
      <br className="hidden xl:inline" /> legal basis under approved process.
    </>
  ),
  "Relevant clinical context": (
    <>
      Only material needed for the purpose,
      <br className="hidden xl:inline" /> under approved rules.
    </>
  ),
  "Source reference": (
    <>
      Reference used in authorized
      <br className="hidden xl:inline" /> systems for traceability.
    </>
  ),
  "Attachments where necessary": (
    <>
      Permitted supplemental material
      <br className="hidden xl:inline" /> required by the receiving process.
    </>
  ),
  "No public data entry": (
    <>
      Do not enter any information on this
      <br className="hidden xl:inline" /> page. These are explanations, not a
      <br className="hidden xl:inline" /> form.
    </>
  ),
};

const INFO_NOTE_LINES: Record<string, ReactNode> = {
  Destination: (
    <>
      Approved directory; no public lookup of
      <br className="hidden xl:inline" /> recipients.
    </>
  ),
  "Reason / category": (
    <>
      Sender clinical authority; no free text
      <br className="hidden xl:inline" /> field.
    </>
  ),
  "Initiating authority": (
    <>
      Verified in authorized service; no identity
      <br className="hidden xl:inline" /> proof here.
    </>
  ),
  "Lawful basis / permissions": "No checkbox grants access.",
  "Relevant clinical context": "No public symptoms or record text.",
  "Source reference": "Source-owned; no identifiers shown.",
  "Attachments where necessary": "Private channel; no file picker or uploads.",
};

export default function InformationCategoriesSection() {
  return (
    <section
      id="information"
      className="w-full border-t border-[#E3E8F1] py-[56px] md:py-[68px]"
      style={{
        background:
          "linear-gradient(105deg, #F4F1FE 0%, #F8F6FE 48%, #FFFFFF 100%)",
      }}
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] xl:grid-cols-[490px_1fr] gap-10 lg:gap-[64px] items-start">
          {/* Left Column: Eyebrow + Heading + Subtitle + Illustration */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] whitespace-nowrap">
                R05 · INFORMATION CATEGORIES
              </span>
              <span className="h-[1px] flex-1 max-w-[72px] bg-[#DCD3FC]" />
            </div>
            <h2 className="text-[30px] md:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-4 xl:whitespace-nowrap">
              What information may a
              <br className="hidden xl:inline" /> referral need?
            </h2>
            <p className="text-[15px] font-normal leading-[24.8px] text-[#5B6678] max-w-[470px] mb-10 xl:whitespace-nowrap">
              Authorized participants share information only within an approved
              <br className="hidden xl:inline" /> purpose and scope. Actual
              requirements are determined by the
              <br className="hidden xl:inline" /> responsible service and
              applicable local rules.
            </p>
            <div className="flex justify-center lg:justify-start lg:pl-4">
              <Image
                src="/referral-intake-routing/icons/info-header.svg"
                alt="Minimum necessary referral information illustration"
                width={320}
                height={195}
                className="w-full max-w-[300px] h-auto"
              />
            </div>
          </div>

          {/* Right Column: Clean 2-Column Borderless List with Dividers */}
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {INFO_CATEGORIES.map((item, idx) => {
              const isRightCol = idx % 2 === 1;
              return (
                <div
                  key={item.title}
                  className={`flex items-start gap-4 py-[22px] border-b border-[#E3E8F1] ${
                    isRightCol
                      ? "sm:pl-8 sm:border-l sm:border-l-[#E3E8F1]"
                      : "sm:pr-8"
                  }`}
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={18}
                    height={18}
                    className="w-[18px] h-[18px] mt-[3px] shrink-0"
                  />
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <h3 className="text-[16px] font-bold leading-[24px] tracking-[-0.02em] text-[#243B73]">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]">
                      {INFO_DESC_LINES[item.title] ?? item.description}
                    </p>
                    {item.note && (
                      <p className="text-[12.5px] font-normal leading-[19px] text-[#A86A12] pt-0.5">
                        {INFO_NOTE_LINES[item.title] ?? item.note}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
