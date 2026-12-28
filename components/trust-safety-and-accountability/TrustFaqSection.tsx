import { EyebrowLine, TRUST_HEADING_ACCENT } from "./shared";

const FAQS = [
  {
    num: "Q01",
    q: "Does Zoiko Access provide medical advice?",
    a: "No. This overview provides information about navigation and responsibilities. Clinical decisions remain with the responsible authorized healthcare professional.",
    defaultOpen: true,
  },
  {
    num: "Q02",
    q: "Can this page help in an emergency?",
    a: "No. Use emergency or urgent-care services appropriate to your location.",
    defaultOpen: true,
  },
  {
    num: "Q03",
    q: "Is a sent referral accepted?",
    a: "Not automatically. Sending, receiving and acceptance are separate, and the responsible organization determines its decision.",
    defaultOpen: false,
  },
  {
    num: "Q04",
    q: "Can a caregiver access another person’s records?",
    a: "Not by relationship alone. Verified authority, scope and applicable rules may be required.",
    defaultOpen: false,
  },
  {
    num: "Q05",
    q: "Does country selection activate services?",
    a: "No. Actual availability depends on approved local services and participating organizations.",
    defaultOpen: false,
  },
  {
    num: "Q06",
    q: "Does this page prove security compliance?",
    a: "No. Principles describe design intent; actual assurance requires current scoped evidence.",
    defaultOpen: false,
  },
  {
    num: "Q07",
    q: "Where can I find privacy information?",
    a: "Review privacy and permissions guidance, then an applicable formal notice or verified channel if published.",
    defaultOpen: false,
  },
  {
    num: "Q08",
    q: "Can I report a privacy or security issue here?",
    a: "No. This overview does not collect reports. Use the independently verified responsible channel where available.",
    defaultOpen: false,
  },
  {
    num: "Q09",
    q: "Is live support available?",
    a: "Only when a staffed and approved channel has been independently verified; the Help Center provides educational guidance.",
    defaultOpen: false,
  },
  {
    num: "Q10",
    q: "Is this an accessibility compliance statement?",
    a: "No. Design guidance is separate from the formal reviewed accessibility statement.",
    defaultOpen: false,
  },
  {
    num: "Q11",
    q: "How can I tell if information is current?",
    a: "Check its named source, scope, review metadata and validity where verified. Unknown or outdated claims are not presented as confirmed.",
    defaultOpen: false,
  },
];

export default function TrustFaqSection() {
  return (
    <section id="faq" className="pb-[90px] lg:pb-[110px] scroll-mt-[90px]">
      <EyebrowLine>FAQ</EyebrowLine>
      <h2 className="mt-[12px] max-w-[900px] font-[family-name:var(--font-poppins)] text-[34px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.04] tracking-[-0.04em] text-[#14183A]">
        Answers, <span style={TRUST_HEADING_ACCENT}>first</span>
      </h2>
      <p className="mt-[16px] max-w-[900px] text-[16px] lg:text-[17.5px] leading-[28px] text-[#5A6080]">
        Every answer is written out on the page; foundational safety statements
        stay visible above.
      </p>

      <div className="mt-[34px] border-b border-[#E2DCD0]">
        {FAQS.map((item) => (
          <details
            key={item.num}
            open={item.defaultOpen}
            className="group border-t border-[#E2DCD0]"
          >
            <summary className="flex cursor-pointer list-none items-center gap-[16px] sm:gap-[20px] py-[22px] [&::-webkit-details-marker]:hidden">
              <span className="w-[36px] shrink-0 font-[family-name:var(--font-jetbrains-mono)] text-[13px] font-semibold text-[#B9BED0]">
                {item.num}
              </span>
              <span className="flex-1 font-[family-name:var(--font-poppins)] text-[17px] sm:text-[19px] font-semibold leading-[26px] text-[#14183A]">
                {item.q}
              </span>
              <span
                aria-hidden="true"
                className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full border border-[#14183A]/30 bg-white text-[20px] font-normal leading-none text-[#14183A] transition-all duration-200 group-open:rotate-45 group-open:border-[#14183A] group-open:bg-[#14183A] group-open:text-white"
              >
                +
              </span>
            </summary>
            <div className="pb-[22px] pl-[52px] sm:pl-[56px] pr-[36px]">
              <p className="max-w-[880px] text-[16px] leading-[25.6px] text-[#4A5068]">
                {item.a}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
