import Image from "next/image";
import Link from "next/link";
import { RELATED_RECORD_GUIDANCE } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function RecordsRelatedGuidance() {
  return (
    <section
      className={`${fontInter} w-full bg-[#fffdf8] py-[70px] lg:py-[90px]`}
      aria-labelledby="records-related-guidance-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-[56px]">
          <div>
            <h2
              id="records-related-guidance-heading"
              className={`${fontPoppins} text-[34px] font-bold leading-[1.08] tracking-[-1.84px] text-[#16245a] sm:text-[42px] lg:text-[46px] lg:leading-[48.3px]`}
            >
              Related guidance
            </h2>
            <p className="mt-[14px] text-[16px] leading-[25.6px] text-[#4a5470]">
              Independently released resources only. Pages awaiting release are
              listed as status, not links.
            </p>

            <div className="mt-[26px] space-y-6 rounded-[18px] border-[1.6px] border-dashed border-[#cfc7b8] bg-[#fffdf8] px-6 py-7">
              <div className="flex items-start gap-3">
                <Image
                  src="/help-search-records/icon-related-emergency.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="mt-0.5 h-[22px] w-[22px] shrink-0"
                />
                <p className="text-[14.5px] leading-[23.2px] text-[#7e2a1d]">
                  This help search is not a medical or emergency service. For an
                  emergency, contact local emergency services.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Image
                  src="/help-search-records/icon-related-boundary.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="mt-0.5 h-[22px] w-[22px] shrink-0"
                />
                <p className="text-[14.5px] leading-[23.2px] text-[#3a2e7a]">
                  Reading public help does not establish record ownership,
                  verify identity, grant access or confirm a record exists.
                </p>
              </div>
            </div>
          </div>

          <ul>
            {RELATED_RECORD_GUIDANCE.map((item) => (
              <li
                key={item.id}
                className="border-b border-[#e7e3da] py-[22px] sm:pl-[86px]"
              >
                <h3
                  className={`${fontPoppins} text-[20px] font-semibold leading-normal text-[#16245a]`}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[23.2px] text-[#4a5470]">
                  {item.description}
                </p>

                <div className="mt-2.5">
                  {item.published && item.href ? (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#4267d5] underline underline-offset-4 transition-colors hover:text-[#16245a]"
                    >
                      <span>{item.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <span className="inline-flex rounded-[6px] bg-[#f1eee6] px-[10px] py-[5px] text-[12.5px] font-semibold text-[#8a92ac]">
                      Not yet published
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
