import Image from "next/image";
import { EyebrowPill, SECTION_ACCENT_GRADIENT } from "./shared";

const GATES = [
  { icon: "/healthcare-api-interoperability-principles/icons/gate-1.svg", title: "Encryption" },
  { icon: "/healthcare-api-interoperability-principles/icons/gate-2.svg", title: "Key management" },
  { icon: "/healthcare-api-interoperability-principles/icons/gate-3.svg", title: "Audit" },
  { icon: "/healthcare-api-interoperability-principles/icons/gate-4.svg", title: "Minimization" },
  { icon: "/healthcare-api-interoperability-principles/icons/gate-5.svg", title: "Retention" },
  { icon: "/healthcare-api-interoperability-principles/icons/gate-6.svg", title: "Incident owner" },
];

export default function PolicyGatesTable() {
  return (
    <section className="w-full bg-white pt-[50px] pb-[20px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <EyebrowPill label="Controls & standards" />
          <h2 className="mt-[18px] font-[family-name:var(--font-poppins)] text-[36px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.04em] text-[#16213E]">
            Policy gates and{" "}
            <span style={SECTION_ACCENT_GRADIENT}>standards</span>
          </h2>
          <p className="mt-[14px] text-[16.5px] leading-[26.4px] text-[#4C5672]">
            Controls each connection must address. No attested status is
            displayed without
            <br /> reviewed evidence.
          </p>
        </div>

        <div className="mt-[40px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[14px]">
          {GATES.map((gate) => (
            <div
              key={gate.title}
              className="flex items-center gap-[16px] rounded-[24px] border border-[#E6EAF2] bg-white px-[22px] py-[20px]"
            >
              <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[16px] bg-[#F1EFFF]">
                <Image
                  src={gate.icon}
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="h-[22px] w-[22px]"
                />
              </span>
              <div className="min-w-0">
                <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[22px] text-[#16213E]">
                  {gate.title}
                </h3>
                <p className="text-[13px] leading-[20px] text-[#7A83A0]">
                  No attested status
                  <br /> shown
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
