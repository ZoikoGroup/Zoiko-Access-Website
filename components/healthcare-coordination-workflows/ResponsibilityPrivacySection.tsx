import { RESPONSIBILITY_ROWS } from "./data";

export default function ResponsibilityPrivacySection() {
  return (
    <section className="w-full bg-white py-[72px] md:py-[88px]">
      <div className="mx-auto max-w-[1320px] px-6">
        {/* Header */}
        <div className="max-w-[680px] mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Responsibility &amp; privacy
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            Make responsibility explicit.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678]">
            Each workflow has teams responsible for its decisions and records. A
            coordination layer may help approved steps move between systems; it
            does not transfer clinical authority.
          </p>
        </div>

        {/* Table Card */}
        <div className="bg-white border border-[#E3E8F1] rounded-[16px] overflow-hidden shadow-[0px_10px_28px_-16px_rgba(36,59,115,0.12)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#F6F9FC] border-b border-[#E3E8F1]">
                  <th className="py-4 px-6 text-[12px] font-semibold leading-[19.2px] tracking-[0.1em] uppercase text-[#5B6678] w-[24%]">
                    Actor
                  </th>
                  <th className="py-4 px-6 text-[12px] font-semibold leading-[19.2px] tracking-[0.1em] uppercase text-[#5B6678] w-[38%]">
                    Authority
                  </th>
                  <th className="py-4 px-6 text-[12px] font-semibold leading-[19.2px] tracking-[0.1em] uppercase text-[#5B6678] w-[38%]">
                    Does not imply
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E8F1]">
                {RESPONSIBILITY_ROWS.map((row) => (
                  <tr
                    key={row.actor}
                    className="hover:bg-[#FAFBFD] transition-colors"
                  >
                    <td className="py-4 px-6 text-[14px] font-semibold leading-[22.4px] text-[#243B73] align-top">
                      {row.actor}
                    </td>
                    <td className="py-4 px-6 text-[14px] font-normal leading-[22.4px] text-[#273444] align-top">
                      {row.authority}
                    </td>
                    <td className="py-4 px-6 text-[14px] font-normal leading-[22.4px] text-[#273444] align-top">
                      <span className="text-[#B8C0CF] mr-2 font-semibold">
                        ✕
                      </span>
                      {row.doesNotImply}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
