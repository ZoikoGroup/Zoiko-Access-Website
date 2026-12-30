import Image from "next/image";
import { COMPATIBILITY_METRICS, PLANNED_ENVIRONMENTS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function TestedCompatibilitySection() {
  return (
    <section
      id="tested-compatibility"
      className={`${fontInter} w-full scroll-mt-20 bg-[#f7f8fc] py-12 lg:py-[50px]`}
      aria-labelledby="tested-compatibility-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[617.5fr_682.5fr]">
          {/* Left column explanation, current scope summary, and device illustration */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#7657e8]"
                aria-hidden="true"
              />
              <p className="text-[11.5px] font-semibold uppercase tracking-[1.61px] text-[#7657e8]">
                Evidence before claims
              </p>
            </div>

            <h2
              id="tested-compatibility-heading"
              className={`${fontPoppins} mt-[14px] text-[30px] font-semibold leading-[1.15] tracking-[-0.9px] text-[#16245a] sm:text-[36px] lg:text-[40px] lg:leading-[44.8px] lg:tracking-[-1.2px]`}
            >
              Tested compatibility and limitations
            </h2>

            <p className="mt-[14px] max-w-[640px] text-[16px] leading-[1.6] text-[#4a5470] lg:text-[16.5px] lg:leading-[26.4px]">
              Only browser and assistive-technology combinations that have
              actually been tested will be listed, with their versions and known
              limitations.
            </p>

            <div className="mt-6 flex w-full items-start gap-[14px] rounded-[18px] border-[0.8px] border-[#e6e8f2] bg-white p-5">
              <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#fff6d9]">
                <Image
                  src="/accessibility-and-support/icon-compatibility-pending.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px]"
                />
              </span>
              <div>
                <h3
                  className={`${fontPoppins} text-[16px] font-semibold leading-snug text-[#16245a]`}
                >
                  No tested combinations are published yet
                </h3>
                <p className="mt-1 text-[14px] leading-[22.4px] text-[#4a5470]">
                  Until testing is complete and approved, use the general
                  guidance above. This page makes no compatibility or
                  certification claim.
                </p>
              </div>
            </div>

            <div className="mt-[14px] grid w-full grid-cols-1 gap-[10px] sm:grid-cols-3">
              {COMPATIBILITY_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[14px] border-[0.8px] border-[#e6e8f2] bg-white px-[14px] py-3"
                >
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.63px] text-[#6a7390]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-[13.5px] font-semibold text-[#16245a]">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 w-full rounded-[28px] bg-white p-[14px] drop-shadow-[0_30px_35px_rgba(118,87,232,0.16)]">
              <Image
                src="/accessibility-and-support/illustration-test-evidence.svg"
                alt="Test evidence diagram marked not yet published across tablet and mobile devices"
                width={590}
                height={351}
                className="h-auto w-full"
              />
            </div>
          </div>

          {/* Right column planned test environments list */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between px-1">
              <span className="text-[12px] font-semibold uppercase tracking-[0.96px] text-[#6a7390]">
                Planned test environments
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-[0.96px] text-[#6a7390]">
                Status
              </span>
            </div>

            <ul className="mt-[10px] flex flex-col gap-[10px]">
              {PLANNED_ENVIRONMENTS.map((env) => (
                <li
                  key={env.title}
                  className="flex flex-col gap-3 rounded-[16px] border-[0.8px] border-[#e6e8f2] bg-white px-4 py-[14px] sm:flex-row sm:items-center sm:justify-between sm:gap-[14px]"
                >
                  <div className="flex items-center gap-[14px]">
                    <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#f3effe]">
                      <Image
                        src={env.icon}
                        alt=""
                        width={22}
                        height={22}
                        className="h-[22px] w-[22px]"
                      />
                    </span>

                    <div>
                      <p className="text-[15px] font-semibold leading-snug text-[#16245a]">
                        {env.title}
                      </p>
                      <p className="text-[13px] leading-[1.45] text-[#6a7390]">
                        {env.description}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-[6px] self-start rounded-full bg-[#fff6d9] px-[10px] py-1 sm:self-center">
                    <span
                      className="h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#e0a800]"
                      aria-hidden="true"
                    />
                    <span className="text-[13px] font-semibold leading-none text-[#6a7390]">
                      {env.status}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
