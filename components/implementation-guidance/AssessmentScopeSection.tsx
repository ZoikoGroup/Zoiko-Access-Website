import { BlueprintCorners, MARKER_UNDERLINE, SectionCodeBadge } from "./shared";

const SHEET_01 = [
  {
    key: "Problem and outcome",
    val: "Documented coordination problem, workflow owner, intended outcome and affected population — no patient details.",
  },
  {
    key: "Participants",
    val: "Identified source, receiver, sponsor and accountable organizations.",
  },
  {
    key: "Market and service",
    val: "Scope and applicable requirements reviewed; no market inferred from country preference.",
  },
  {
    key: "Feasibility",
    val: "Initial technical, operational and clinical constraints; alternatives and stop conditions.",
  },
  {
    key: "Decision owner",
    val: "Sponsor confirms mandate and purpose before scoped design.",
    highlight: false,
  },
];

const SHEET_02 = [
  {
    key: "Data and purpose",
    val: "Exact necessary categories, direction, reason, permitted action and exclusions.",
  },
  {
    key: "Authority",
    val: "Responsible organizations, source custodian and individual or representative authority as applicable.",
  },
  {
    key: "Security and legal",
    val: "Applicable legal and privacy roles, agreements, retention, hosting, access and obligations.",
  },
  {
    key: "Operational roles",
    val: "Named clinical, technical, data and operational owners; escalation responsibilities.",
  },
  {
    key: "Exit gate",
    val: "Authorized owners sign scope or return it for review — no data exchange before approval.",
    highlight: true,
  },
];

function SheetCard({
  code,
  title,
  rows,
}: {
  code: string;
  title: string;
  rows: { key: string; val: string; highlight?: boolean }[];
}) {
  return (
    <div className="relative overflow-hidden rounded-[14px] border border-[#CFDAF5] bg-white">
      <BlueprintCorners />
      <div className="flex items-center gap-[12px] border-b border-[#CFDAF5] px-[22px] py-[18px]">
        <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold text-[#1D4ED8]">
          {code}
        </span>
        <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold text-[#0E1A3D]">
          {title}
        </h3>
      </div>
      <dl className="divide-y divide-dashed divide-[#D9E2F6]">
        {rows.map((row) => (
          <div
            key={row.key}
            className={`grid grid-cols-1 sm:grid-cols-[220px_1fr] ${
              row.highlight ? "bg-[#FFF7F3]" : ""
            }`}
          >
            <dt className="px-[22px] pt-[14px] sm:py-[14px] font-[family-name:var(--font-jetbrains-mono)] text-[12.5px] font-semibold text-[#0B2A6F]">
              {row.key}
            </dt>
            <dd
              className={`px-[22px] pb-[14px] sm:py-[14px] text-[14.5px] leading-[23.2px] ${
                row.highlight ? "font-medium text-[#8E3414]" : "text-[#44506B]"
              }`}
            >
              {row.val}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function AssessmentScopeSection() {
  return (
    <section id="assessment" className="w-full bg-white py-[50px] scroll-mt-[80px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[640px_1fr] gap-[20px] lg:gap-[60px] items-end">
          <div>
            <SectionCodeBadge code="A06" label="Assessment & scope" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              Establish the purpose <br className="hidden sm:inline" />
              <span style={MARKER_UNDERLINE}>before connecting systems</span>
            </h2>
          </div>
          <p className="max-w-[560px] lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            Two sets of artifacts come before any interface design.
          </p>
        </div>

        <div className="mt-[34px] grid grid-cols-1 lg:grid-cols-2 gap-[20px] items-start">
          <SheetCard code="SHEET 01" title="Assessment" rows={SHEET_01} />
          <SheetCard
            code="SHEET 02"
            title="Scope and agreements"
            rows={SHEET_02}
          />
        </div>
      </div>
    </section>
  );
}
