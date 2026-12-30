import Image from "next/image";
import Link from "next/link";
import { EXPLORE_MORE_TOPICS } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function ExploreMoreTopicsSection() {
  return (
    <section
      id="explore-more-topics"
      className={`${fontInter} w-full scroll-mt-20 bg-[#16245a] py-16 lg:py-[100px]`}
      aria-labelledby="explore-more-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[585fr_715fr]">
          {/* Left column heading and back link */}
          <div className="flex flex-col items-start">
            <p
              className={`${fontMono} text-[12px] font-semibold uppercase tracking-[0.96px] text-[#b7a6ff]`}
            >
              Keep going
            </p>

            <h2
              id="explore-more-heading"
              className={`${fontPoppins} mt-3 text-[34px] font-bold leading-[1.08] tracking-[-1.1px] text-white sm:text-[40px] lg:text-[44px] lg:leading-[47.52px] lg:tracking-[-1.54px]`}
            >
              Explore more Help Center topics
            </h2>

            <p className="mt-[14px] max-w-[680px] text-[16.5px] leading-[1.6] text-[#c9d2ee] lg:text-[17px] lg:leading-[27.2px]">
              Related guides appear as links only after they are released and
              checked.
            </p>

            <a
              href="#choose-a-topic"
              className="mt-5 inline-flex items-center gap-[6px] text-[13.5px] font-semibold text-[#b7a6ff] underline decoration-solid underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b7a6ff]"
            >
              <Image
                src="/payers-labs-pharmacies/icon-footer-arrow-up.svg"
                alt=""
                width={16}
                height={22}
                className="h-[22px] w-4 shrink-0"
              />
              <span>Back to topic list</span>
            </a>
          </div>

          {/* Right column list of topics */}
          <ul className="flex flex-col gap-[10px]">
            {EXPLORE_MORE_TOPICS.map((row) => (
              <li
                key={row.title}
                className="flex flex-col justify-between gap-4 rounded-[16px] border-[0.8px] border-white/12 bg-white/[0.06] px-[22px] py-[18px] sm:flex-row sm:items-center"
              >
                <div className="flex flex-col">
                  <p
                    className={`${fontPoppins} text-[16px] font-semibold leading-snug text-white`}
                  >
                    {row.title}
                  </p>
                  <p className="pt-0.5 text-[13px] leading-[20.8px] text-[#9aa6cc]">
                    {row.description}
                  </p>
                </div>

                {row.href && row.ctaLabel ? (
                  <Link
                    href={row.href}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full bg-white px-[18px] text-[14px] font-semibold text-[#16245a] transition-colors hover:bg-[#eef1fb] sm:self-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>{row.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-[6px] self-start rounded-full bg-[#fff6d9]/15 px-[10px] py-1 sm:self-center">
                    <span
                      className="h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#e0a800]"
                      aria-hidden="true"
                    />
                    <span className="text-[12px] font-semibold leading-none text-[#ffe7a0]">
                      {row.statusLabel}
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
