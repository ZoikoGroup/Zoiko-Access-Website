import Image from "next/image";
import { RISK_CONTROLS, STAKEHOLDER_VALUE } from "./data";

export default function RiskControlsSection() {
  return (
    <section
      id="controls"
      className="w-full bg-white border-t border-[#E3E8F1] py-[56px] md:py-[68px]"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="mb-9">
          <p className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] mb-3">
            R12 · RISK CONTROLS
          </p>
          <h2 className="text-[30px] md:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-3">
            Controls to evaluate before connecting a referral service.
          </h2>
          <p className="text-[15.5px] font-normal leading-[24.8px] text-[#5B6678]">
            These design principles need local approval, technical
            implementation and evidence for
            <br className="hidden md:inline" /> each actual integration.
          </p>
        </div>

        {/* Single Connected 3×2 Risk Controls Box */}
        <div className="bg-white border border-[#E3E8F1] rounded-[16px] overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-10">
          {RISK_CONTROLS.map((ctrl, idx) => (
            <div
              key={ctrl.title}
              className={`p-[26px] flex flex-col gap-2.5 ${
                idx % 3 !== 0 ? "lg:border-l lg:border-[#E3E8F1]" : ""
              } ${
                idx >= 3 ? "lg:border-t lg:border-[#E3E8F1]" : ""
              } ${
                idx % 2 === 1 ? "md:max-lg:border-l md:max-lg:border-[#E3E8F1]" : ""
              } ${
                idx >= 2 ? "md:max-lg:border-t md:max-lg:border-[#E3E8F1]" : ""
              } ${idx > 0 ? "max-md:border-t max-md:border-[#E3E8F1]" : ""}`}
            >
              <Image
                src={ctrl.banner}
                alt=""
                width={335}
                height={46}
                className="w-full h-[38px] object-contain object-left mb-1"
              />
              <h3 className="text-[15.5px] font-bold leading-[24px] text-[#243B73]">
                {ctrl.title}
              </h3>
              <p className="text-[13px] font-normal leading-[20.5px] text-[#5B6678] flex-1">
                {ctrl.description}
              </p>
              <p className="text-[12px] font-normal leading-[18.5px] text-[#B93A34] pt-1">
                ✕ {ctrl.notClaimed}
              </p>
            </div>
          ))}
        </div>

        {/* Stakeholder Value Strip */}
        <div>
          <h3 className="text-[16px] font-bold leading-[25px] tracking-[-0.02em] text-[#243B73] mb-4">
            Value by stakeholder{" "}
            <span className="font-normal text-[#5B6678]">
              — directional, not measured
            </span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {STAKEHOLDER_VALUE.map((item) => (
              <div
                key={item.title}
                className={`rounded-[14px] p-5 flex flex-col gap-1.5 border ${
                  item.dark
                    ? "bg-[#243B73] border-[#243B73] text-white"
                    : "bg-white border-[#E3E8F1] text-[#243B73]"
                }`}
              >
                <h4 className="text-[14px] font-bold leading-[21px]">
                  {item.title}
                </h4>
                <p
                  className={`text-[12.5px] font-normal leading-[19.5px] ${
                    item.dark ? "text-[#C9D3F2]" : "text-[#5B6678]"
                  }`}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
