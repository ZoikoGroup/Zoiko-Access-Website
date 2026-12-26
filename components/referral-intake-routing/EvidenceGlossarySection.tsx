import { EVIDENCE_GLOSSARY } from "./data";

export default function EvidenceGlossarySection() {
  return (
    <section
      id="evidence"
      className="w-full bg-white border-t border-[#E3E8F1] py-[56px] md:py-[68px]"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="mb-9">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] whitespace-nowrap">
              R07 · EVIDENCE GLOSSARY
            </span>
            <span className="h-[1px] w-[72px] bg-[#E3E8F1]" />
          </div>
          <h2 className="text-[30px] md:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-3">
            What does each referral event actually prove?
          </h2>
          <p className="text-[15.5px] font-normal leading-[24.8px] text-[#5B6678]">
            The source and scope of evidence determine meaning. One event never
            proves another
            <br className="hidden md:inline" /> merely because it occurs
            earlier.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {EVIDENCE_GLOSSARY.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr_1.15fr] border border-[#E3E8F1] rounded-[12px] overflow-hidden bg-white"
            >
              {/* Col 1: Event + Source */}
              <div className="px-[22px] py-[18px] flex flex-col justify-center">
                <h3 className="text-[14.5px] font-bold leading-[22px] text-[#243B73] mb-0.5">
                  {item.title}
                </h3>
                <p className="text-[12px] font-normal leading-[18px] text-[#5B6678]">
                  {item.source}
                </p>
              </div>

              {/* Col 2: Proves (Soft Green) */}
              <div className="bg-[#F4FAF6] border-t md:border-t-0 md:border-l border-[#E3E8F1] px-[22px] py-[18px] flex flex-col justify-center gap-0.5">
                <span className="text-[11px] font-semibold leading-[16px] text-[#1D7A4C]">
                  ✓ Proves
                </span>
                <p className="text-[13px] font-normal leading-[20px] text-[#273444]">
                  {item.proves}
                </p>
              </div>

              {/* Col 3: Does not prove (Soft Red) */}
              <div className="bg-[#FDF5F5] border-t md:border-t-0 md:border-l border-[#E3E8F1] px-[22px] py-[18px] flex flex-col justify-center gap-0.5">
                <span className="text-[11px] font-semibold leading-[16px] text-[#B93A34]">
                  ✕ Does not prove
                </span>
                <p className="text-[13px] font-normal leading-[20px] text-[#273444]">
                  {item.doesNotProve}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
