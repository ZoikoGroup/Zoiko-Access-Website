import Image from "next/image";

export default function InteroperabilitySection() {
  return (
    <section
      id="interoperability"
      className="w-full bg-[#F6F9FC] py-[72px] md:py-[88px]"
    >
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="max-w-[740px] mb-6">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Interoperability
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            Connect the workflow without
            <br />
            replacing the system of record.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678] xl:whitespace-nowrap">
            Zoiko Access is designed to support approved coordination between
            independent
            <br className="hidden lg:inline" /> systems. Connections, data
            purposes and permissions must be assessed for each
            <br className="hidden lg:inline" /> participating organization and
            market.
          </p>
        </div>

        {/* Amber Warning Pill */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 bg-[#FFF6E5] border border-[#F3DDB0] rounded-full px-[14px] py-[6px] text-[12.5px] font-semibold leading-[20px] text-[#B7791F]">
            <Image
              src="/institutional-coordination/icons/interop-info.svg"
              alt=""
              width={15}
              height={15}
              className="w-[15px] h-[15px]"
            />
            Conceptual architecture — no live integration represented.
          </span>
        </div>

        {/* 3 Standalone Vertical Cards (no outer box, no arrows) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.18fr_1fr] gap-6 mb-5">
          {/* Source A */}
          <div className="bg-white border border-[#E3E8F1] rounded-[16px] p-[28px] flex flex-col gap-3 shadow-[0px_8px_24px_-16px_rgba(36,59,115,0.1)]">
            <span className="w-[44px] h-[44px] rounded-[12px] bg-[#EEEAFE] flex items-center justify-center shrink-0 mb-1">
              <Image
                src="/institutional-coordination/icons/interop-1.svg"
                alt=""
                width={22}
                height={22}
                className="w-[22px] h-[22px]"
              />
            </span>
            <h3 className="text-[16px] font-bold leading-[24px] tracking-[-0.02em] text-[#243B73]">
              Source A — provider or approved
              <br className="hidden xl:inline" /> system
            </h3>
            <p className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678] xl:whitespace-nowrap">
              Retains own record and schedule; only its
              <br className="hidden xl:inline" /> approved event is
              authoritative for its scope.
            </p>
          </div>

          {/* Center: Coordination layer */}
          <div
            className="rounded-[16px] p-[28px] flex flex-col gap-3 text-white shadow-[0px_14px_30px_-12px_rgba(66,103,213,0.45)]"
            style={{
              background:
                "linear-gradient(160deg, rgba(66, 103, 213, 1) 0%, rgba(118, 87, 232, 1) 100%)",
            }}
          >
            <span className="w-[44px] h-[44px] rounded-[12px] bg-white/15 flex items-center justify-center shrink-0 mb-1">
              <Image
                src="/institutional-coordination/icons/interop-2.svg"
                alt=""
                width={22}
                height={22}
                className="w-[22px] h-[22px] brightness-0 invert"
              />
            </span>
            <h3 className="text-[16px] font-bold leading-[24px] tracking-[-0.02em] text-white">
              Coordination layer
            </h3>
            <p className="text-[13.5px] font-normal leading-[21.6px] text-white/90 xl:whitespace-nowrap">
              Permitted routing and status interpretation under defined
              <br className="hidden xl:inline" /> purpose and access rules. The
              public page never accesses
              <br className="hidden xl:inline" /> clinical payloads.
            </p>
          </div>

          {/* Source B */}
          <div className="bg-white border border-[#E3E8F1] rounded-[16px] p-[28px] flex flex-col gap-3 shadow-[0px_8px_24px_-16px_rgba(36,59,115,0.1)]">
            <span className="w-[44px] h-[44px] rounded-[12px] bg-[#EEEAFE] flex items-center justify-center shrink-0 mb-1">
              <Image
                src="/institutional-coordination/icons/interop-3.svg"
                alt=""
                width={22}
                height={22}
                className="w-[22px] h-[22px]"
              />
            </span>
            <h3 className="text-[16px] font-bold leading-[24px] tracking-[-0.02em] text-[#243B73]">
              Source B — receiving organization
            </h3>
            <p className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678] xl:whitespace-nowrap">
              Acknowledges, reviews and decides
              <br className="hidden xl:inline" /> under its own authority.
            </p>
          </div>
        </div>

        {/* Standalone Evidence & audit bar */}
        <div className="bg-white border border-[#E3E8F1] rounded-[12px] px-[20px] py-[14px] flex items-center gap-2.5 shadow-[0px_4px_14px_-10px_rgba(36,59,115,0.08)]">
          <Image
            src="/institutional-coordination/icons/interop-lock.svg"
            alt=""
            width={18}
            height={18}
            className="w-[18px] h-[18px] shrink-0"
          />
          <p className="text-[13.5px] leading-[21.6px] text-[#273444]">
            <strong className="font-bold text-[#243B73]">
              Evidence &amp; audit:
            </strong>{" "}
            source identity, event meaning, authorized scope, time and version.
            Visibility requires separate permissions.
          </p>
        </div>
      </div>
    </section>
  );
}
