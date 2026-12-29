import Image from "next/image";
import Link from "next/link";
import { RELATED_GUIDANCE_ITEMS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function RelatedGuidance() {
  return (
    <section
      className={`${fontInter} w-full bg-white py-[50px]`}
      aria-labelledby="related-guidance-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[516fr_774fr] lg:gap-[50px]">
          <div className="max-w-[760px]">
            <h2
              id="related-guidance-heading"
              className={`${fontPoppins} text-[32px] font-bold leading-[1.08] tracking-[-1.47px] text-[#16245a] sm:text-[42px]`}
            >
              Related guidance
            </h2>
            <p className="mt-3 text-[17px] leading-[27.2px] text-[#5b6678]">
              Independently released resources only. Pages awaiting release are
              listed as status, not links.
            </p>
          </div>

          <ul className="border-t-[1.6px] border-[#16245a]">
            {RELATED_GUIDANCE_ITEMS.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-4 border-b border-[#e3e8f2] py-[18px] sm:flex-row sm:items-center sm:gap-[22px]"
              >
                <div
                  className="relative h-[84px] w-[120px] shrink-0 overflow-hidden rounded-[16px]"
                  style={{ backgroundImage: item.gradient }}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="120px"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3
                    className={`${fontPoppins} text-[19px] font-semibold leading-normal text-[#16245a]`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[23.2px] text-[#4a5470]">
                    {item.description}
                  </p>
                </div>

                {item.published && item.href ? (
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#7657e8] px-[18px] text-[14px] font-semibold text-white transition-colors hover:bg-[#6444db] sm:self-center"
                  >
                    <span>{item.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <span className="inline-flex min-h-[32.8px] shrink-0 items-center self-start rounded-full border border-dashed border-[#c7cee0] px-3 py-2 text-[12.5px] font-semibold text-[#8a92ac] sm:self-center">
                    Not yet published
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-[40px] grid grid-cols-1 overflow-hidden rounded-[20px] md:grid-cols-2">
          <div className="flex items-start gap-3 bg-[#e0553e] px-[22px] py-[20px]">
            <Image
              src="/help-search-permissions/icon-notice-emergency.svg"
              alt=""
              width={22}
              height={22}
              className="mt-0.5 h-[22px] w-[22px] shrink-0"
            />
            <p className="text-[14.5px] leading-[23.2px] text-white">
              This help search is not a medical or emergency service. For an
              emergency, contact local emergency services.
            </p>
          </div>

          <div className="flex items-start gap-3 bg-[#16245a] px-[22px] py-[20px]">
            <Image
              src="/help-search-permissions/icon-notice-boundary.svg"
              alt=""
              width={22}
              height={22}
              className="mt-0.5 h-[22px] w-[22px] shrink-0"
            />
            <p className="text-[14.5px] leading-[23.2px] text-[#dde3f7]">
              Reading public help or choosing an audience does not establish
              identity or grant, change or revoke access to another person’s
              information.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
