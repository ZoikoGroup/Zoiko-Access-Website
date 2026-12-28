import Image from "next/image";
import { BlueprintCorners, MARKER_UNDERLINE, SectionCodeBadge } from "./shared";

const TEST_AREAS = [
  {
    key: "Scope and setup",
    val: "Approved test scope, synthetic dataset, isolated environment and reviewer.",
  },
  {
    key: "Functional",
    val: "Expected response, allowed state change and source-owned outcome evidence.",
  },
  {
    key: "Authorization",
    val: "Denied wrong role, organization, purpose, expired scope and unauthorized data.",
  },
  {
    key: "Data semantics",
    val: "Schema, units, terminology, identity ambiguity, version and corrections.",
  },
  {
    key: "Resilience",
    val: "Timeout, duplicate, retry, replay, partial failure, missing source and recovery.",
  },
  {
    key: "Safety",
    val: "No inferred clinical review, diagnosis, booking or approval; accountable review path.",
  },
  {
    key: "Privacy and security",
    val: "No patient records, live keys or private payloads in public, documentation or test examples.",
  },
  {
    key: "Acceptance",
    val: "Version-specific expected vs actual, defects, retests, owner and signed review.",
  },
  {
    key: "GATE",
    val: "Independent review of evidence and residual risk. Passing tests does not release production.",
    highlight: true,
  },
];

export default function ControlledTestingSection() {
  return (
    <section id="testing" className="w-full bg-white py-[50px] scroll-mt-[80px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[608px_1fr] gap-[20px] lg:gap-[40px] items-end">
          <div>
            <SectionCodeBadge code="A08" label="Controlled testing" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              Validate behavior <br className="hidden sm:inline" />
              <span style={MARKER_UNDERLINE}>before requesting release</span>
            </h2>
          </div>
          <p className="max-w-none lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            Use approved synthetic data and isolated evaluation environments.
            Positive
            <br className="hidden lg:block" /> cases alone do not establish
            readiness.
          </p>
        </div>

        <div className="mt-[34px] grid grid-cols-1 lg:grid-cols-[592fr_724fr] gap-[24px] items-start">
          <div className="flex flex-col gap-[14px]">
            <div
              className="relative h-[300px] sm:h-[420px] w-full overflow-hidden rounded-[14px] border-[1.6px] border-[#1D4ED8]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(29, 78, 216, 1) 0%, rgba(11, 42, 111, 1) 100%)",
              }}
            >
              <Image
                src="/implementation-guidance/ig-design-photo.webp"
                alt="Code on a screen during testing"
                fill
                sizes="(max-width: 1024px) 100vw, 592px"
                className="object-cover"
              />
            </div>

            <div className="rounded-[14px] border-[1.6px] border-dashed border-[#1D4ED8] bg-[#E8EFFE] px-[20px] py-[18px]">
              <p className="pb-[4px] font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold text-[#0B2A6F]">
                TEST ENVIRONMENT
              </p>
              <p className="text-[14px] leading-[22.4px] text-[#0B2A6F]">
                A public guide cannot issue credentials or activate a sandbox.
                Any actual environment must independently qualify for access and
                be approved for the specified test scope.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[14px] border border-[#CFDAF5] bg-white">
            <BlueprintCorners />
            <div className="flex items-center gap-[12px] border-b border-[#CFDAF5] px-[22px] py-[18px]">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold text-[#1D4ED8]">
                SHEET 04
              </span>
              <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold text-[#0E1A3D]">
                Test areas
              </h3>
            </div>
            <dl className="divide-y divide-dashed divide-[#D9E2F6]">
              {TEST_AREAS.map((row) => (
                <div
                  key={row.key}
                  className={`grid grid-cols-1 sm:grid-cols-[245px_1fr] ${
                    row.highlight ? "bg-[#FFF7F3]" : ""
                  }`}
                >
                  <dt
                    className={`px-[22px] pt-[14px] sm:py-[14px] font-[family-name:var(--font-jetbrains-mono)] text-[12.5px] font-semibold uppercase tracking-[0.02em] ${
                      row.highlight ? "text-[#C2410C]" : "text-[#0B2A6F]"
                    }`}
                  >
                    {row.key}
                  </dt>
                  <dd
                    className={`px-[22px] pb-[14px] sm:py-[14px] text-[14.5px] leading-[23.2px] ${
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
        </div>
      </div>
    </section>
  );
}
