import {
  BLUEPRINT_BG,
  BlueprintCorners,
  MARKER_UNDERLINE,
  SectionCodeBadge,
} from "./shared";

const ROWS = [
  {
    key: "Interface profile",
    val: "Exact standard, version and profile if agreed — no assumed FHIR/HL7 support.",
  },
  {
    key: "Message contract",
    val: "Permitted resource or field set, units, required/optional values, direction and validation rules.",
  },
  {
    key: "Identity mapping",
    val: "Source identifier, matching rules, ambiguous-match handling and no automatic merge.",
  },
  {
    key: "Authorization",
    val: "Specific actor, organization, purpose, action, data, scope and validity.",
  },
  {
    key: "Provenance",
    val: "Origin, author/effective time, version, correction and responsible receiver.",
  },
  {
    key: "State semantics",
    val: "Sent, delivered, received, reviewed, accepted, actioned and unknown modeled separately.",
  },
  {
    key: "Failure behavior",
    val: "Invalid schema, denied scope, timeout, duplicate, replay, correction, outage and recovery.",
  },
  {
    key: "Version & change",
    val: "Version control, compatibility, review, migration, deprecation and rollback.",
  },
  {
    key: "GATE",
    val: "Source, receiver, technical and review owners accept the contract and synthetic test plan.",
    highlight: true,
  },
];

export default function InterfaceDesignSection() {
  return (
    <section
      id="interface-design"
      className="w-full py-[50px] scroll-mt-[80px]"
      style={BLUEPRINT_BG}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[608px_1fr] gap-[20px] lg:gap-[40px] items-end">
          <div>
            <SectionCodeBadge code="A07" label="Interface design" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              <span style={MARKER_UNDERLINE}>
                Define a versioned technical
                <br className="hidden sm:block" /> contract
              </span>
            </h2>
          </div>
          <p className="max-w-none lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            Each connection needs a reviewed specification for its particular
            source,
            <br className="hidden lg:block" /> receiver, purpose and approved
            data.
          </p>
        </div>

        <div className="relative mt-[34px] overflow-hidden rounded-[14px] border border-[#CFDAF5] bg-white">
          <BlueprintCorners />
          <div className="flex items-center gap-[12px] border-b border-[#CFDAF5] px-[22px] py-[18px]">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold text-[#1D4ED8]">
              SHEET 03
            </span>
            <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold text-[#0E1A3D]">
              Design requirements — evidence before controlled testing
            </h3>
          </div>
          <dl className="divide-y divide-dashed divide-[#D9E2F6]">
            {ROWS.map((row) => (
              <div
                key={row.key}
                className={`grid grid-cols-1 md:grid-cols-[320px_1fr] ${
                  row.highlight ? "bg-[#FFF7F3]" : ""
                }`}
              >
                <dt
                  className={`px-[22px] pt-[14px] md:py-[14px] font-[family-name:var(--font-jetbrains-mono)] text-[12.5px] font-semibold uppercase tracking-[0.02em] ${
                    row.highlight ? "text-[#C2410C]" : "text-[#0B2A6F]"
                  }`}
                >
                  {row.key}
                </dt>
                <dd
                  className={`px-[22px] pb-[14px] md:py-[14px] text-[14.5px] leading-[23.2px] ${
                    row.highlight
                      ? "font-medium text-[#8E3414]"
                      : "text-[#44506B]"
                  }`}
                >
                  {row.val}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-[14px] font-[family-name:var(--font-jetbrains-mono)] text-[12.5px] font-medium text-[#6B7690]">
          {"//"} not a live endpoint reference, supported-standard registry or code
          sample. No protocol version is advertised.
        </p>
      </div>
    </section>
  );
}
