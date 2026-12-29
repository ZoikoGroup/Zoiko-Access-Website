import Image from "next/image";
import Link from "next/link";
import { HERO_BREADCRUMB_PILLS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function RecordsHero() {
  return (
    <section
      className={`${fontInter} relative w-full overflow-hidden pb-24 pt-12 sm:pb-28 lg:h-[624px] lg:pb-0 lg:pt-0`}
      style={{
        backgroundImage:
          "linear-gradient(158deg, rgb(66, 103, 213) 0%, rgb(36, 59, 115) 50%, rgb(22, 36, 90) 100%)",
      }}
      aria-labelledby="records-hero-heading"
    >
      <Image
        src="/help-search-records/hero-bg.webp"
        alt=""
        fill
        priority
        className="pointer-events-none object-cover object-center"
        sizes="100vw"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(22, 36, 90, 0.25) 0%, rgba(22, 36, 90, 0.35) 40%, rgba(18, 29, 75, 0.493) 55%, rgba(16, 26, 67, 0.635) 70%, rgba(14, 22, 58, 0.92) 100%)",
        }}
      />

      <p
        aria-hidden="true"
        className={`${fontPoppins} pointer-events-none absolute left-4 top-3 select-none whitespace-nowrap text-[92px] font-extrabold leading-none tracking-[-0.06em] text-transparent sm:left-10 sm:text-[156px] lg:left-[84px] lg:top-[15px] lg:text-[230px] lg:leading-[230px]`}
        style={{
          WebkitTextStroke: "1.4px rgba(255, 255, 255, 0.38)",
        }}
      >
        Records
      </p>

      <div className="relative mx-auto flex h-full w-full max-w-[1440px] flex-col justify-end px-4 sm:px-6 lg:px-[50px] lg:pb-[150px] lg:pt-[105px]">
        <div className="relative flex flex-col gap-[18px] pt-16 sm:pt-24 lg:pt-0">
          <div className="flex flex-wrap items-center gap-[10px]">
            {HERO_BREADCRUMB_PILLS.map((pill) =>
              "href" in pill && pill.href ? (
                <Link
                  key={pill.label}
                  href={pill.href}
                  className="rounded-[6px] border border-white/40 px-3 py-[7px] text-[12.5px] font-semibold uppercase tracking-[1.5px] text-white transition-colors hover:bg-white/10"
                >
                  {pill.label}
                </Link>
              ) : (
                <span
                  key={pill.label}
                  className="rounded-[6px] border border-white/40 px-3 py-[7px] text-[12.5px] font-semibold uppercase tracking-[1.5px] text-white"
                >
                  {pill.label}
                </span>
              ),
            )}
          </div>

          <h1
            id="records-hero-heading"
            className={`${fontPoppins} max-w-[900px] text-[52px] font-bold leading-[0.95] tracking-[-0.055em] text-white sm:text-[72px] lg:text-[96px] lg:leading-[91.2px]`}
          >
            Help search
          </h1>

          <p className="max-w-[620px] text-[16.5px] leading-[1.6] text-[#e4e8f7] sm:text-[19px] sm:leading-[30.4px]">
            Find reviewed public guidance about using Zoiko Access. This search
            cannot find, view, download or change your health records or anyone
            else’s.
          </p>

          <div className="mt-2 self-start lg:absolute lg:right-[62px] lg:top-[30px] lg:mt-0">
            <div className="flex size-[156px] -rotate-10 flex-col items-center justify-center rounded-full border border-dashed border-white/60 bg-white/10 p-4 text-center backdrop-blur-[10px] sm:size-[170px]">
              <span
                className={`${fontPoppins} text-[34px] font-extrabold leading-none tracking-[-0.68px] text-white`}
              >
                0
              </span>
              <span className="mt-1.5 text-[12px] font-bold uppercase leading-[17.55px] tracking-[1.04px] text-white sm:text-[13px]">
                records opened
                <br />
                by this search
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
