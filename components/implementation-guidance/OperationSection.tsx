import { BlueprintCorners, MARKER_UNDERLINE, SectionCodeBadge } from "./shared";

const OPS_ITEMS = [
  {
    code: "OP-01",
    title: "Monitoring",
    body: "Named owners, expected indicators, failure thresholds and alert handling; no public SLA claim.",
  },
  {
    code: "OP-02",
    title: "Support",
    body: "Responsible teams, authorized channels, availability scope and continuity.",
  },
  {
    code: "OP-03",
    title: "Change control",
    body: "Versioned proposal, impact assessment, approval, test and release decision.",
  },
  {
    code: "OP-04",
    title: "Credential lifecycle",
    body: "Authorized issuance, custody, rotation and revocation in a separate secured environment.",
  },
  {
    code: "OP-05",
    title: "Correction & reconciliation",
    body: "Authoritative source version, downstream update and unresolved-outcome review.",
  },
  {
    code: "OP-06",
    title: "Scope expiry",
    body: "Review authority and release record; prevent positive claims or actions when invalid.",
  },
  {
    code: "OP-07",
    title: "Withdrawal or exit",
    body: "Stop affected exchange, preserve audit evidence, reconcile and apply approved continuity steps.",
  },
  {
    code: "OP-08",
    title: "Review",
    body: "Reassess at an approved interval or after material change, incident, new market or scope.",
  },
];

export default function OperationSection() {
  return (
    <section
      id="operation"
      className="w-full bg-white py-[50px] scroll-mt-[80px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[608px_1fr] gap-[20px] lg:gap-[40px] items-end">
          <div>
            <SectionCodeBadge code="A10" label="Controlled operation" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              Keep the connection <br className="hidden sm:inline" />
              <span style={MARKER_UNDERLINE}>accountable after release</span>
            </h2>
          </div>
          <p className="max-w-none lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            Operation is limited to the authorized scope and current validity.
            Changes or
            <br className="hidden lg:block" /> failures can require suspension
            and reassessment.
          </p>
        </div>

        <div className="mt-[34px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px]">
          {OPS_ITEMS.map((item) => (
            <article
              key={item.code}
              className="relative flex flex-col gap-[6px] rounded-[14px] border border-[#CFDAF5] bg-white p-[20px]"
            >
              <BlueprintCorners />
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold text-[#1D4ED8]">
                {item.code}
              </span>
              <h3 className="pt-[2px] font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[23px] text-[#0E1A3D]">
                {item.title}
              </h3>
              <p className="text-[13.5px] leading-[21.6px] text-[#44506B]">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-[14px] font-[family-name:var(--font-jetbrains-mono)] text-[12.5px] font-medium text-[#6B7690]">
          {"//"} design guidance only — actual monitoring, support and incident
          processes need separate evidence and authorization.
        </p>
      </div>
    </section>
  );
}
