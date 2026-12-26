import Image from "next/image";
import { ACCOUNTABILITY_PARTIES } from "./data";

export default function AccountabilityMapSection() {
  return (
    <section
      id="who-owns-what"
      className="w-full bg-[#F6F9FC] border-t border-[#E3E8F1] py-[56px] md:py-[68px]"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] xl:grid-cols-[396px_1fr] gap-10 lg:gap-[64px] items-start">
          {/* Left Header + Portrait Photo */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] whitespace-nowrap">
                R03 · ACCOUNTABILITY MAP
              </span>
              <span className="h-[1px] flex-1 max-w-[72px] bg-[#E3E8F1]" />
            </div>
            <h2 className="text-[30px] md:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-4">
              Who owns each
              <br />
              part of a referral?
            </h2>
            <p className="text-[15.5px] font-normal leading-[24.8px] text-[#5B6678] max-w-[360px] mb-7">
              Different participants have different responsibilities. A message
              passing to another system does not by itself transfer clinical
              responsibility.
            </p>
            <div className="relative h-[380px] sm:h-[460px] lg:h-[590px] w-full rounded-[20px] overflow-hidden shadow-[0px_14px_34px_-16px_rgba(36,59,115,0.2)]">
              <Image
                src="/referral-intake-routing/rir-accountability.webp"
                alt="Doctors reviewing a tablet"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Legend + Alternating Vertical Timeline */}
          <div className="flex flex-col">
            {/* Legend */}
            <div className="flex items-center gap-[18px] text-[12.5px] font-normal leading-[20px] text-[#5B6678] mb-6">
              <span className="inline-flex items-center gap-2">
                <span className="w-[12px] h-[12px] rounded-full border-[1.6px] border-[#4267D5] bg-white shrink-0" />
                Sending &amp; transport
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-[12px] h-[12px] rounded-full bg-[#7657E8] shrink-0" />
                Receiving
              </span>
            </div>

            {/* Alternating Timeline */}
            <div className="relative flex flex-col gap-5 lg:gap-2">
              {/* Continuous Center Vertical Line (desktop) */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-[22px] bottom-[22px] w-[1.5px] bg-[#C9D3F2]"
              />

              {ACCOUNTABILITY_PARTIES.map((party, idx) => {
                const isLeft = idx % 2 === 0;
                const isReceiving = party.side === "Receiving";

                const card = (
                  <div className="bg-white border border-[#E3E8F1] rounded-[16px] px-[22px] py-[20px] shadow-[0px_6px_18px_-12px_rgba(36,59,115,0.1)]">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="text-[16px] font-bold leading-[25.6px] tracking-[-0.02em] text-[#243B73]">
                        {party.title}
                      </h3>
                      <span
                        className={`text-[10.5px] font-semibold leading-[16px] tracking-[0.08em] uppercase px-2 py-0.5 rounded-[6px] ${
                          party.side === "Transport"
                            ? "bg-[#EEEAFE] text-[#7657E8]"
                            : isReceiving
                            ? "bg-[#E8EEFC] text-[#4267D5]"
                            : "bg-[#F4F6FA] text-[#5B6678]"
                        }`}
                      >
                        {party.side}
                      </span>
                    </div>
                    <p className="text-[13px] font-normal leading-[20.8px] text-[#5B6678] mb-2.5">
                      {party.description}
                    </p>
                    <p className="text-[12.5px] leading-[19.5px] text-[#B93A34]">
                      <span className="font-semibold">
                        ✕ Does not establish:
                      </span>{" "}
                      <span>{party.notEstablish}</span>
                    </p>
                  </div>
                );

                const dot = isReceiving ? (
                  <span className="w-[38px] h-[38px] rounded-full bg-[#7657E8] text-white text-[13px] font-bold flex items-center justify-center shrink-0 relative z-10 shadow-[0px_4px_12px_-4px_rgba(118,87,232,0.5)]">
                    {party.num}
                  </span>
                ) : (
                  <span className="w-[38px] h-[38px] rounded-full bg-white border-[1.6px] border-[#4267D5] text-[#4267D5] text-[13px] font-bold flex items-center justify-center shrink-0 relative z-10">
                    {party.num}
                  </span>
                );

                return (
                  <div
                    key={party.title}
                    className={`grid grid-cols-[38px_1fr] lg:grid-cols-[1fr_44px_1fr] gap-4 lg:gap-6 items-start ${
                      idx > 0 ? "lg:-mt-[32px]" : ""
                    }`}
                  >
                    {/* Left Slot (desktop odd cards) */}
                    <div className="hidden lg:block">
                      {isLeft ? card : null}
                    </div>

                    {/* Center Dot */}
                    <div className="flex justify-center pt-1 lg:pt-2">
                      {dot}
                    </div>

                    {/* Right Slot (mobile always, desktop even cards) */}
                    <div className="lg:hidden">{card}</div>
                    <div className="hidden lg:block">
                      {!isLeft ? card : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
