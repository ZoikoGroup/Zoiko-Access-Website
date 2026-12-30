import Image from "next/image";
import Link from "next/link";
import {
  HERO_CARD_TOPICS,
  HERO_FEATURES,
  HERO_OVERLAY_BADGES,
} from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function AccessibilitySupportHero() {
  return (
    <section
      className={`${fontInter} relative w-full overflow-hidden pt-6 md:pt-[26px]`}
      aria-labelledby="accessibility-support-hero-title"
    >
      {/* Background gradient + subtle topographic wave layer matching Figma 2030:792 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/accessibility-and-support/hero-bg-gradient.webp"
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <Image
          src="/accessibility-and-support/hero-bg-waves.webp"
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 items-end gap-[30px] lg:min-h-[600px] lg:grid-cols-[622.25fr_687.74fr]">
          {/* Left column copy, CTAs, and 4 quick assurance icons */}
          <div className="flex flex-col items-start pb-10 pt-6 lg:pb-[70px] lg:pt-[40px]">
            <div className="flex items-center gap-2">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#7657e8]"
                aria-hidden="true"
              />
              <p className="text-[11.5px] font-semibold uppercase tracking-[1.61px] text-[#7657e8]">
                Help Center topic
              </p>
            </div>

            <h1
              id="accessibility-support-hero-title"
              className={`${fontPoppins} mt-[18px] text-[44px] font-bold leading-[1.02] tracking-[-2px] text-[#16245a] sm:text-[56px] lg:text-[70px] lg:leading-[71.4px] lg:tracking-[-3.15px]`}
            >
              <span className="block">Accessibility</span>
              <span className="block bg-gradient-to-r from-[#7657e8] to-[#4267d5] bg-clip-text text-transparent">
                and Support
              </span>
            </h1>

            <p className="mt-5 max-w-[560px] text-[16.5px] leading-[1.65] text-[#4a5470] sm:text-[18px] sm:leading-[29.7px]">
              Find ways to use public Zoiko Access guidance, navigate with
              assistive technology, and find available alternatives. You do not
              need to tell us about a disability or health condition to read this
              information.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#find-help-by-topic"
                className="inline-flex min-h-[50px] items-center gap-[10px] rounded-[12px] bg-[#7657e8] px-[22px] text-[15px] font-semibold text-white transition-colors hover:bg-[#6444db] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7657e8]"
              >
                <span>Find accessible help</span>
                <span aria-hidden="true">→</span>
              </a>

              <Link
                href="/help-center"
                className="inline-flex min-h-[50px] items-center gap-[10px] rounded-[12px] border-[0.8px] border-[#cdbffb] bg-white px-[22px] text-[15px] font-semibold text-[#7657e8] transition-colors hover:bg-[#f7f4ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7657e8]"
              >
                Back to Help Center
              </Link>
            </div>

            <div className="mt-[34px] grid max-w-[600px] grid-cols-2 gap-[14px] sm:grid-cols-4">
              {HERO_FEATURES.map((feature) => (
                <div
                  key={feature.label}
                  className="flex items-start gap-[10px]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl bg-[#f3effe]">
                    <Image
                      src={feature.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4"
                    />
                  </span>
                  <p className="text-[12.5px] leading-[17.5px] text-[#4a5470]">
                    {feature.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column arched portrait + floating overlay badges + tilted card */}
          <div className="relative flex min-h-[480px] w-full flex-col items-center justify-end lg:h-[600px] lg:items-start">
            <div
              className="relative h-[460px] w-full max-w-[577.7px] overflow-hidden rounded-tl-[180px] rounded-tr-[180px] lg:ml-[82.5px] lg:h-[570px] lg:w-[84%] lg:rounded-tl-[220px] lg:rounded-tr-[220px]"
              style={{
                backgroundImage:
                  "linear-gradient(170.13deg, rgb(185, 166, 255) 6.17%, rgb(118, 87, 232) 54.38%, rgb(66, 103, 213) 93.83%)",
              }}
            >
              <Image
                src="/accessibility-and-support/hero-portrait.webp"
                alt="Person using a keyboard and wireless earbuds at a laptop"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 578px"
              />
            </div>

            {/* Decorative vector overlay lines matching Figma 2030:862 */}
            <Image
              src="/accessibility-and-support/hero-overlay-lines.svg"
              alt=""
              width={688}
              height={600}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 hidden h-auto w-full lg:block"
            />

            {/* Floating white badges along left edge of portrait */}
            <div className="mt-4 flex flex-wrap justify-center gap-3 lg:mt-0">
              {HERO_OVERLAY_BADGES.map((badge) => (
                <div
                  key={badge.title}
                  className={`flex items-center gap-[10px] rounded-[14px] bg-white px-[14px] py-[10px] drop-shadow-[0_18px_20px_rgba(36,59,115,0.16)] lg:absolute ${badge.positionClass}`}
                >
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#f3effe]">
                    <Image
                      src={badge.icon}
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px]"
                    />
                  </span>
                  <div className="flex flex-col">
                    <p className="text-[13px] font-semibold leading-tight text-[#16245a]">
                      {badge.title}
                    </p>
                    <p className="text-[11px] font-medium leading-tight text-[#6a7390]">
                      {badge.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tilted top-right quick-topic preview card (Figma 2030:903) */}
            <div className="mt-4 mb-6 w-full max-w-[260px] lg:absolute lg:left-[427px] lg:top-[32px] lg:m-0 lg:w-[250px] lg:rotate-4">
              <div className="rounded-[20px] bg-white/95 p-4 shadow-[0_30px_60px_0_rgba(36,59,115,0.2)]">
                <p
                  className={`${fontPoppins} text-[15px] font-bold leading-snug text-[#16245a]`}
                >
                  Find help by topic
                </p>

                <div className="mt-[10px] flex h-[35px] items-center gap-2 rounded-[10px] bg-[#f7f8fc] px-[10px] py-2">
                  <Image
                    src="/accessibility-and-support/icon-card-search.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="h-[14px] w-[14px] shrink-0"
                  />
                  <span className="text-[12px] leading-[19.2px] text-[#6a7390]">
                    General topic words only
                  </span>
                </div>

                <div className="mt-[10px] grid grid-cols-2 gap-2">
                  {HERO_CARD_TOPICS.map((topic) => (
                    <a
                      key={topic.label}
                      href={topic.href}
                      className="flex flex-col items-start gap-[6px] rounded-[12px] bg-[#f3effe] p-[10px] transition-colors hover:bg-[#e8e0fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7657e8]"
                    >
                      <Image
                        src={topic.icon}
                        alt=""
                        width={18}
                        height={18}
                        className="h-[18px] w-[18px]"
                      />
                      <span className="text-[11.5px] font-semibold leading-tight text-[#16245a]">
                        {topic.label}
                      </span>
                    </a>
                  ))}
                </div>

                <div className="mt-[10px] rounded-[12px] bg-[#f3f4f8] p-[10px]">
                  <p
                    className={`${fontPoppins} text-[12px] font-bold leading-snug text-[#16245a]`}
                  >
                    Support status
                  </p>
                  <p className="mt-5 text-[11.5px] leading-[18.4px] text-[#4a5470]">
                    No verified channel listed
                  </p>
                </div>
              </div>
            </div>

            <span className="pointer-events-none absolute bottom-3 right-3 text-[11px] leading-[17.6px] text-white/85">
              Illustrative
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
