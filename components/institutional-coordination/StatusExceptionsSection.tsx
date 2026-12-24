import Image from "next/image";
import { STATUS_ITEMS } from "./data";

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

export default function StatusExceptionsSection() {
  return (
    <section
      id="status-and-exceptions"
      className="w-full bg-white py-[72px] md:py-[88px]"
    >
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="max-w-[700px] mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Status and exceptions
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            Make uncertainty visible.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678] xl:whitespace-nowrap">
            When evidence is missing or inconsistent, the next responsible team
            should be clear.
            <br className="hidden lg:inline" /> These are conceptual states, not
            a public tracker.
          </p>
        </div>

        {/* 14 Status Cards Grid (last 2 centered on row 4 matching Figma) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
          {STATUS_ITEMS.map((item, idx) => (
            <div
              key={item.label}
              className={`bg-white border border-[#E3E8F1] rounded-[12px] p-[18px] flex flex-col gap-3 shadow-[0px_4px_14px_-8px_rgba(36,59,115,0.08)] ${
                idx === 12 ? "lg:col-start-2" : ""
              }`}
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
                  src="/institutional-coordination/icons/wf-owner-icon.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="w-[15px] h-[15px] mt-[2px] shrink-0 opacity-75"
                />
                <span>{item.owner}</span>
              </div>
            </div>
          ))}
        </div>

        {/* State Invariants Callout (lavender tint + bare shield icon) */}
        <div className="bg-[#F4F1FE] border border-[#DCD3FC] rounded-[12px] px-[20px] py-[16px] flex items-start gap-3">
          <Image
            src="/institutional-coordination/icons/exc-lock.svg"
            alt=""
            width={20}
            height={20}
            className="w-[20px] h-[20px] mt-[2px] shrink-0"
          />
          <p className="text-[14.5px] leading-[23.2px] text-[#243B73] xl:whitespace-nowrap">
            <strong className="font-bold">State invariants.</strong>{" "}
            <span className="font-normal text-[#273444]">
              The public page displays educational examples only. Duplicate,
              late, out-of-order or contradictory events cannot silently promote
              <br className="hidden lg:inline" /> a case. No automatic clinical
              prioritization or retry on this public route.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
