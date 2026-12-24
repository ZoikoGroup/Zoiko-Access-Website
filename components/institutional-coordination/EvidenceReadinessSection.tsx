import Image from "next/image";
import { EVIDENCE_ITEMS } from "./data";

export default function EvidenceReadinessSection() {
  return (
    <section className="w-full bg-white py-[72px] md:py-[88px]">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="max-w-[700px] mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Evidence and readiness
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            Evidence before activation.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678]">
            Evaluate how a proposed coordination pathway would be governed. Any
            published proof must identify the applicable scope and responsible
            source.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {EVIDENCE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-[#E3E8F1] rounded-[14px] p-[22px] flex flex-col gap-2 shadow-[0px_6px_20px_-14px_rgba(36,59,115,0.12)]"
            >
              <div className="flex items-center gap-2">
                <Image
                  src={item.icon}
                  alt=""
                  width={18}
                  height={18}
                  className="w-[18px] h-[18px] shrink-0"
                />
                <h3 className="text-[15px] font-bold leading-[24px] text-[#243B73]">
                  {item.title}
                </h3>
              </div>
              <p className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
