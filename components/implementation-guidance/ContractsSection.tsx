import Image from "next/image";
import { BlueprintCorners, MARKER_UNDERLINE, SectionCodeBadge } from "./shared";

const ARTIFACTS = [
  {
    key: "Scope record",
    val: "Purpose, roles, permitted data categories, service, market, valid window and exclusions.",
  },
  {
    key: "Source contract",
    val: "Authoritative system, version, ownership, correction source and receiver.",
  },
  {
    key: "Mapping matrix",
    val: "Source field, target field, units, code mapping, transformations, required fields, unknown handling.",
  },
  {
    key: "Identity rule",
    val: "Scoped reference, match decision, ambiguous/duplicate identity exception.",
  },
  {
    key: "Access policy",
    val: "Actor, organization, purpose, action, data scope, validity and deny result.",
  },
  {
    key: "Event definition",
    val: "Event type, version, correlation, provenance and state meaning — no real values here.",
  },
  {
    key: "Error contract",
    val: "Denial, invalid request, unavailable source, repeat, timeout, correction and unknown result.",
  },
  {
    key: "Test evidence",
    val: "Case ID, expected/actual, environment, version, synthetic fixtures, owner and review.",
  },
  {
    key: "Release record",
    val: "Approved scope/version, date window, owners, decision, monitoring and rollback.",
  },
];

export default function ContractsSection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[640px_1fr] gap-[20px] lg:gap-[60px] items-end">
          <div>
            <SectionCodeBadge code="A12" label="Contracts & provenance" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              Prepare the specifications <br className="hidden sm:inline" />
              <span style={MARKER_UNDERLINE}>teams need to review</span>
            </h2>
          </div>
          <p className="max-w-[560px] lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            Evaluation prompts — not a supported API reference.
          </p>
        </div>

        <div className="relative mt-[34px] overflow-hidden rounded-[14px] border border-[#CFDAF5] bg-white">
          <BlueprintCorners />
          <div className="flex items-center gap-[12px] border-b border-[#CFDAF5] px-[22px] py-[18px]">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold text-[#1D4ED8]">
              SHEET 05
            </span>
            <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold text-[#0E1A3D]">
              Artifacts — minimum reviewed content
            </h3>
          </div>
          <dl className="divide-y divide-dashed divide-[#D9E2F6]">
            {ARTIFACTS.map((row) => (
              <div
                key={row.key}
                className="grid grid-cols-1 md:grid-cols-[320px_1fr]"
              >
                <dt className="px-[22px] pt-[14px] md:py-[14px] font-[family-name:var(--font-jetbrains-mono)] text-[12.5px] font-semibold text-[#0B2A6F]">
                  {row.key}
                </dt>
                <dd className="px-[22px] pb-[14px] md:py-[14px] text-[14.5px] leading-[23.2px] text-[#44506B]">
                  {row.val}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-[18px] flex flex-col sm:flex-row sm:items-center gap-[14px] rounded-[14px] bg-[#0E1A3D] px-[24px] py-[20px]">
          <Image
            src="/implementation-guidance/icons/ops-warn.svg"
            alt=""
            width={30}
            height={30}
            unoptimized
            className="h-[30px] w-[30px] shrink-0"
          />
          <div>
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold tracking-[0.08em] text-white">
              NO EXECUTABLE PUBLIC CONTRACT
            </p>
            <p className="mt-[2px] text-[15px] lg:text-[16px] leading-[25.6px] text-white/90">
              No endpoints, tokens, keys, sample clinical values, personal
              identifiers, vendor-specific code or supported-version assertions
              appear here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
