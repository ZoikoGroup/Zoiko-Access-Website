import Image from "next/image";
import { EXCEPTION_ITEMS } from "./data";

function PillIcon({ labelColor }: { labelColor: string }) {
  if (labelColor === "#B7791F") {
    return (
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        className="w-[12px] h-[12px] shrink-0"
      >
        <path
          d="M5.134 1.999a1 1 0 0 1 1.732 0l4.041 7A1 1 0 0 1 10.041 10.5H1.959a1 1 0 0 1-.866-1.5l4.041-7Z"
          stroke={labelColor}
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M6 4.75v2.25M6 8.5h.005"
          stroke={labelColor}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (labelColor === "#C2413B") {
    return (
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        className="w-[12px] h-[12px] shrink-0"
      >
        <path
          d="M3 3l6 6M9 3l-6 6"
          stroke={labelColor}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (labelColor === "#4267D5") {
    return (
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        className="w-[12px] h-[12px] shrink-0"
      >
        <path
          d="M2.5 6.25l2.25 2.25 4.75-5"
          stroke={labelColor}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      className="w-[12px] h-[12px] shrink-0"
    >
      <circle cx="6" cy="6" r="4.6" stroke={labelColor} strokeWidth="1.1" />
      <path
        d="M6 5.5v2.75M6 3.75h.005"
        stroke={labelColor}
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function SharedExceptionsSection() {
  return (
    <section
      id="shared-exceptions"
      className="w-full py-[72px] md:py-[88px]"
      style={{
        background:
          "linear-gradient(260deg, rgba(247, 248, 253, 1) 0%, rgba(241, 238, 254, 1) 55%, rgba(230, 223, 253, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1320px] px-6">
        {/* Header */}
        <div className="max-w-[700px] mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Shared exceptions
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            Unresolved does not mean complete.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678]">
            A workflow can require clarification, reconciliation or an explicit
            decision. The next responsible team and source must be clear before
            a status is promoted.
          </p>
        </div>

        {/* 13 Exception State Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
          {EXCEPTION_ITEMS.map((item) => (
            <div
              key={item.label}
              className="bg-white border border-[#E3E8F1] rounded-[12px] p-[18px] flex flex-col gap-3 shadow-[0px_4px_14px_-8px_rgba(36,59,115,0.08)]"
            >
              <span
                className="inline-flex self-start items-center gap-1.5 rounded-full px-[10px] py-[3px] text-[12px] font-semibold leading-[19.2px] border"
                style={{
                  color: item.labelColor,
                  backgroundColor: item.pillBg,
                  borderColor: item.pillBorder,
                }}
              >
                <PillIcon labelColor={item.labelColor} />
                {item.label}
              </span>
              <p className="text-[13.5px] font-normal leading-[21.6px] text-[#273444]">
                {item.description}
              </p>
              <div className="flex items-start gap-2 text-[12.5px] font-normal leading-[20px] text-[#5B6678] mt-auto pt-1">
                <Image
                  src="/healthcare-coordination-workflows/icons/wf-step-1.svg"
                  alt=""
                  width={14}
                  height={14}
                  className="w-[14px] h-[14px] mt-[3px] shrink-0 opacity-75"
                />
                <span>{item.owner}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Invariant Banner (exact Figma lavender tint, bare icon, line breaks) */}
        <div className="bg-[#F4F1FE] border border-[#DCD3FC] rounded-[12px] px-[20px] py-[16px] flex items-start gap-3">
          <Image
            src="/healthcare-coordination-workflows/icons/exc-lock.svg"
            alt=""
            width={20}
            height={20}
            className="w-[20px] h-[20px] mt-[2px] shrink-0"
          />
          <p className="text-[14.5px] leading-[23.2px] text-[#243B73] max-w-[1076px]">
            <strong className="font-bold">Invariant.</strong>{" "}
            <span className="font-normal text-[#273444]">
              Transport cannot promote a decision state; source conflict,
              missing evidence, unknown scope and expired facts fail closed. No
              public
              <br className="hidden lg:inline" /> case recovery action.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
