import { ACCESS_STATES, SEPARATE_CONDITIONS } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function AccessStatesSection() {
  return (
    <section
      id="access-states"
      className={`${fontInter} w-full scroll-mt-24 bg-[#f7f8fc] py-16 lg:py-[90px]`}
      aria-labelledby="access-states-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <span
          className={`${fontMono} inline-flex rounded-full bg-[#eef3ff] px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.96px] text-[#4267d5]`}
        >
          Permission, purpose and market
        </span>

        <h2
          id="access-states-heading"
          className={`${fontPoppins} mt-3 text-[34px] font-bold leading-[1.1] tracking-[-1.1px] text-[#16245a] sm:text-[40px] lg:text-[44px] lg:tracking-[-1.54px]`}
        >
          What is available and who can access it?
        </h2>

        <p className="mt-3 max-w-[700px] text-[16.5px] leading-[1.6] text-[#4a5470] lg:text-[17px]">
          The current state for this page is highlighted. Other states describe
          how verified services would be labeled.
        </p>

        {/* 8 State Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACCESS_STATES.map((item) => {
            const current = Boolean(item.isCurrent);
            return (
              <article
                key={item.title}
                className={`flex flex-col justify-between rounded-[20px] border-[0.8px] p-5 ${
                  current
                    ? "border-[#16245a] bg-[#16245a] text-white shadow-[0_14px_28px_rgba(22,36,90,0.18)]"
                    : "border-[#e5e8f1] bg-white text-[#16245a] shadow-[0_8px_18px_rgba(22,36,90,0.05)]"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: item.dotColor }}
                      aria-hidden="true"
                    />
                    <h3
                      className={`${fontPoppins} text-[15.5px] font-semibold leading-snug ${
                        current ? "text-white" : "text-[#16245a]"
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <p
                    className={`mt-2.5 text-[13.5px] leading-[1.6] ${
                      current ? "text-[#dce3fa]" : "text-[#4a5470]"
                    }`}
                  >
                    {item.quote}
                  </p>
                </div>

                {current ? (
                  <p
                    className={`${fontMono} mt-4 text-[10.5px] font-semibold uppercase tracking-[0.84px] text-[#9aa8d6]`}
                  >
                    Current state
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>

        {/* Separate Conditions Banner */}
        <div className="mt-5 rounded-[18px] bg-[#eef3ff] px-5 py-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="mr-1 text-[14px] font-semibold text-[#16245a]">
              Separate conditions:
            </span>
            {SEPARATE_CONDITIONS.map((condition) => (
              <span
                key={condition}
                className="inline-flex rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-[#4267d5]"
              >
                {condition}
              </span>
            ))}
          </div>

          <p className="mt-3 text-[13.5px] leading-[1.6] text-[#4a5470]">
            Public reading needs no sign-in. Each condition is checked separately
            by any authorized service, and a public resource link is never a
            grant of access.
          </p>
        </div>
      </div>
    </section>
  );
}
