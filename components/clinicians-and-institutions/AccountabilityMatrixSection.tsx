import Image from "next/image";
import { ACCOUNTABILITY_ROWS, HANDOFF_STEPS } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function AccountabilityMatrixSection() {
  return (
    <section
      id="accountability"
      className={`${fontInter} w-full scroll-mt-24 bg-white py-16 lg:py-[90px]`}
      aria-labelledby="accountability-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <span
          className={`${fontMono} inline-flex rounded-full bg-[#eef1ff] px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.96px] text-[#4267d5]`}
        >
          Accountability
        </span>

        <h2
          id="accountability-heading"
          className={`${fontPoppins} mt-3 text-[34px] font-bold leading-[1.1] tracking-[-1.1px] text-[#16245a] sm:text-[40px] lg:text-[44px] lg:tracking-[-1.54px]`}
        >
          Who is responsible?
        </h2>

        <p className="mt-3 max-w-[700px] text-[16.5px] leading-[1.6] text-[#4a5470] lg:text-[17px]">
          Every role answers for its own decisions. No names, staff lists,
          patient records or live assignments appear here.
        </p>

        {/* Left Role Table + Right Sequence Card */}
        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[810fr_491fr]">
          <div className="overflow-x-auto rounded-[22px] border-[0.8px] border-[#e5e8f1] bg-white shadow-[0_12px_24px_rgba(22,36,90,0.06)]">
            <table className="w-full min-w-[660px] border-collapse text-left">
              <thead>
                <tr className="border-b-[1.6px] border-[#16245a] bg-white text-[#7883a4]">
                  <th
                    scope="col"
                    className="w-[30.5%] px-5 py-4 text-[11.5px] font-semibold uppercase tracking-[0.72px]"
                  >
                    Role
                  </th>
                  <th
                    scope="col"
                    className="w-[39%] px-5 py-4 text-[11.5px] font-semibold uppercase tracking-[0.72px]"
                  >
                    Responsibility
                  </th>
                  <th
                    scope="col"
                    className="w-[30.5%] px-5 py-4 text-[11.5px] font-semibold uppercase tracking-[0.72px]"
                  >
                    Not inferred
                  </th>
                </tr>
              </thead>
              <tbody>
                {ACCOUNTABILITY_ROWS.map((row) => (
                  <tr
                    key={row.role}
                    className={`border-t-[0.8px] border-[#e5e8f1] align-top ${
                      row.highlighted ? "bg-[#f6f4ff]" : "bg-white"
                    }`}
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 font-normal text-[#16245a]"
                    >
                      <div className="flex items-start gap-2.5">
                        <Image
                          src={row.icon}
                          alt=""
                          width={18}
                          height={18}
                          className="mt-0.5 h-[18px] w-[18px] shrink-0"
                        />
                        <span
                          className={`${fontPoppins} text-[15px] font-semibold leading-snug text-[#16245a]`}
                        >
                          {row.role}
                        </span>
                      </div>
                    </th>
                    <td className="px-5 py-4 text-[14.5px] leading-[1.6] text-[#4a5470]">
                      {row.responsibility}
                    </td>
                    <td className="px-5 py-4 text-[14.5px] leading-[1.6] text-[#8a4a3a]">
                      {row.notInferred}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="rounded-[24px] bg-[#16245a] p-[26px] text-white">
            <h3
              className={`${fontPoppins} text-[20px] font-semibold leading-snug text-white`}
            >
              Understand the referral and handoff sequence
            </h3>

            <span className="mt-3 inline-flex rounded-full bg-[#ffd27a]/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.66px] text-[#ffd27a]">
              Conceptual process — not a live tracker
            </span>

            <ol className="mt-6 flex flex-col">
              {HANDOFF_STEPS.map((step, index) => {
                const isLast = index === HANDOFF_STEPS.length - 1;
                return (
                  <li
                    key={step}
                    className={`relative flex items-start gap-4 ${
                      isLast ? "pb-2" : "pb-6"
                    }`}
                  >
                    {!isLast ? (
                      <span
                        className="absolute left-[14px] top-[30px] bottom-0 w-0 border-l-[1.6px] border-dashed border-[#3a54a0]"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span
                      className={`relative z-10 h-[30px] w-[30px] shrink-0 rounded-full ${
                        isLast ? "bg-[#a99bff]" : "bg-[#2e4486]"
                      }`}
                      aria-hidden="true"
                    />
                    <p className="pt-0.5 text-[15px] leading-[1.55] text-white">
                      {step}
                    </p>
                  </li>
                );
              })}
            </ol>

            <p className="mt-4 border-t-[0.8px] border-white/12 pt-3.5 text-[13.5px] leading-[1.6] text-[#aeb8da]">
              Not every process follows the same steps. This does not show that
              a request was received, reviewed or confirmed for anyone.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
