import { BLUEPRINT_BG, MARKER_UNDERLINE, SectionCodeBadge } from "./shared";

const SCENARIOS = [
  {
    id: "V01",
    kind: "BEHAVIOR",
    neg: false,
    title: "Valid scoped message",
    body: "Permitted transfer; receipt distinct from review.",
    ev: "evidence: Source/receiver state record",
  },
  {
    id: "V02",
    kind: "NEGATIVE",
    neg: true,
    title: "Wrong actor or org",
    body: "Deny; no data transfer.",
    ev: "evidence: Policy decision and safe error",
  },
  {
    id: "V03",
    kind: "NEGATIVE",
    neg: true,
    title: "Expired authority",
    body: "Deny; no stale positive status.",
    ev: "evidence: Expiry and deny evidence",
  },
  {
    id: "V04",
    kind: "NEGATIVE",
    neg: true,
    title: "Invalid schema / unknown unit",
    body: "Reject or quarantine; no silent transformation.",
    ev: "evidence: Validation and owner review",
  },
  {
    id: "V05",
    kind: "NEGATIVE",
    neg: true,
    title: "Ambiguous identity",
    body: "Stop; accountable review; no automatic merge.",
    ev: "evidence: Match exception",
  },
  {
    id: "V06",
    kind: "BEHAVIOR",
    neg: false,
    title: "Duplicate / replay",
    body: "No repeated business or clinical action.",
    ev: "evidence: Idempotency/replay result",
  },
  {
    id: "V07",
    kind: "BEHAVIOR",
    neg: false,
    title: "Timeout / unknown",
    body: "No false success; reconcile authoritative result.",
    ev: "evidence: Correlation and recovery",
  },
  {
    id: "V08",
    kind: "BEHAVIOR",
    neg: false,
    title: "Unavailable source",
    body: "Safe pending or unavailable; no fabricated record.",
    ev: "evidence: Source error and escalation",
  },
  {
    id: "V09",
    kind: "BEHAVIOR",
    neg: false,
    title: "Corrected result",
    body: "Preserve lineage; authorized downstream correction.",
    ev: "evidence: Version and receipt evidence",
  },
  {
    id: "V10",
    kind: "BEHAVIOR",
    neg: false,
    title: "Message delivered",
    body: "No implied clinical acceptance, appointment or dispensing.",
    ev: "evidence: Technical vs business state",
  },
  {
    id: "V11",
    kind: "NEGATIVE",
    neg: true,
    title: "Restricted data",
    body: "Exclude or reject out-of-scope fields.",
    ev: "evidence: Minimization/deny evidence",
  },
  {
    id: "V12",
    kind: "NEGATIVE",
    neg: true,
    title: "Revocation / suspension",
    body: "Block subsequent exchange; preserve approved evidence.",
    ev: "evidence: Revocation and continuity record",
  },
];

export default function ValidationMatrixSection() {
  return (
    <section className="w-full py-[50px]" style={BLUEPRINT_BG}>
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[608px_1fr] gap-[20px] lg:gap-[40px] items-end">
          <div>
            <SectionCodeBadge code="A13" label="Validation matrix" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              Synthetic scenarios, <br className="hidden sm:inline" />
              <span style={MARKER_UNDERLINE}>positive and negative</span>
            </h2>
          </div>
          <p className="max-w-none lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            Illustrative cases only — not executed tests or proof that any
            integration is safe
            <br className="hidden lg:block" /> or ready.
          </p>
        </div>

        <div className="mt-[34px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px]">
          {SCENARIOS.map((sc) => (
            <article
              key={sc.id}
              className={`relative flex flex-col gap-[8px] rounded-[14px] border p-[20px] ${
                sc.neg
                  ? "border-[#F6C1AC] bg-[#FFF9F6]"
                  : "border-[#CFDAF5] bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-[8px]">
                <span
                  className={`font-[family-name:var(--font-jetbrains-mono)] text-[13px] font-bold ${
                    sc.neg ? "text-[#B2461C]" : "text-[#1D4ED8]"
                  }`}
                >
                  {sc.id}
                </span>
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10.5px] font-semibold tracking-[0.04em] text-[#6B7690]">
                  {sc.kind}
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-poppins)] text-[15.5px] font-semibold leading-[22px] text-[#0E1A3D]">
                {sc.title}
              </h3>
              <p className="text-[13.5px] leading-[21.6px] text-[#44506B]">
                {sc.body}
              </p>
              <div className="mt-auto pt-[10px]">
                <p
                  className={`border-t pt-[8px] font-[family-name:var(--font-jetbrains-mono)] text-[11.5px] font-medium text-[#6B7690] ${
                    sc.neg ? "border-[#F5DFD6]" : "border-[#E6ECF9]"
                  }`}
                >
                  {sc.ev}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
