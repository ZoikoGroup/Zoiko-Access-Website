import Image from "next/image";
import Link from "next/link";
import { HERO_ARCH_CARDS } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function PayersLabsPharmaciesHero() {
  return (
    <section
      className={`${fontInter} relative w-full overflow-hidden pt-6 md:pt-[24px]`}
      aria-labelledby="payers-labs-pharmacies-hero-title"
    >
      <Image
        src="/payers-labs-pharmacies/hero-bg.webp"
        alt=""
        fill
        priority
        className="pointer-events-none object-cover object-center"
        sizes="100vw"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pb-8 pt-[30px] sm:px-8 lg:px-[50px] lg:pb-0">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[580.5fr_709.5fr] lg:gap-[50px]">
          {/* Left column copy */}
          <div className="flex flex-col items-start py-4 lg:py-0">
            <p
              className={`${fontMono} text-[12px] font-semibold uppercase tracking-[0.96px] text-[#4267d5]`}
            >
              Help Center topic
            </p>

            <h1
              id="payers-labs-pharmacies-hero-title"
              className={`${fontPoppins} mt-[14px] text-[44px] font-bold leading-none tracking-[-2px] sm:text-[56px] lg:text-[68px] lg:leading-[68px] lg:tracking-[-3.06px]`}
            >
              <span className="block text-[#4267d5]">Payers,</span>
              <span className="block text-[#7657e8]">Labs and</span>
              <span className="block text-[#16245a]">Pharmacies</span>
            </h1>

            <p className="mt-[22px] max-w-[600px] text-[16.5px] leading-[1.65] text-[#4a5470] sm:text-[18px] sm:leading-[29.7px]">
              Understand who can answer questions about healthcare benefits, who
              manages diagnostic results, and who is responsible for dispensing
              medication.
            </p>

            <div className="mt-5 flex w-full max-w-[600px] items-start gap-3 rounded-[14px] bg-[#f4f6fb] px-4 py-[14px]">
              <Image
                src="/payers-labs-pharmacies/icon-hero-notice.svg"
                alt=""
                width={22}
                height={22}
                className="mt-0.5 h-[22px] w-[22px] shrink-0"
              />
              <p className="text-[14px] leading-[22.4px] text-[#36405e]">
                This page explains roles and next steps; it does not check
                coverage, retrieve results, or process prescriptions.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#choose-a-topic"
                className="inline-flex min-h-[52px] items-center gap-[10px] rounded-full bg-[#16245a] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#22357c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16245a]"
              >
                <span>Explore roles and next steps</span>
                <span aria-hidden="true">→</span>
              </a>

              <Link
                href="/help-center"
                className="inline-flex min-h-[52px] items-center gap-[10px] rounded-full border-[0.8px] border-[#c9d0e4] bg-white px-6 text-[15px] font-semibold text-[#16245a] transition-colors hover:bg-[#f4f6fb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16245a]"
              >
                Back to Help Center
              </Link>
            </div>
          </div>

          {/* Right column staggered 3 arched pillar cards */}
          <div className="relative flex flex-col">
            <div className="grid grid-cols-1 items-end gap-[14px] sm:grid-cols-3 lg:h-[560px]">
              {HERO_ARCH_CARDS.map((card) => (
                <a
                  key={card.id}
                  href={card.href}
                  className={`group relative h-[360px] w-full overflow-hidden rounded-bl-[26px] rounded-br-[26px] rounded-tl-[200px] rounded-tr-[200px] shadow-[0_30px_60px_0_rgba(22,36,90,0.18)] transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267d5] ${card.heightClass}`}
                  style={{ backgroundImage: card.gradient }}
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    priority
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, 228px"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#16245a]/0 from-[45%] to-[#16245a]/85"
                  />

                  <div className="absolute inset-x-[14px] bottom-[18px] flex flex-col items-start">
                    <span className="flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-white">
                      <Image
                        src={card.icon}
                        alt=""
                        width={22}
                        height={22}
                        className="h-[22px] w-[22px]"
                      />
                    </span>

                    <span
                      className={`${fontPoppins} pt-[10px] text-[17px] font-semibold leading-snug text-white`}
                    >
                      {card.title}
                    </span>

                    <span className="text-[12.5px] leading-5 text-white/85">
                      {card.subtitle}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <p className="mt-2 pb-2 text-right text-[11px] leading-[17.6px] text-[#8a92ac]">
              Illustrative photos
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
