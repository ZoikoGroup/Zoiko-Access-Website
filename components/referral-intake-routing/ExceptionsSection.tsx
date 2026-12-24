import Image from "next/image";
import { EXCEPTION_ROWS } from "./data";

const DOT_COLOR: Record<string, string> = {
  "Missing information": "#E3A23A",
  "Invalid destination": "#B93A34",
  "Recipient unavailable": "#E3A23A",
  Duplicate: "#9AA6C0",
  "Administrative rejection": "#B93A34",
  "Clinical decline": "#9AA6C0",
  "Expired / stale": "#E3A23A",
  "Source unavailable": "#B93A34",
  "Disputed / contradictory": "#B93A34",
  "Late / replayed event": "#E3A23A",
  "Identity mismatch": "#B93A34",
};

export default function ExceptionsSection() {
  return (
    <section
      id="exceptions"
      className="w-full border-t border-[#E3E8F1] py-[56px] md:py-[68px]"
      style={{
        background:
          "linear-gradient(105deg, #F5F2FE 0%, #FAF9FF 40%, #FFFFFF 100%)",
      }}
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] xl:grid-cols-[530px_1fr] gap-10 lg:gap-[48px] items-start">
          {/* Left Sticky Header */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] whitespace-nowrap">
                R09 · EXCEPTIONS
              </span>
              <span className="h-[1px] flex-1 max-w-[72px] bg-[#DCD3FC]" />
            </div>
            <h2 className="text-[30px] md:text-[36px] xl:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-4 xl:whitespace-nowrap">
              What if the referral does not
              <br className="hidden xl:inline" /> move forward as
              <br className="hidden xl:inline" /> expected?
            </h2>
            <p className="text-[15px] font-normal leading-[24.8px] text-[#5B6678] xl:whitespace-nowrap">
              The responsible organization resolves the problem through its
              <br className="hidden xl:inline" /> authorized channels. A missing
              or disputed event does not
              <br className="hidden xl:inline" /> establish a decision.
            </p>
          </div>

          {/* Right Borderless 11-Row Exception Table + Safe Fallback Banner */}
          <div className="flex flex-col gap-6 min-w-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b-[1.5px] border-[#243B73]">
                    <th className="pb-3 pr-4 text-[11px] font-bold leading-[16px] tracking-[0.1em] uppercase text-[#243B73] w-[30%]">
                      Exception
                    </th>
                    <th className="pb-3 px-4 text-[11px] font-bold leading-[16px] tracking-[0.1em] uppercase text-[#243B73] w-[31%]">
                      Meaning
                    </th>
                    <th className="pb-3 pl-4 text-[11px] font-bold leading-[16px] tracking-[0.1em] uppercase text-[#243B73] w-[39%]">
                      Owner / permitted recovery
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E8F1]">
                  {EXCEPTION_ROWS.map((row) => (
                    <tr key={row.name}>
                      <td className="py-4 pr-4 text-[13.5px] font-bold leading-[20px] text-[#243B73] align-top">
                        <span className="inline-flex items-center gap-2.5">
                          <span
                            className="w-[7px] h-[7px] rounded-full shrink-0"
                            style={{
                              backgroundColor:
                                DOT_COLOR[row.name] ?? "#9AA6C0",
                            }}
                          />
                          <span>{row.name}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4 text-[13px] font-normal leading-[20px] text-[#5B6678] align-top">
                        {row.meaning}
                      </td>
                      <td className="py-4 pl-4 text-[13px] font-normal leading-[20px] text-[#273444] align-top">
                        {row.owner}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Safe Fallback Navy Banner */}
            <div className="bg-[#243B73] rounded-[14px] px-[22px] py-[18px] flex items-start gap-3.5 text-white">
              <Image
                src="/referral-intake-routing/icons/exc-lock.svg"
                alt=""
                width={20}
                height={20}
                className="w-[20px] h-[20px] mt-[2px] shrink-0 brightness-0 invert"
              />
              <div>
                <div className="text-[14px] font-bold leading-[22px] text-white mb-0.5">
                  Safe fallback
                </div>
                <p className="text-[13.5px] font-normal leading-[21.6px] text-[#D6DDF5]">
                  Explain uncertainty and identify the responsible owner. No
                  retry, resend, reroute, clinical triage or data submission on
                  the public page. No response-time promise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
