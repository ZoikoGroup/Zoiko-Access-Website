import Image from "next/image";
import { INTEROP_PILLARS } from "./data";

export default function InteroperabilityEvidenceSection() {
  return (
    <section className="w-full bg-[#F6F9FC] py-[72px] md:py-[88px]">
      <div className="mx-auto max-w-[1320px] px-6">
        {/* Heading */}
        <div className="max-w-[740px] mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Interoperability &amp; evidence
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            Coordinate across systems
            <br />
            without replacing their authority.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678] xl:whitespace-nowrap">
            Information exchange must be scoped to an approved purpose, the
            permitted
            <br className="hidden lg:inline" /> participants, and the locally
            authorized workflow. Evidence should identify the
            <br className="hidden lg:inline" /> responsible source and meaning
            of an event.
          </p>
        </div>

        {/* 3 Standalone Vertical Cards (no outer box, no arrows) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-5">
          {/* Source A */}
          <div className="bg-white border border-[#E3E8F1] rounded-[16px] p-[28px] flex flex-col gap-3">
            <span className="w-[44px] h-[44px] rounded-[12px] bg-[#E8EEFC] flex items-center justify-center shrink-0 mb-1">
              <Image
                src="/healthcare-coordination-workflows/icons/interop-1.svg"
                alt=""
                width={22}
                height={22}
                className="w-[22px] h-[22px]"
              />
            </span>
            <div className="text-[16px] font-bold leading-[25.6px] tracking-[-0.02em] text-[#243B73]">
              Source A
            </div>
            <div className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]">
              Originating system
            </div>
          </div>

          {/* Center: Approved coordination */}
          <div
            className="rounded-[16px] p-[28px] flex flex-col gap-3 text-white shadow-[0px_14px_30px_-12px_rgba(66,103,213,0.45)]"
            style={{
              background:
                "linear-gradient(160deg, rgba(66, 103, 213, 1) 0%, rgba(118, 87, 232, 1) 100%)",
            }}
          >
            <span className="w-[44px] h-[44px] rounded-[12px] bg-white/15 flex items-center justify-center shrink-0 mb-1">
              <Image
                src="/healthcare-coordination-workflows/icons/interop-2.svg"
                alt=""
                width={22}
                height={22}
                className="w-[22px] h-[22px] brightness-0 invert"
              />
            </span>
            <div className="text-[16px] font-bold leading-[25.6px] tracking-[-0.02em] text-white">
              Approved coordination
            </div>
            <div className="text-[13.5px] font-normal leading-[21.6px] text-white/90">
              Exchange / evidence scope
            </div>
          </div>

          {/* Source B */}
          <div className="bg-white border border-[#E3E8F1] rounded-[16px] p-[28px] flex flex-col gap-3">
            <span className="w-[44px] h-[44px] rounded-[12px] bg-[#E8EEFC] flex items-center justify-center shrink-0 mb-1">
              <Image
                src="/healthcare-coordination-workflows/icons/interop-3.svg"
                alt=""
                width={22}
                height={22}
                className="w-[22px] h-[22px]"
              />
            </span>
            <div className="text-[16px] font-bold leading-[25.6px] tracking-[-0.02em] text-[#243B73]">
              Source B
            </div>
            <div className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]">
              Receiving system
            </div>
          </div>
        </div>

        {/* Standalone Provenance Bar */}
        <div className="bg-white border border-[#E3E8F1] rounded-[12px] px-[20px] py-[14px] flex items-center gap-2.5 mb-6">
          <Image
            src="/healthcare-coordination-workflows/icons/interop-item-5.svg"
            alt=""
            width={18}
            height={18}
            className="w-[18px] h-[18px] shrink-0"
          />
          <p className="text-[13.5px] leading-[21.6px] text-[#273444]">
            <strong className="font-bold text-[#243B73]">Provenance:</strong>{" "}
            source, scope, event meaning, time, version, responsible owner.
            Concept only.
          </p>
        </div>

        {/* 4 Pillar Cards (bare icon inline with title) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {INTEROP_PILLARS.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-[#E3E8F1] rounded-[14px] p-[22px] flex flex-col gap-2.5"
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

        {/* Privacy Notice Banner (amber tint matching Figma) */}
        <div className="bg-[#FFF6E5] border border-[#F3DDB0] rounded-[12px] px-[20px] py-[16px] flex items-start gap-2.5">
          <Image
            src="/healthcare-coordination-workflows/icons/interop-item-6.svg"
            alt=""
            width={18}
            height={18}
            className="w-[18px] h-[18px] mt-[2px] shrink-0"
          />
          <p className="text-[14.5px] leading-[23.2px] text-[#243B73] xl:whitespace-nowrap">
            <strong className="font-bold">Privacy.</strong>{" "}
            <span className="font-normal text-[#273444]">
              Do not submit a patient name, referral, record, result, contact
              detail, health question or message here. If you need care, use the
              appropriate
              <br className="hidden lg:inline" /> local service; for emergencies
              use appropriate local emergency services.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
