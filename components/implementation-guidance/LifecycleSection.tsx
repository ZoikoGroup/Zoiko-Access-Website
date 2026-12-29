import {
  BLUEPRINT_BG,
  BlueprintCorners,
  MARKER_UNDERLINE,
  SectionCodeBadge,
} from "./shared";

const PHASES = [
  {
    num: "01",
    title: "Assessment",
    owner: "Institutional sponsor",
    body: "Defined purpose and feasibility.",
    ring: "border-[#1D4ED8] text-[#1D4ED8]",
  },
  {
    num: "02",
    title: "Scope & agreements",
    owner: "Authorized governance / legal",
    body: "Approved scope, roles and conditions.",
    ring: "border-[#1D4ED8] text-[#1D4ED8]",
  },
  {
    num: "03",
    title: "Interface design",
    owner: "Technical owner · source & receiver",
    body: "Versioned contract and test plan.",
    ring: "border-[#1D4ED8] text-[#1D4ED8]",
  },
  {
    num: "04",
    title: "Testing",
    owner: "Integrator & independent reviewers",
    body: "Accepted synthetic test evidence.",
    ring: "border-[#5B7CF0] text-[#5B7CF0]",
  },
  {
    num: "05",
    title: "Release",
    owner: "Governance & operational owners",
    body: "Explicit scoped go / no-go.",
    ring: "border-[#5B7CF0] text-[#5B7CF0]",
  },
  {
    num: "06",
    title: "Operation",
    owner: "Named operating organization",
    body: "Monitoring, changes, withdrawal and exit.",
    ring: "border-[#7657E8] text-[#7657E8]",
  },
];

export default function LifecycleSection() {
  return (
    <section className="w-full py-[50px]" style={BLUEPRINT_BG}>
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[608px_1fr] gap-[20px] lg:gap-[40px] items-end">
          <div>
            <SectionCodeBadge code="A05" label="Lifecycle" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              Six decisions before and
              <br className="hidden sm:block" /> during{" "}
              <span style={MARKER_UNDERLINE}>controlled operation</span>
            </h2>
          </div>
          <p className="max-w-none lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            A technical evaluation lifecycle. Each actual phase needs a named
            accountable
            <br className="hidden lg:block" /> owner and documented decision;
            work may stop at any gate.
          </p>
        </div>

        <div className="relative mt-[34px] rounded-[14px] border border-[#CFDAF5] bg-white px-[24px] py-[34px] sm:px-[34px]">
          <BlueprintCorners />

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-[8%] right-[8%] top-[30px] h-[8px] rounded-full"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(29, 78, 216, 1) 0%, rgba(91, 124, 240, 1) 50%, rgba(118, 87, 232, 1) 100%)",
              }}
            />

            <ol className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-[24px] lg:gap-[10px]">
              {PHASES.map((phase) => (
                <li
                  key={phase.num}
                  className="flex flex-col items-center text-center px-[6px]"
                >
                  <div
                    className={`flex h-[68px] w-[68px] items-center justify-center rounded-full border-[5.6px] bg-white font-[family-name:var(--font-jetbrains-mono)] text-[18px] font-bold ${phase.ring}`}
                  >
                    {phase.num}
                  </div>
                  <h3 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[16.5px] font-semibold leading-[23px] text-[#0E1A3D]">
                    {phase.title}
                  </h3>
                  <p className="mt-[6px] font-[family-name:var(--font-jetbrains-mono)] text-[11.5px] font-medium leading-[17px] text-[#6B7690]">
                    {phase.owner}
                  </p>
                  <p className="mt-[6px] text-[13.5px] leading-[20px] text-[#44506B]">
                    {phase.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-[26px] grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
            <div className="rounded-[12px] bg-[#E7F6EF] px-[20px] py-[14px]">
              <p className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold text-[#0E5E43]">
                EVIDENCE APPROVED
              </p>
              <p className="text-[14px] leading-[22.4px] text-[#0E5E43]">
                Proceed within scope.
              </p>
            </div>
            <div className="rounded-[12px] bg-[#FFF0EA] px-[20px] py-[14px]">
              <p className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold text-[#8E3414]">
                MISSING / CONFLICTING
              </p>
              <p className="text-[14px] leading-[22.4px] text-[#8E3414]">
                Review or stop.
              </p>
            </div>
          </div>

          <p className="mt-[14px] font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-medium text-[#6B7690]">
            {"//"} no progress percentage, live status, promised duration or
            self-approval badge
          </p>
        </div>
      </div>
    </section>
  );
}
