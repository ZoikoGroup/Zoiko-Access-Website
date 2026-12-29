import Image from "next/image";
import { fontPoppins } from "@/components/find-care/fonts";
import { Eyebrow } from "./shared";

const CLAIM_ROWS = [
  {
    claim: "Educational design",
    rule: "Default: “Informational guidance only.” No proof of live services.",
  },
  {
    claim: "Study or ethics status",
    rule: "No study claim. Any later approved publication needs explicit study scope, review source and current validity — never a recruitment listing.",
  },
  {
    claim: "Operational research capability",
    rule: "No research portal or data access from this page.",
  },
  {
    claim: "Public evidence",
    rule: "Only approved public scope, source, version, reviewed date, validity and verified link.",
  },
  {
    claim: "Publication / output",
    rule: "Separate permission and disclosure review; no results, findings, sample counts or data listed.",
  },
  {
    claim: "Unknown / expired / withdrawn",
    rule: "“Current supporting evidence is not verified.” Positive claims and links are suppressed.",
  },
];

const EXCEPTION_ROWS = [
  {
    ex: "Purpose missing / changed",
    res: "Stop affected evaluation; review amendment before new use.",
    rev: "Research governance",
  },
  {
    ex: "Authority absent / expired",
    res: "No access or positive claim.",
    rev: "Legal / privacy",
  },
  {
    ex: "Ethics review unclear",
    res: "No claim of approval; seek responsible determination.",
    rev: "Ethics reviewer",
  },
  {
    ex: "Consent / representation conflict",
    res: "No presumed permission; review applicable rights and process.",
    rev: "Study organization",
  },
  {
    ex: "Data scope excessive",
    res: "Reject the request in any separate authorized service.",
    rev: "Custodian",
  },
  {
    ex: "Cross-institution conflict",
    res: "No automatic sharing or merge; reconcile approved source and scope.",
    rev: "Source custodians",
  },
  {
    ex: "Transfer restriction",
    res: "Stop affected transfer pending authorized local review.",
    rev: "Legal / privacy",
  },
  {
    ex: "Security failure / unauthorized access",
    res: "Contain the separate service, suppress affected claims and follow the approved incident plan.",
    rev: "Security / operator",
  },
  {
    ex: "Withdrawal / amendment",
    res: "Review applicable effect, rights and permissions; no automatic deletion promise.",
    rev: "Study / custodian",
  },
  {
    ex: "Output disclosure risk",
    res: "Withhold publication until authorized review.",
    rev: "Output reviewer",
  },
  {
    ex: "Evidence stale / withdrawn",
    res: "Remove positive content and link; keep educational fallback.",
    rev: "Publication owner",
  },
  {
    ex: "Contact stale / unavailable",
    res: "Hide business link; education only.",
    rev: "Partnerships / support",
  },
];

export default function PublicEvidence() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="mb-[40px]">
          <div className="mb-[16px]">
            <Eyebrow>Public evidence</Eyebrow>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[56px] items-end">
            <h2
              className={`${fontPoppins} text-[30px] sm:text-[36px] font-semibold leading-[43.2px] tracking-[-0.02em] text-[#16245A]`}
            >
              What can be verified?
            </h2>
            <p className="text-[17px] font-normal leading-[27.2px] text-[#5B6678]">
              Research authorization, collaboration status, technical
              capabilities and output publication are evaluated separately. This
              page provides educational principles, not a study registry.
            </p>
          </div>
        </div>

        {/* Claim states table */}
        <div className="mb-[20px]">
          <h3
            className={`${fontPoppins} text-[16px] font-semibold leading-[24px] text-[#16245A] mb-[10px]`}
          >
            Claim states
          </h3>
          <div className="bg-white border border-[#E3E8F2] rounded-[18px] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-[#16245A]">
                    <th className="py-[13px] px-[16px] text-[11.5px] font-semibold tracking-[0.1em] uppercase text-white w-[40%]">
                      Claim class
                    </th>
                    <th className="py-[13px] px-[16px] text-[11.5px] font-semibold tracking-[0.1em] uppercase text-white w-[60%]">
                      Public rule
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E8F2]">
                  {CLAIM_ROWS.map((row) => (
                    <tr key={row.claim}>
                      <td className="py-[13px] px-[16px] text-[14px] font-semibold leading-[22.4px] text-[#16245A] align-top">
                        {row.claim}
                      </td>
                      <td className="py-[13px] px-[16px] text-[14px] font-normal leading-[22.4px] text-[#273444] align-top">
                        {row.rule}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Collapsible Exception ownership & safe recovery */}
        <details className="group bg-white border border-[#E3E8F2] rounded-[18px] overflow-hidden mb-[22px]">
          <summary className="list-none px-[20px] py-[18px] flex items-center justify-between gap-4 cursor-pointer [&::-webkit-details-marker]:hidden">
            <span
              className={`${fontPoppins} text-[16px] font-semibold text-[#16245A]`}
            >
              Exception ownership &amp; safe recovery
            </span>
            <span
              className={`${fontPoppins} text-[22px] font-semibold leading-none text-[#7657E8] transition-transform duration-200 group-open:rotate-45`}
            >
              +
            </span>
          </summary>
          <div className="border-t border-[#E3E8F2] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-[#16245A]">
                  <th className="py-[13px] px-[16px] text-[11.5px] font-semibold tracking-[0.1em] uppercase text-white w-[36%]">
                    Exception
                  </th>
                  <th className="py-[13px] px-[16px] text-[11.5px] font-semibold tracking-[0.1em] uppercase text-white w-[46%]">
                    Response
                  </th>
                  <th className="py-[13px] px-[16px] text-[11.5px] font-semibold tracking-[0.1em] uppercase text-white w-[18%]">
                    Review
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E8F2]">
                {EXCEPTION_ROWS.map((row) => (
                  <tr key={row.ex}>
                    <td className="py-[13px] px-[16px] text-[14px] font-semibold leading-[22.4px] text-[#16245A] align-top">
                      {row.ex}
                    </td>
                    <td className="py-[13px] px-[16px] text-[14px] font-normal leading-[22.4px] text-[#273444] align-top">
                      {row.res}
                    </td>
                    <td className="py-[13px] px-[16px] text-[14px] font-normal leading-[22.4px] text-[#273444] align-top">
                      {row.rev}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>

        {/* Bottom Notice Bar */}
        <div className="bg-white border-l-[4px] border-l-[#7657E8] rounded-r-[12px] px-[18px] py-[16px] flex items-start gap-[12px] shadow-[0px_6px_20px_-8px_rgba(36,59,115,0.08)]">
          <Image
            src="/organizations-research-institutions/icons/ev-notice.svg"
            alt=""
            width={22}
            height={22}
            className="w-[22px] h-[22px] shrink-0 mt-[2px]"
          />
          <p className="text-[14.5px] font-normal leading-[23.2px] text-[#273444]">
            This page has no study or dataset cards, no study status selector,
            no authority registry and no institutional names. It does not handle
            study incidents, withdrawals, adverse-event reporting or
            emergencies.
          </p>
        </div>
      </div>
    </section>
  );
}
