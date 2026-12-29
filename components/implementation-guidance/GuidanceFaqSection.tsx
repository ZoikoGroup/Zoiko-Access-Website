import { BLUEPRINT_BG, MARKER_UNDERLINE, SectionCodeBadge } from "./shared";

const FAQS = [
  {
    qCode: "Q01",
    q: "What is implementation guidance?",
    a: (
      <>
        An educational guide to the decisions and evidence a scoped healthcare
        <br className="hidden lg:block" /> integration would require.
      </>
    ),
    defaultOpen: true,
  },
  {
    qCode: "Q02",
    q: "Does this activate an integration?",
    a: (
      <>
        No. Actual integrations require separate authorized scope, test and
        release
        <br className="hidden lg:block" /> approvals.
      </>
    ),
    defaultOpen: true,
  },
  {
    qCode: "Q03",
    q: "How long will implementation take?",
    a: "There is no standard duration. Timing depends on scope, participating organizations, evidence and decisions.",
    defaultOpen: false,
  },
  {
    qCode: "Q04",
    q: "Which standards are supported?",
    a: "Each interface needs an agreed version/profile. This guide does not publish a supported-standard list.",
    defaultOpen: false,
  },
  {
    qCode: "Q05",
    q: "Can we get a sandbox or API key here?",
    a: "No. Documentation and test access, if verified, belong to separately authorized routes.",
    defaultOpen: false,
  },
  {
    qCode: "Q06",
    q: "Can real patient records be used to test?",
    a: "This guide requires approved synthetic evaluation data. Any other use needs separate authorization; do not share patient records here.",
    defaultOpen: false,
  },
  {
    qCode: "Q07",
    q: "Who owns the clinical record?",
    a: "The responsible source organization remains authoritative for its records; a connector does not assume clinical ownership.",
    defaultOpen: false,
  },
  {
    qCode: "Q08",
    q: "Does a delivered message mean care happened?",
    a: "No. Transport, receipt, review, acceptance and completed action are distinct.",
    defaultOpen: false,
  },
  {
    qCode: "Q09",
    q: "Does passing tests mean production is ready?",
    a: "No. Clinical, privacy/legal, security, technical, operational and scoped release decisions remain separate.",
    defaultOpen: false,
  },
  {
    qCode: "Q10",
    q: "What if a connection fails?",
    a: "Use the approved stop, reconcile, escalation and continuity processes with responsible owners; do not assume completion.",
    defaultOpen: false,
  },
  {
    qCode: "Q11",
    q: "How can our team discuss implementation?",
    a: "Review readiness first; use the verified institutional enquiry route only if published and staffed.",
    defaultOpen: false,
  },
];

export default function GuidanceFaqSection() {
  return (
    <section className="w-full py-[50px]" style={BLUEPRINT_BG}>
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[640px_1fr] gap-[20px] lg:gap-[60px] items-end">
          <div>
            <SectionCodeBadge code="A18" label="FAQ" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              Answers, <span style={MARKER_UNDERLINE}>first</span>
            </h2>
          </div>
          <p className="lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            Every answer is written out on the page.
          </p>
        </div>

        <div className="mt-[34px] grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[16px] border border-[#CFDAF5] bg-white">
          {FAQS.map((item, idx) => (
            <details
              key={item.qCode}
              open={item.defaultOpen}
              className={`group border-[#CFDAF5] ${
                idx === FAQS.length - 1 ? "border-b-0" : "border-b"
              } ${idx % 2 === 0 ? "lg:border-r" : ""}`}
            >
              <summary className="flex cursor-pointer list-none items-center gap-[14px] px-[22px] py-[18px] [&::-webkit-details-marker]:hidden">
                <span className="shrink-0 font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold text-[#1D4ED8]">
                  {item.qCode}
                </span>
                <span className="flex-1 font-[family-name:var(--font-poppins)] text-[15.5px] font-semibold leading-[22px] text-[#0E1A3D]">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className="shrink-0 font-[family-name:var(--font-jetbrains-mono)] text-[18px] font-semibold leading-none text-[#1D4ED8]"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <div className="px-[22px] pb-[18px] pl-[56px]">
                <p className="text-[14.5px] leading-[23.2px] text-[#44506B]">
                  {item.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
