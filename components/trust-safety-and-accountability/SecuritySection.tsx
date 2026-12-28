import Link from "next/link";
import { ArrowIcon, EyebrowLine, TRUST_HEADING_ACCENT } from "./shared";

const LAYERS = [
  {
    title: "Identity",
    body: "Verify the person or system through the authorized process; no public credential entry on this page.",
    color: "#14183A",
    top: "21px",
  },
  {
    title: "Authority",
    body: "Validate role, purpose and least-privilege scope; revoke or reassess when scope changes.",
    color: "#3A3F86",
    top: "97px",
  },
  {
    title: "Data protection",
    body: "Use reviewed protections for permitted information and protect secrets; no implementation claim without evidence.",
    color: "#7657E8",
    top: "173px",
  },
  {
    title: "Operational oversight",
    body: "Define audit evidence, monitoring, incident review, correction and recovery with responsible owners.",
    color: "#3F8FB5",
    top: "249px",
  },
  {
    title: "Assurance",
    body: "A control description is not an audit result. A public claim must identify scope, version, evidence and current validity.",
    color: "#8264FC",
    top: "325px",
  },
];

export default function SecuritySection() {
  return (
    <section id="security" className="pb-[90px] lg:pb-[110px] scroll-mt-[90px]">
      <EyebrowLine>Security &amp; governance</EyebrowLine>
      <h2 className="mt-[12px] max-w-[900px] font-[family-name:var(--font-poppins)] text-[34px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.04] tracking-[-0.04em] text-[#14183A]">
        Security requires more{" "}
        <span style={TRUST_HEADING_ACCENT}>than signing in</span>
      </h2>
      <p className="mt-[16px] max-w-[700px] text-[16px] lg:text-[17.5px] leading-[28px] text-[#5A6080]">
        Each approved connection should establish who is connecting, what is
        permitted, how information is protected and how exceptions are managed.
      </p>

      <div className="mt-[34px] grid grid-cols-1 lg:grid-cols-2 gap-[28px] items-center">
        {/* Stacked isometric-style plates */}
        <div className="relative mx-auto h-[440px] w-full max-w-[440px]">
          {[...LAYERS].reverse().map((layer, idx) => {
            const topPx = 325 - idx * 76;
            return (
              <div
                key={layer.title}
                className="absolute left-1/2 -translate-x-1/2 flex h-[96px] w-[320px] sm:w-[386px] items-center justify-center rounded-[24px] shadow-[0px_30px_40px_0px_rgba(20,24,58,0.18)]"
                style={{
                  backgroundColor: layer.color,
                  top: `${topPx}px`,
                }}
              >
                <span className="font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white">
                  {layer.title}
                </span>
              </div>
            );
          })}
        </div>

        <div>
          <ul className="flex flex-col gap-[10px]">
            {LAYERS.map((layer) => (
              <li
                key={layer.title}
                className="relative rounded-[20px] border border-[#EAE6DC] bg-white px-[20px] py-[16px] pl-[48.8px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-[20px] top-[22px] h-[14px] w-[14px] rounded-[4px]"
                  style={{ backgroundColor: layer.color }}
                />
                <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[24px] text-[#14183A]">
                  {layer.title}
                </h3>
                <p className="mt-[4px] text-[14px] leading-[22.4px] text-[#4A5068]">
                  {layer.body}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-[14px]">
            <Link
              href="/partners-integration-security"
              className="inline-flex h-[40px] items-center gap-[8px] border-b-[1.6px] border-[#8264FC] text-[16px] font-semibold leading-[25.6px] text-[#14183A] hover:opacity-80 transition-opacity"
            >
              Review integration security
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-[20px] rounded-[22px] border-[1.6px] border-dashed border-[#E7B7AA] bg-[#FFF7F4] px-[24px] py-[20px]">
        <p className="pb-[4px] text-[12px] font-bold uppercase tracking-[0.1em] leading-[19.2px] text-[#7E2A1D]">
          Claim prohibition
        </p>
        <p className="text-[14.5px] leading-[23.2px] text-[#7E2A1D]">
          No HIPAA, GDPR, SOC, ISO, accreditation, encryption-guarantee, 24/7
          monitoring, zero-risk or verified-compliance badges are shown.
        </p>
      </div>
    </section>
  );
}
