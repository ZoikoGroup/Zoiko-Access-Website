import Image from "next/image";
import { ACCESSIBLE_ALTERNATIVES } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function AccessibleAlternatives() {
  return (
    <section
      id="accessible-alternatives"
      className={`${fontInter} w-full scroll-mt-20 py-16 lg:py-[96px]`}
      style={{
        backgroundImage:
          "linear-gradient(125.2deg, rgb(247, 245, 255) 8.49%, rgb(239, 234, 255) 54.15%, rgb(226, 217, 255) 91.51%)",
      }}
      aria-labelledby="accessible-alternatives-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[712.8fr_583.2fr] lg:gap-[44px]">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#7657e8]"
                aria-hidden="true"
              />
              <p className="text-[11.5px] font-semibold uppercase tracking-[1.61px] text-[#7657e8]">
                Read and navigate your way
              </p>
            </div>

            <h2
              id="accessible-alternatives-heading"
              className={`${fontPoppins} mt-[14px] text-[30px] font-semibold leading-[1.15] tracking-[-0.9px] text-[#16245a] sm:text-[36px] lg:text-[40px] lg:leading-[44.8px] lg:tracking-[-1.2px]`}
            >
              Accessible alternatives
            </h2>

            <p className="mt-[14px] max-w-[640px] text-[16px] leading-[1.6] text-[#4a5470] lg:text-[16.5px] lg:leading-[26.4px]">
              General guidance for reading, navigating and finding other
              formats. A specific format or file appears only when it has been
              verified.
            </p>

            <div className="mt-7 grid w-full grid-cols-1 gap-[14px] sm:grid-cols-2">
              {ACCESSIBLE_ALTERNATIVES.map((item) => (
                <article
                  key={item.code}
                  className="flex flex-col rounded-[18px] bg-white p-5 drop-shadow-[0_10px_13px_rgba(118,87,232,0.06)]"
                >
                  <div className="flex items-start justify-between gap-[10px]">
                    <div className="flex items-center gap-[10px]">
                      <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[12px] bg-[#f3effe]">
                        <Image
                          src={item.icon}
                          alt=""
                          width={19}
                          height={19}
                          className="h-[19px] w-[19px]"
                        />
                      </span>
                      <h3
                        className={`${fontPoppins} text-[16.5px] font-semibold leading-snug text-[#16245a]`}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <span
                      className={`${fontMono} shrink-0 pt-1 text-[11px] font-semibold text-[#a49bc9]`}
                    >
                      {item.code}
                    </span>
                  </div>

                  <p className="mt-[10px] text-[14px] leading-[22.4px] text-[#4a5470]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-4 flex w-full items-start gap-3 rounded-[14px] border-[0.8px] border-dashed border-[#bfb2f5] bg-white/70 px-4 py-[14px]">
              <Image
                src="/accessibility-and-support/icon-as-info-note.svg"
                alt=""
                width={22}
                height={22}
                className="mt-0.5 h-[22px] w-[22px] shrink-0"
              />
              <p className="text-[13.5px] leading-[21.6px] text-[#3a2e7a]">
                A general explanation is shown after review. A specific feature,
                format, downloadable file or device compatibility needs evidence
                before it is displayed.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-[584px] rounded-[28px] bg-white p-[14px] drop-shadow-[0_30px_35px_rgba(118,87,232,0.16)]">
              <Image
                src="/accessibility-and-support/illustration-alternatives-hub.svg"
                alt="Accessible alternatives diagram showing alternatives shown only when verified"
                width={556}
                height={466}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
