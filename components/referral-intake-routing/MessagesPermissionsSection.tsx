import Image from "next/image";
import { HYPOTHETICAL_MESSAGES, PRIVACY_ROLE_ROWS } from "./data";

export default function MessagesPermissionsSection() {
  return (
    <section
      id="messages"
      className="w-full bg-white border-t border-[#E3E8F1] py-[56px] md:py-[68px]"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] whitespace-nowrap">
              R10 · MESSAGES &amp; PERMISSIONS
            </span>
            <span className="h-[1px] w-[72px] bg-[#E3E8F1]" />
          </div>
          <h2 className="text-[30px] md:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-3">
            Different messages need different evidence.
          </h2>
          <p className="text-[15.5px] font-normal leading-[24.8px] text-[#5B6678]">
            In an authorized service, updates may be available to a permitted
            recipient. These
            <br className="hidden md:inline" /> hypothetical examples explain
            what each message can mean.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] xl:grid-cols-[410px_1fr] gap-10 lg:gap-[64px] items-start">
          {/* Left: Hypothetical Message Examples Phone Frame */}
          <div
            className="rounded-[34px] p-[12px] shadow-[0px_20px_48px_-18px_rgba(42,63,130,0.4)] max-w-[390px] w-full mx-auto lg:mx-0"
            style={{
              background:
                "linear-gradient(160deg, rgba(42, 63, 130, 1) 0%, rgba(75, 60, 176, 1) 100%)",
            }}
          >
            <div
              className="rounded-[24px] p-4 flex flex-col gap-2.5"
              style={{
                background:
                  "linear-gradient(180deg, rgba(238, 241, 251, 1) 0%, rgba(229, 224, 253, 1) 100%)",
              }}
            >
              <div className="text-center text-[12px] font-semibold leading-[19.2px] text-[#243B73] pb-1">
                Hypothetical updates
              </div>
              {HYPOTHETICAL_MESSAGES.map((msg) => (
                <div
                  key={msg.title}
                  className="bg-white border border-[#E3E8F1] rounded-[12px] px-3.5 py-2.5"
                >
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="text-[13px] font-bold leading-[20.8px] text-[#243B73]">
                      {msg.title}
                    </span>
                    <span className="text-[11px] font-normal text-[#5B6678]">
                      example
                    </span>
                  </div>
                  <p className="text-[12px] font-normal leading-[18.5px] text-[#5B6678]">
                    {msg.description}
                  </p>
                  <p className="text-[11.5px] font-medium leading-[17.5px] text-[#A86A12] mt-0.5">
                    {msg.note}
                  </p>
                </div>
              ))}
              <div className="text-center text-[10.5px] font-semibold leading-[16.8px] tracking-[0.1em] text-[#7657E8] pt-1">
                NO REAL PATIENT DATA
              </div>
            </div>
          </div>

          {/* Right: Clean Borderless Privacy & Recipient Controls + Amber Note */}
          <div className="flex flex-col pt-1">
            <h3 className="text-[18px] font-bold leading-[26px] tracking-[-0.02em] text-[#243B73] mb-1">
              Privacy &amp; recipient controls
            </h3>
            <p className="text-[13.5px] font-normal leading-[21px] text-[#5B6678] mb-5">
              Public page boundary by role.
            </p>
            <div className="divide-y divide-[#E3E8F1] border-t border-b border-[#E3E8F1] mb-8">
              {PRIVACY_ROLE_ROWS.map((row) => (
                <div
                  key={row.role}
                  className="py-4 grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-5"
                >
                  <span className="text-[13.5px] font-bold leading-[20.5px] text-[#243B73]">
                    {row.role}
                  </span>
                  <span className="text-[13.5px] font-normal leading-[21px] text-[#5B6678]">
                    {row.detail}
                  </span>
                </div>
              ))}
            </div>

            {/* Amber Advisory Bar (inside right column) */}
            <div className="bg-[#FFF5E2] border-l-[4px] border-l-[#A86A12] rounded-r-[12px] px-[20px] py-[16px] flex items-start gap-3">
              <Image
                src="/referral-intake-routing/icons/msg-lock.svg"
                alt=""
                width={18}
                height={18}
                className="w-[18px] h-[18px] mt-[2px] shrink-0"
              />
              <p className="text-[13.5px] font-normal leading-[21.6px] text-[#273444]">
                For a specific referral, ask your responsible healthcare
                organization
                <br className="hidden xl:inline" /> through its approved
                channels. Do not include personal or health
                <br className="hidden xl:inline" /> information in an
                institutional inquiry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
