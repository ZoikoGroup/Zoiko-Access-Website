import Image from "next/image";
import { ACCOUNTABILITY_ROWS, OUTCOME_STEPS } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function AccountabilitySection() {
  return (
    <section
      id="accountability"
      className={`${fontInter} w-full scroll-mt-20 bg-gradient-to-b from-[#eef1fb] to-[#fbfbfe] py-16 lg:py-[100px]`}
      aria-labelledby="accountability-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <p
          className={`${fontMono} text-[12px] font-semibold uppercase tracking-[0.96px] text-[#4267d5]`}
        >
          Accountability
        </p>

        <h2
          id="accountability-heading"
          className={`${fontPoppins} mt-3 text-[34px] font-bold leading-[1.08] tracking-[-1.1px] text-[#16245a] sm:text-[40px] lg:text-[44px] lg:leading-[47.52px] lg:tracking-[-1.54px]`}
        >
          Who is responsible?
        </h2>

        <p className="mt-[14px] max-w-[680px] text-[16.5px] leading-[1.6] text-[#4a5470] lg:text-[17px] lg:leading-[27.2px]">
          Each organization answers for its own decisions. Reading public help
          never makes Zoiko Access the decision-maker.
        </p>

        {/* Left diagram + Right accountability matrix */}
        <div className="mt-[34px] grid grid-cols-1 items-center gap-10 lg:grid-cols-[520fr_780fr]">
          <div className="mx-auto w-full max-w-[520px] rounded-[26px] bg-white p-3 drop-shadow-[0_26px_30px_rgba(22,36,90,0.1)]">
            <Image
              src="/payers-labs-pharmacies/illustration-accountability-hub.svg"
              alt="Diagram showing Payer, Laboratory, Clinician, Pharmacy roles separated from Zoiko Access Help Center"
              width={496}
              height={408}
              className="h-auto w-full"
            />
          </div>

          <div className="overflow-x-auto rounded-[22px] border-[0.8px] border-[#e5e8f1] bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-[#16245a] text-white">
                  <th
                    scope="col"
                    className="w-[34%] px-[18px] py-4 text-[12px] font-semibold uppercase tracking-[0.72px]"
                  >
                    Actor
                  </th>
                  <th
                    scope="col"
                    className="w-[33.5%] px-[18px] py-4 text-[12px] font-semibold uppercase tracking-[0.72px]"
                  >
                    Responsible for
                  </th>
                  <th
                    scope="col"
                    className="w-[32.5%] px-[18px] py-4 text-[12px] font-semibold uppercase tracking-[0.72px]"
                  >
                    Not inferred
                  </th>
                </tr>
              </thead>
              <tbody>
                {ACCOUNTABILITY_ROWS.map((row) => (
                  <tr
                    key={row.actor}
                    className={`border-t-[0.8px] border-[#e5e8f1] align-top ${
                      row.highlighted ? "bg-[#f7f5ff]" : "bg-white"
                    }`}
                  >
                    <th
                      scope="row"
                      className="px-[18px] py-4 font-normal text-[#16245a]"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#eef1fb]">
                          <Image
                            src={row.icon}
                            alt=""
                            width={17}
                            height={17}
                            className="h-[17px] w-[17px]"
                          />
                        </span>
                        <span
                          className={`${fontPoppins} text-[15px] font-semibold leading-snug text-[#16245a]`}
                        >
                          {row.actor}
                        </span>
                      </div>
                    </th>
                    <td className="px-[18px] py-4 text-[14.5px] leading-[23.2px] text-[#4a5470]">
                      {row.responsibleFor}
                    </td>
                    <td className="px-[18px] py-4 text-[14.5px] leading-[23.2px] text-[#8a4a3a]">
                      {row.notInferred}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom 3-step horizontal flow */}
        <h2
          className={`${fontPoppins} mt-20 text-[34px] font-bold leading-[1.08] tracking-[-1.1px] text-[#16245a] sm:text-[40px] lg:text-[44px] lg:leading-[47.52px] lg:tracking-[-1.54px]`}
        >
          From a request to a confirmed outcome
        </h2>

        <ol className="relative mt-10 grid grid-cols-1 lg:grid-cols-3">
          {OUTCOME_STEPS.map((step, index) => {
            const isDark = Boolean(step.dark);
            const roundingClass =
              index === 0
                ? "rounded-t-[22px] lg:rounded-tr-none lg:rounded-l-[22px]"
                : index === OUTCOME_STEPS.length - 1
                  ? "rounded-b-[22px] lg:rounded-bl-none lg:rounded-r-[22px]"
                  : "";

            return (
              <li
                key={step.title}
                className={`relative flex min-h-[210px] flex-col border-[0.8px] py-[30px] pl-[30px] pr-[34px] lg:min-h-[224.4px] ${roundingClass} ${
                  isDark
                    ? "border-[#16245a] bg-[#16245a]"
                    : "border-[#e5e8f1] bg-white"
                }`}
              >
                <div className="h-[46px]" aria-hidden="true" />

                <h3
                  className={`${fontPoppins} pt-3 text-[18px] font-semibold leading-snug ${
                    isDark ? "text-white" : "text-[#16245a]"
                  }`}
                >
                  {step.title}
                </h3>

                <p
                  className={`pt-2 text-[14.5px] leading-[23.2px] ${
                    isDark ? "text-[#c9d2ee]" : "text-[#4a5470]"
                  }`}
                >
                  {step.description}
                </p>

                {index < OUTCOME_STEPS.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute -right-[16.5px] top-[96px] z-10 hidden h-[33px] w-[33px] rotate-45 border-r-[0.8px] border-t-[0.8px] border-[#e5e8f1] bg-white lg:block"
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
