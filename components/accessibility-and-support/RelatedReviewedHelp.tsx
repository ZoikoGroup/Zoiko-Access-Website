import Image from "next/image";
import Link from "next/link";
import { RELATED_REVIEWED_HELP_CARDS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function RelatedReviewedHelp() {
  return (
    <section
      id="related-reviewed-help"
      className={`${fontInter} w-full scroll-mt-20 bg-gradient-to-b from-white to-[#efeaff] py-12 lg:py-[50px]`}
      aria-labelledby="related-reviewed-help-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        {/* Gradient banner card */}
        <div
          className="flex flex-col items-start justify-between gap-6 rounded-[24px] px-6 py-8 sm:px-10 sm:py-9 lg:flex-row lg:items-center"
          style={{
            backgroundImage:
              "linear-gradient(148.11deg, rgb(75, 51, 194) 6.17%, rgb(66, 103, 213) 93.83%)",
          }}
        >
          <div>
            <h2
              id="related-reviewed-help-heading"
              className={`${fontPoppins} text-[26px] font-semibold leading-tight text-white sm:text-[30px]`}
            >
              Related reviewed help
            </h2>
            <p className="mt-[6px] text-[15px] leading-6 text-[#e6e3ff]">
              Continue with published Help Center resources. Pages awaiting
              release are shown as status, not links.
            </p>
          </div>

          <Link
            href="/help-center"
            className="inline-flex min-h-[50px] shrink-0 items-center gap-[10px] rounded-[12px] bg-white px-[22px] text-[15px] font-semibold text-[#7657e8] transition-colors hover:bg-[#f7f4ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Back to Help Center</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* 4 related cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_REVIEWED_HELP_CARDS.map((card) => (
            <article
              key={card.title}
              className="flex flex-col gap-2 rounded-[20px] border-[0.8px] border-[#e6e8f2] bg-white p-[22px]"
            >
              <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] bg-[#f3effe]">
                <Image
                  src={card.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px]"
                />
              </span>

              <h3
                className={`${fontPoppins} pt-0.5 text-[17px] font-semibold leading-snug text-[#16245a]`}
              >
                {card.title}
              </h3>

              <p className="text-[14px] leading-[22.4px] text-[#4a5470]">
                {card.description}
              </p>

              <div className="mt-auto pt-3">
                {card.href && card.ctaLabel ? (
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-[6px] text-[14px] font-semibold text-[#7657e8] transition-colors hover:text-[#5d3fd6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7657e8]"
                  >
                    <span>{card.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-[6px] rounded-full bg-[#fff6d9] px-[10px] py-1">
                    <span
                      className="h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#e0a800]"
                      aria-hidden="true"
                    />
                    <span className="text-[12px] font-semibold leading-none text-[#7a6a2a]">
                      {card.statusLabel}
                    </span>
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom notices + Back to topic list anchor */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2">
          <div className="flex items-center gap-2">
            <Image
              src="/accessibility-and-support/icon-footer-warning.svg"
              alt=""
              width={16}
              height={22}
              className="h-[22px] w-4 shrink-0"
            />
            <span className="text-[13.5px] leading-[21.6px] text-[#6a7390]">
              Not a medical or emergency service.
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Image
              src="/accessibility-and-support/icon-footer-lock.svg"
              alt=""
              width={16}
              height={22}
              className="h-[22px] w-4 shrink-0"
            />
            <span className="text-[13.5px] leading-[21.6px] text-[#6a7390]">
              No health or disability details needed.
            </span>
          </div>
        </div>

        <div className="mt-4 flex justify-center">
          <a
            href="#find-help-by-topic"
            className="inline-flex items-center gap-[6px] text-[13.5px] font-semibold text-[#7657e8] underline decoration-solid underline-offset-4 transition-colors hover:text-[#5d3fd6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7657e8]"
          >
            <Image
              src="/accessibility-and-support/icon-footer-arrow-up.svg"
              alt=""
              width={16}
              height={22}
              className="h-[22px] w-4 shrink-0"
            />
            <span>Back to topic list</span>
          </a>
        </div>
      </div>
    </section>
  );
}
