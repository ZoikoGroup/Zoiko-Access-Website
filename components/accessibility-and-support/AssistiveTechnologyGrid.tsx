import Image from "next/image";
import { ASSISTIVE_TECHNOLOGY_CARDS } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function AssistiveTechnologyGrid() {
  return (
    <section
      id="assistive-technology"
      className={`${fontInter} w-full scroll-mt-20 bg-white py-12 lg:py-[50px]`}
      aria-labelledby="assistive-technology-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div className="flex items-center gap-2">
          <span
            className="h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#7657e8]"
            aria-hidden="true"
          />
          <p className="text-[11.5px] font-semibold uppercase tracking-[1.61px] text-[#7657e8]">
            Use the tools you already rely on
          </p>
        </div>

        <h2
          id="assistive-technology-heading"
          className={`${fontPoppins} mt-[14px] text-[30px] font-semibold leading-[1.15] tracking-[-0.9px] text-[#16245a] sm:text-[36px] lg:text-[40px] lg:leading-[44.8px] lg:tracking-[-1.2px]`}
        >
          Assistive technology
        </h2>

        <p className="mt-[14px] max-w-[640px] text-[16px] leading-[1.6] text-[#4a5470] lg:text-[16.5px] lg:leading-[26.4px]">
          Use your own devices and settings. These are general guidance, not
          device-specific instructions or endorsements.
        </p>

        <div className="mt-[34px] grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ASSISTIVE_TECHNOLOGY_CARDS.map((card) => (
            <article
              key={card.code}
              className="flex flex-col overflow-hidden rounded-[20px] border-[0.8px] border-[#e6e8f2] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
            >
              <div className="px-[14px] pt-[14px]">
                <div
                  className="relative h-[190px] w-full overflow-hidden rounded-[14px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(158.45deg, rgb(185, 166, 255) 3.67%, rgb(118, 87, 232) 59.27%, rgb(66, 103, 213) 96.33%)",
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 404px"
                  />

                  <span className="absolute bottom-3 left-3 flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-white drop-shadow-[0_8px_10px_rgba(0,0,0,0.15)]">
                    <Image
                      src={card.icon}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                    />
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-2 px-5 pb-[22px] pt-[18px]">
                <div className="pb-1">
                  <p
                    className={`${fontMono} pb-1 text-[11px] font-semibold text-[#a49bc9]`}
                  >
                    {card.code}
                  </p>
                  <h3
                    className={`${fontPoppins} text-[18px] font-semibold leading-snug text-[#16245a]`}
                  >
                    {card.title}
                  </h3>
                </div>

                <p className="text-[14px] leading-[22.4px] text-[#4a5470]">
                  {card.description}
                </p>

                <div className="mt-auto pt-2">
                  <div className="flex flex-wrap items-center gap-2 border-t-[0.8px] border-dashed border-[#e6e8f2] pt-3">
                    <span className="text-[12.5px] leading-5 text-[#6a7390]">
                      Tested versions and limitations:
                    </span>
                    <span className="inline-flex items-center gap-[6px] rounded-full bg-[#fff6d9] px-[10px] py-1">
                      <span
                        className="h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#e0a800]"
                        aria-hidden="true"
                      />
                      <span className="text-[12px] font-semibold leading-none text-[#7a6a2a]">
                        Not yet published
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-[18px] text-center text-[13.5px] leading-[21.6px] text-[#6a7390]">
          Photos are illustrative.
        </p>
      </div>
    </section>
  );
}
