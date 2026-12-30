import Image from "next/image";
import { PRIVACY_SAFETY_CARDS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function PrivacySafetySection() {
  return (
    <section
      id="privacy-and-safety"
      className={`${fontInter} w-full scroll-mt-20 bg-white py-12 lg:py-[50px]`}
      aria-labelledby="privacy-safety-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#7657e8]"
                aria-hidden="true"
              />
              <p className="text-[11.5px] font-semibold uppercase tracking-[1.61px] text-[#7657e8]">
                Privacy and safety
              </p>
            </div>

            <h2
              id="privacy-safety-heading"
              className={`${fontPoppins} mt-[14px] text-[30px] font-semibold leading-[1.15] tracking-[-0.9px] text-[#16245a] sm:text-[36px] lg:text-[40px] lg:leading-[44.8px] lg:tracking-[-1.2px]`}
            >
              Keep personal details out of public help.
            </h2>

            <p className="mt-[14px] max-w-[640px] text-[16px] leading-[1.6] text-[#4a5470] lg:text-[16.5px] lg:leading-[26.4px]">
              You can use everything on this page without sharing who you are or
              anything about your health.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {PRIVACY_SAFETY_CARDS.map((card) => {
              const isAlert = card.variant === "alert";
              return (
                <article
                  key={card.title}
                  className={`flex items-start gap-[14px] rounded-[18px] border-[0.8px] px-5 py-[18px] ${
                    isAlert
                      ? "border-[#f5cfc5] bg-[#fffaf8]"
                      : "border-[#e6e8f2] bg-white"
                  }`}
                >
                  <span
                    className={`flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] ${
                      isAlert ? "bg-[#fff1ee]" : "bg-[#f3effe]"
                    }`}
                  >
                    <Image
                      src={card.icon}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                    />
                  </span>

                  <div className="flex flex-col">
                    <h3
                      className={`${fontPoppins} text-[15.5px] font-semibold leading-snug text-[#16245a]`}
                    >
                      {card.title}
                    </h3>
                    <p className="mt-[2px] text-[14px] leading-[22.4px] text-[#4a5470]">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
