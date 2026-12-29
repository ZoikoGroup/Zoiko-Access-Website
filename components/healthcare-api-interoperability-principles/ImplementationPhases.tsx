import { EyebrowPill, SECTION_ACCENT_GRADIENT } from "./shared";

const PHASES = [
  { num: "1", label: "Assessment" },
  { num: "2", label: "Scope" },
  { num: "3", label: "Design" },
  { num: "4", label: "Testing" },
  { num: "5", label: "Release approval" },
  { num: "6", label: "Controlled operation" },
];

export default function ImplementationPhases() {
  return (
    <section className="w-full bg-[#FAFBFD] py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <EyebrowPill label="Implementation phases" />
          <h2 className="mt-[18px] font-[family-name:var(--font-poppins)] text-[36px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.04em] text-[#16213E]">
            Six phases,{" "}
            <span style={SECTION_ACCENT_GRADIENT}>no shortcuts</span>
          </h2>
        </div>

        <ol className="mt-[30px] flex flex-wrap justify-center gap-[10px]">
          {PHASES.map((phase) => (
            <li
              key={phase.num}
              className="inline-flex h-[60px] items-center gap-[12px] rounded-full border border-[#E6EAF2] bg-white px-[22px] shadow-[0px_10px_20px_0px_rgba(0,0,0,0.1)]"
            >
              <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#E9FBF4] text-[13px] font-bold text-[#0B7F63]">
                {phase.num}
              </span>
              <span className="whitespace-nowrap font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#16213E]">
                {phase.label}
              </span>
            </li>
          ))}
        </ol>

        <p className="mt-[16px] text-center text-[13.5px] leading-[21.6px] text-[#7A83A0]">
          Informational only — no progress tracker, timeline or activation
          claim.
        </p>
      </div>
    </section>
  );
}
