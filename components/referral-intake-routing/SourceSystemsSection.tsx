import Image from "next/image";
import { SYSTEM_EVENTS } from "./data";

export default function SourceSystemsSection() {
  return (
    <section
      id="systems"
      className="w-full bg-white border-t border-[#E3E8F1] py-[56px] md:py-[68px]"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="mb-9">
          <p className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] mb-3">
            R11 · SOURCE SYSTEMS
          </p>
          <h2 className="text-[30px] md:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-3">
            Preserve responsibility in the source systems.
          </h2>
          <p className="text-[15.5px] font-normal leading-[24.8px] text-[#5B6678]">
            An approved connection may exchange defined messages between
            participating
            <br className="hidden md:inline" /> organizations. Each remains
            authoritative for the records and decisions it owns.
          </p>
        </div>

        {/* Open 3-Node Circular System Diagram */}
        <div
          className="rounded-[20px] px-6 sm:px-10 py-10 sm:py-12 border border-[#E3E8F1] mb-4"
          style={{
            background:
              "linear-gradient(135deg, #F5F7FE 0%, #F2EEFF 100%)",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Sending System */}
            <div className="flex flex-col items-center text-center">
              <span className="w-[74px] h-[74px] rounded-full bg-white border border-[#E3E8F1] flex items-center justify-center mb-4 shadow-[0px_8px_22px_-12px_rgba(36,59,115,0.16)]">
                <Image
                  src="/referral-intake-routing/icons/sys-1.svg"
                  alt=""
                  width={26}
                  height={26}
                  className="w-[26px] h-[26px]"
                />
              </span>
              <span className="text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#7657E8] mb-1">
                SENDING SYSTEM
              </span>
              <h3 className="text-[15px] font-bold leading-[22px] text-[#243B73] mb-1">
                Referral intent / dispatch
              </h3>
              <p className="text-[12.5px] font-normal leading-[19px] text-[#5B6678]">
                Authoritative for what it sent.
              </p>
            </div>

            {/* Approved Adapter */}
            <div className="flex flex-col items-center text-center">
              <span
                className="w-[86px] h-[86px] rounded-full flex items-center justify-center mb-4 shadow-[0px_14px_28px_-10px_rgba(89,92,230,0.45)]"
                style={{
                  background:
                    "linear-gradient(135deg, #4B66E0 0%, #6D56E8 100%)",
                }}
              >
                <Image
                  src="/referral-intake-routing/icons/sys-2.svg"
                  alt=""
                  width={34}
                  height={34}
                  className="w-[34px] h-[34px] brightness-0 invert"
                />
              </span>
              <span className="text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#7657E8] mb-1">
                APPROVED ADAPTER
              </span>
              <h3 className="text-[15px] font-bold leading-[22px] text-[#243B73] mb-1">
                Scoped exchange
              </h3>
              <p className="text-[12.5px] font-normal leading-[19px] text-[#5B6678]">
                Defined messages within approved scope.
              </p>
            </div>

            {/* Receiving System */}
            <div className="flex flex-col items-center text-center">
              <span className="w-[74px] h-[74px] rounded-full bg-white border border-[#E3E8F1] flex items-center justify-center mb-4 shadow-[0px_8px_22px_-12px_rgba(36,59,115,0.16)]">
                <Image
                  src="/referral-intake-routing/icons/sys-3.svg"
                  alt=""
                  width={26}
                  height={26}
                  className="w-[26px] h-[26px]"
                />
              </span>
              <span className="text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#7657E8] mb-1">
                RECEIVING SYSTEM
              </span>
              <h3 className="text-[15px] font-bold leading-[22px] text-[#243B73] mb-1">
                Intake · review · decision
              </h3>
              <p className="text-[12.5px] font-normal leading-[19px] text-[#5B6678]">
                Authoritative for what it decided.
              </p>
            </div>
          </div>
        </div>

        {/* 2 Full-Width Stacked Bars Below Diagram */}
        <div className="flex flex-col gap-3 mb-10">
          <div className="bg-white border border-[#E3E8F1] rounded-[12px] px-5 py-3.5 flex items-center gap-3 text-[13.5px] leading-[21px] text-[#273444]">
            <Image
              src="/referral-intake-routing/icons/sys-arrow-1.svg"
              alt=""
              width={18}
              height={18}
              className="w-[18px] h-[18px] shrink-0"
            />
            <span>
              <strong className="font-bold text-[#243B73]">
                Source evidence
              </strong>{" "}
              — identity scope, event type, version, correction and assigned
              authority.
            </span>
          </div>
          <div className="bg-[#FFF6E5] border border-[#F3DDB0] rounded-[12px] px-5 py-3.5 flex items-center gap-3 text-[13.5px] leading-[21px] text-[#273444]">
            <Image
              src="/referral-intake-routing/icons/sys-arrow-2.svg"
              alt=""
              width={18}
              height={18}
              className="w-[18px] h-[18px] shrink-0"
            />
            <span>
              <strong className="font-bold text-[#243B73]">
                Separate source scheduler
              </strong>{" "}
              — appointment confirmation only from its own verified record.
            </span>
          </div>
        </div>

        {/* Bottom 2-Column Area: Single-Column Event List + Wider Landscape Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_500px] xl:grid-cols-[1fr_560px] gap-10 lg:gap-[48px] items-start">
          <div>
            <div className="divide-y divide-[#E3E8F1] border-t border-b border-[#E3E8F1]">
              {SYSTEM_EVENTS.map((ev) => (
                <div key={ev.code} className="py-3.5 flex flex-col gap-1">
                  <code className="inline-block self-start font-mono text-[11.5px] font-normal leading-[18px] text-[#7657E8] bg-[#F4F1FE] px-2 py-0.5 rounded-[5px]">
                    {ev.code}
                  </code>
                  <p className="text-[13px] font-normal leading-[20px] text-[#5B6678]">
                    {ev.desc}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[12px] font-normal leading-[18px] text-[#5B6678]">
              Event names are illustrative design terminology, not an actual API
              contract or claim of deployed integration.
            </p>
          </div>

          <div className="relative h-[300px] sm:h-[380px] lg:h-[460px] w-full rounded-[20px] overflow-hidden shadow-[0px_14px_30px_-14px_rgba(36,59,115,0.18)] lg:mt-4">
            <Image
              src="/referral-intake-routing/rir-source-systems.webp"
              alt="Document review"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
