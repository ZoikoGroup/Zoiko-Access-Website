import Image from "next/image";
import Link from "next/link";
import { ACCESSIBILITY_RELATED_ITEMS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function AccessibilityRelatedGuidance() {
  return (
    <section
      className={`${fontInter} w-full bg-white py-[70px] lg:py-[90px]`}
      aria-labelledby="accessibility-related-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="accessibility-related-heading"
            className={`${fontPoppins} text-[34px] font-extrabold leading-[1.04] tracking-[-1.84px] text-[#120f3d] sm:text-[42px] lg:text-[46px] lg:leading-[47.84px]`}
          >
            Related guidance
          </h2>
          <p className="max-w-[460px] text-[16px] leading-[25.6px] text-[#2e3550]">
            Independently released resources only. Pages awaiting release are
            listed as status, not links.
          </p>
        </div>

        <div className="mt-[28px] grid grid-cols-1 gap-[18px] lg:grid-cols-3">
          {ACCESSIBILITY_RELATED_ITEMS.map((item) => (
            <article
              key={item.id}
              className="grid min-h-[200px] grid-cols-[120px_minmax(0,1fr)] overflow-hidden rounded-[22px] border-[1.6px] border-[#120f3d] bg-white sm:grid-cols-[150px_minmax(0,1fr)]"
            >
              <div
                className="relative h-full w-full"
                style={{ backgroundImage: item.gradient }}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="150px"
                />
              </div>

              <div className="flex flex-col gap-2 p-5">
                <h3
                  className={`${fontPoppins} text-[19px] font-bold leading-snug text-[#120f3d]`}
                >
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[23.2px] text-[#2e3550]">
                  {item.description}
                </p>

                <div className="mt-auto pt-2">
                  {item.published && item.href ? (
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#120f3d] px-4 text-[14px] font-bold text-[#936afc] transition-colors hover:bg-[#231d6b]"
                    >
                      <span>{item.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <span className="inline-flex rounded-[8px] bg-[#f6f9fc] px-[10px] py-[6px] text-[12.5px] font-bold text-[#4a5470]">
                      Not yet published
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-[30px] grid grid-cols-1 overflow-hidden rounded-[20px] border-[1.6px] border-[#120f3d] md:grid-cols-2">
          <div className="flex items-start gap-3 bg-[#936afc] px-[22px] py-[20px]">
            <Image
              src="/help-search-accessibility/icon-notice-emergency.svg"
              alt=""
              width={22}
              height={22}
              className="mt-0.5 h-[22px] w-[22px] shrink-0"
            />
            <p className="text-[15px] leading-[24px] text-white">
              This help search is not a medical or emergency service. For an
              emergency, contact local emergency services.
            </p>
          </div>

          <div className="flex items-start gap-3 border-t-[1.6px] border-[#120f3d] bg-white px-[22px] py-[20px] md:border-l-[1.6px] md:border-t-0">
            <Image
              src="/help-search-accessibility/icon-notice-privacy.svg"
              alt=""
              width={22}
              height={22}
              className="mt-0.5 h-[22px] w-[22px] shrink-0"
            />
            <p className="text-[15px] leading-[24px] text-[#120f3d]">
              You do not need to disclose a disability or medical condition to
              browse public help. Choosing a topic does not change your access
              rights.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
