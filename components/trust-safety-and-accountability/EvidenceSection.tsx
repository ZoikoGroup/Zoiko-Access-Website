import { EyebrowLine, TRUST_HEADING_ACCENT } from "./shared";

const ROWS = [
  {
    label: "Editorial guidance",
    desc: "Approved owner, revision, reviewed date and route; labelled “Informational guidance.”",
    accent: null,
  },
  {
    label: "Service availability",
    desc: "Exact capability, organization/service scope, market, owner, valid dates and release decision.",
    accent: null,
  },
  {
    label: "Formal assurance",
    desc: "Precise control or claim, entity, scope, approved evidence reference and validity; never implies wider certification.",
    accent: null,
  },
  {
    label: "Legal notice",
    desc: "Responsible organization, service scope, jurisdiction, version and valid publication route.",
    accent: null,
  },
  {
    label: "Help / reporting channel",
    desc: "Exact purpose, responsible recipient, verified destination, availability scope and review date.",
    accent: null,
  },
  {
    label: "Unknown",
    desc: "No valid evidence for this context. No positive status, and no implied absence of all services or rights.",
    accent: "#A0A6BA",
  },
  {
    label: "Stale / withdrawn",
    desc: "“This information is not currently verified.” The action is removed; education remains.",
    accent: "#D89A2B",
  },
  {
    label: "Conflicting",
    desc: "“Current status could not be verified.” The more favorable claim is never chosen.",
    accent: "#E0553E",
  },
];

export default function EvidenceSection() {
  return (
    <section id="evidence" className="pb-[90px] lg:pb-[110px] scroll-mt-[90px]">
      <EyebrowLine>Evidence</EyebrowLine>
      <h2 className="mt-[12px] max-w-[900px] font-[family-name:var(--font-poppins)] text-[34px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.04] tracking-[-0.04em] text-[#14183A]">
        Understand{" "}
        <span style={TRUST_HEADING_ACCENT}>what has been verified</span>
      </h2>
      <p className="mt-[16px] max-w-[760px] text-[16px] lg:text-[17.5px] leading-[28px] text-[#5A6080]">
        Information is trustworthy when its origin, scope and review status are
        clear. A published
        <br className="hidden xl:inline" /> principle does not prove a control,
        partner or service is operational.
      </p>

      <div className="mt-[34px] flex flex-col gap-[10px]">
        {ROWS.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 md:grid-cols-[240px_1fr] bg-white"
          >
            <div
              className="rounded-t-[20px] md:rounded-l-[20px] md:rounded-tr-none border border-white border-r-0 px-[22px] py-[18px] font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[24px] text-[#14183A]"
              style={
                row.accent
                  ? {
                      borderLeftWidth: "4px",
                      borderLeftColor: row.accent,
                      borderTopColor: row.accent,
                      borderBottomColor: row.accent,
                    }
                  : undefined
              }
            >
              {row.label}
            </div>
            <div className="rounded-b-[20px] md:rounded-r-[20px] md:rounded-bl-none border border-white border-l-0 px-[22px] pb-[18px] md:py-[18px] text-[14.5px] leading-[23.2px] text-[#4A5068]">
              {row.desc}
            </div>
          </div>
        ))}
      </div>

      <p className="pt-[12px] text-[13.5px] leading-[21.6px] text-[#8A90A8]">
        No aggregated trust score, uptime figure or incident dashboard is shown.
      </p>
    </section>
  );
}
