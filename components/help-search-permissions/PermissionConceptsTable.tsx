import { PERMISSION_CONCEPTS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function PermissionConceptsTable() {
  return (
    <section
      className={`${fontInter} w-full bg-gradient-to-b from-[#f3effe] to-white py-[50px]`}
      aria-labelledby="permission-concepts-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <div className="grid grid-cols-1 items-end gap-5 lg:grid-cols-2 lg:gap-[40px]">
          <h2
            id="permission-concepts-heading"
            className={`${fontPoppins} text-[30px] font-bold leading-[1.08] tracking-[-1.47px] text-[#16245a] sm:text-[38px] lg:text-[42px]`}
          >
            What public help can explain — and what it never shows
          </h2>
          <p className="text-[16.5px] leading-[26.4px] text-[#4a5470]">
            Eight permission concepts from the page specification. General
            information, not legal advice or account instructions.
          </p>
        </div>

        <div className="mt-[30px] overflow-hidden rounded-[24px] border border-[#e3e8f2] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr>
                  <th
                    className={`${fontPoppins} w-[240px] bg-[#16245a] px-[20px] py-[18px] text-[15px] font-semibold uppercase tracking-[1.2px] text-white`}
                  >
                    Concept
                  </th>
                  <th className="w-1/2 bg-[#e6fbf3] px-[20px] py-[18px] text-[13px] font-bold uppercase tracking-[1.04px] text-[#14563f]">
                    Can explain
                  </th>
                  <th className="w-1/2 bg-[#fff1ee] px-[20px] py-[18px] text-[13px] font-bold uppercase tracking-[1.04px] text-[#9a3412]">
                    Never inferred or shown
                  </th>
                </tr>
              </thead>
              <tbody>
                {PERMISSION_CONCEPTS.map((row) => (
                  <tr
                    key={row.concept}
                    className="border-t border-[#e3e8f2] align-top"
                  >
                    <td
                      className={`${fontPoppins} bg-[#fafbfe] px-[20px] py-4 text-[15px] font-semibold text-[#16245a]`}
                    >
                      {row.concept}
                    </td>
                    <td className="px-[20px] py-4 text-[14.5px] leading-[23.2px] text-[#14563f]">
                      <span className="font-bold text-[#1f8a66]">✓ </span>
                      <span>{row.canExplain}</span>
                    </td>
                    <td className="px-[20px] py-4 text-[14.5px] leading-[23.2px] text-[#7e2a1d]">
                      <span className="font-bold text-[#e0553e]">✕ </span>
                      <span>{row.neverShown}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-4 rounded-[18px] border-[1.6px] border-[#16245a] px-[22px] py-[18px] text-[15px] leading-[24px] text-[#16245a]">
          <strong className={`${fontPoppins} font-bold`}>Hard boundary.</strong>
          <span>
            {" "}
            Public search has no read or write path to permission, account,
            patient or delegated-access stores.
          </span>
        </div>
      </div>
    </section>
  );
}
