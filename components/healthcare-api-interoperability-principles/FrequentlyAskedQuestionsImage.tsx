import { EyebrowPill, SECTION_ACCENT_GRADIENT } from "./shared";

const FAQS = [
  {
    q: "Are Zoiko Access APIs live?",
    a: "No approved live status is published on this page. Consult a verified status resource when available.",
    defaultOpen: true,
  },
  {
    q: "Is FHIR supported?",
    a: "Only standards and versions endorsed in reviewed technical documentation may be described as supported.",
    defaultOpen: false,
  },
  {
    q: "Who owns the records?",
    a: "Authority and responsibilities depend on the approved arrangement and applicable law; the responsible source remains identifiable.",
    defaultOpen: false,
  },
  {
    q: "Does receipt mean someone reviewed it?",
    a: "No. Receipt establishes transport, not professional review or an action.",
    defaultOpen: false,
  },
  {
    q: "How is access approved?",
    a: "For an approved purpose, defined scope, authorized actor, legal basis and evidence — not by visiting this page.",
    defaultOpen: false,
  },
];

export default function FrequentlyAskedQuestionsImage() {
  return (
    <section className="w-full bg-[#FAFBFD] py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <EyebrowPill label="FAQ" />
          <h2 className="mt-[18px] font-[family-name:var(--font-poppins)] text-[36px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.04em] text-[#16213E]">
            Common <span style={SECTION_ACCENT_GRADIENT}>questions</span>
          </h2>
        </div>

        <div className="mx-auto mt-[48px] flex max-w-[900px] flex-col gap-[12px]">
          {FAQS.map((item) => (
            <details
              key={item.q}
              open={item.defaultOpen}
              className="group rounded-[24px] border border-[#E6EAF2] bg-white open:border-[#BDEBDC] open:bg-[#E9FBF4]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-[16px] px-[26px] py-[22px] [&::-webkit-details-marker]:hidden">
                <span className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold leading-[24px] text-[#16213E]">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-white text-[18px] font-semibold leading-none text-[#16213E] shadow-[0px_4px_10px_0px_rgba(22,33,62,0.06)]"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <div className="px-[26px] pb-[22px] pt-0">
                <p className="text-[15px] leading-[24px] text-[#3D4766]">
                  {item.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
