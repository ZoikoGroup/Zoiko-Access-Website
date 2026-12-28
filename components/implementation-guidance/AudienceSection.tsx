import { IgArrow, MARKER_UNDERLINE, SectionCodeBadge } from "./shared";

const ROLES = [
  {
    code: "R01",
    title: "Sponsor or program owner",
    body: "Define the need, responsible organization, scope and expected outcome.",
    link: "Review assessment requirements",
    href: "#assessment",
  },
  {
    code: "R02",
    title: "Architect or system integrator",
    body: "Specify source authority, interface contract, mappings and failure handling.",
    link: "Review interface design",
    href: "#interface-design",
  },
  {
    code: "R03",
    title: "Developer or test lead",
    body: "Understand synthetic testing, negative scenarios and distinct environments.",
    link: "Review validation requirements",
    href: "#testing",
  },
  {
    code: "R04",
    title: "Clinical, privacy or security lead",
    body: "Understand purpose, authority, safety and approval evidence.",
    link: "Review governance requirements",
    href: "#release",
  },
  {
    code: "R05",
    title: "Operations owner",
    body: "Prepare monitoring, escalation, rollback and release evidence.",
    link: "Review release and operation",
    href: "#operation",
  },
];

export default function AudienceSection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[608px_1fr] gap-[20px] lg:gap-[40px] items-end">
          <div>
            <SectionCodeBadge code="A04" label="Audience" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              Start with the <br className="hidden sm:inline" />
              <span style={MARKER_UNDERLINE}>questions your team owns</span>
            </h2>
          </div>
          <p className="max-w-none lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            These links help you find relevant information; they don’t verify
            your role or
            <br className="hidden lg:block" /> register your organization.
          </p>
        </div>

        <div className="mt-[34px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 overflow-hidden rounded-[16px] border border-[#CFDAF5] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#CFDAF5]">
          {ROLES.map((role) => (
            <article
              key={role.code}
              className="flex flex-col gap-[10px] p-[22px]"
            >
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold text-[#1D4ED8]">
                {role.code}
              </span>
              <h3 className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold leading-[24px] text-[#0E1A3D]">
                {role.title}
              </h3>
              <p className="text-[14px] leading-[22.4px] text-[#44506B]">
                {role.body}
              </p>
              <div className="mt-auto pt-[10px]">
                <a
                  href={role.href}
                  className="inline-flex items-center gap-[8px] text-[14px] font-semibold leading-[22.4px] text-[#1D4ED8] hover:underline"
                >
                  <span>{role.link}</span>
                  <IgArrow />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
