import Image from "next/image";
import { EyebrowPill, SECTION_ACCENT_GRADIENT } from "./shared";

const PROVENANCE_FIELDS = [
  { term: "Source authority", val: "[responsible source]" },
  { term: "Version", val: "[v#]" },
  { term: "Authored", val: "[date/time]" },
  { term: "Effective", val: "[date/time]" },
  { term: "Correction", val: "[none · corrected]" },
  { term: "Recipient", val: "[responsible receiver]" },
];

const DIMENSIONS = [
  { icon: "/healthcare-api-interoperability-principles/icons/auth-1.svg", label: "Actor" },
  { icon: "/healthcare-api-interoperability-principles/icons/auth-2.svg", label: "Organization" },
  { icon: "/healthcare-api-interoperability-principles/icons/auth-3.svg", label: "Purpose" },
  { icon: "/healthcare-api-interoperability-principles/icons/auth-4.svg", label: "Data" },
  { icon: "/healthcare-api-interoperability-principles/icons/auth-5.svg", label: "Location" },
];

export default function EvidenceProvenanceSource() {
  return (
    <section className="w-full bg-[#FAFBFD] py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
          <EyebrowPill label="Provenance & authorization" />
          <h2 className="mt-[18px] font-[family-name:var(--font-poppins)] text-[36px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.04em] text-[#16213E]">
            Know where information{" "}
            <span style={SECTION_ACCENT_GRADIENT}>comes from</span>
          </h2>
        </div>

        <div className="mt-[40px] grid grid-cols-1 lg:grid-cols-2 gap-[24px]">
          <article className="flex flex-col rounded-[36px] border border-[#E6EAF2] bg-white p-[28px] sm:p-[34px] shadow-[0px_20px_50px_0px_rgba(22,33,62,0.06)]">
            <h3 className="font-[family-name:var(--font-poppins)] text-[26px] font-semibold leading-[32px] text-[#16213E]">
              Provenance
            </h3>
            <p className="mt-[8px] text-[15px] leading-[24px] text-[#4C5672]">
              Conceptual metadata that keeps the responsible source
              identifiable. No real
              <br className="hidden lg:block" /> record or live schema.
            </p>

            <div
              className="relative mt-[22px] rounded-[24px] p-[20px]"
              style={{
                backgroundImage:
                  "linear-gradient(160deg, rgba(247, 251, 255, 1) 0%, rgba(241, 239, 255, 1) 100%)",
              }}
            >
              <span className="absolute right-[16px] top-[16px] rounded-[8px] bg-white px-[9px] py-[5px] text-[10px] font-bold uppercase tracking-[0.14em] text-[#4338CA]">
                Illustrative
              </span>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-[10px] pt-[24px] sm:pt-[20px]">
                {PROVENANCE_FIELDS.map((field) => (
                  <div
                    key={field.term}
                    className="rounded-[14px] bg-white/80 px-[14px] py-[10px]"
                  >
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#7A83A0]">
                      {field.term}
                    </dt>
                    <dd className="mt-[2px] font-mono text-[13.5px] font-medium text-[#16213E]">
                      {field.val}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>

          <article className="flex flex-col rounded-[36px] border border-[#E6EAF2] bg-white p-[28px] sm:p-[34px] shadow-[0px_20px_50px_0px_rgba(22,33,62,0.06)]">
            <h3 className="font-[family-name:var(--font-poppins)] text-[26px] font-semibold leading-[32px] text-[#16213E]">
              Authorization
            </h3>
            <p className="mt-[8px] text-[15px] leading-[24px] text-[#4C5672]">
              Each decision is scoped by five dimensions.
            </p>

            <div className="mt-[20px] flex flex-wrap gap-[8px]">
              {DIMENSIONS.map((dim) => (
                <span
                  key={dim.label}
                  className="inline-flex h-[42px] items-center gap-[8px] rounded-full bg-[#E9FBF4] px-[16px] text-[14px] font-semibold text-[#0B7F63]"
                >
                  <Image
                    src={dim.icon}
                    alt=""
                    width={17}
                    height={17}
                    unoptimized
                    className="h-[17px] w-[17px]"
                  />
                  <span>{dim.label}</span>
                </span>
              ))}
            </div>

            <div className="mt-[22px] grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
              <div className="rounded-[20px] bg-[#EAF4FF] p-[18px]">
                <h4 className="text-[14.5px] font-semibold text-[#16213E]">
                  Patient &amp; caregiver decisions
                </h4>
                <p className="mt-[6px] text-[13.5px] leading-[21.6px] text-[#4C5672]">
                  Choices made by or for a person, through an authorized route.
                </p>
              </div>
              <div className="rounded-[20px] bg-[#F1EFFF] p-[18px]">
                <h4 className="text-[14.5px] font-semibold text-[#16213E]">
                  Organizational policy decisions
                </h4>
                <p className="mt-[6px] text-[13.5px] leading-[21.6px] text-[#4C5672]">
                  Rules set by responsible
                  <br className="hidden sm:block" /> organizations. Kept
                  separate.
                </p>
              </div>
            </div>

            <div className="mt-[12px] flex items-start gap-[12px] rounded-[18px] bg-[#FFF1EE] px-[18px] py-[16px]">
              <Image
                src="/healthcare-api-interoperability-principles/icons/auth-warn.svg"
                alt=""
                width={22}
                height={22}
                unoptimized
                className="mt-[2px] h-[22px] w-[22px] shrink-0"
              />
              <p className="text-[14px] leading-[22.4px] text-[#7E2A1D]">
                Clinical and legal responsibility remains with authorized
                organizations and professionals.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
