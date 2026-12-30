import Image from "next/image";
import Link from "next/link";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function CliniciansHero() {
  return (
    <section
      className={`${fontInter} relative w-full overflow-hidden bg-[#121e54] pb-24 pt-14 text-white lg:pb-[116px] lg:pt-[76px]`}
      aria-labelledby="clinicians-hero-heading"
    >
      {/* Background texture and ambient indigo-violet mesh */}
      <Image
        src="/clinicians-and-institutions/hero-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0e1948]/45 via-transparent to-[#532fb8]/25"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
          {/* Left Content */}
          <div className="max-w-[600px]">
            <span
              className={`${fontMono} inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.96px] text-[#dce2fa] backdrop-blur-sm`}
            >
              Help Center topic
            </span>

            <h1
              id="clinicians-hero-heading"
              className={`${fontPoppins} mt-5 text-[40px] font-bold leading-[1.05] tracking-[-1.4px] text-white sm:text-[50px] lg:text-[56px] lg:leading-[58.8px] lg:tracking-[-1.96px]`}
            >
              Clinicians <span className="text-[#a99bff]">and</span>
              <br />
              <span className="text-[#a99bff]">Institutions</span>
            </h1>

            <p className="mt-5 max-w-[540px] text-[16.5px] leading-[1.6] text-[#e2e8fb] lg:text-[17.5px] lg:leading-[28px]">
              Understand who is responsible for referrals, how care teams
              coordinate through authorized processes, and what approved
              integrations can support.
            </p>

            <div className="mt-5 flex items-start gap-3 text-[14.5px] leading-[1.55] text-[#c9d2ee]">
              <Image
                src="/clinicians-and-institutions/icon-hero-notice.svg"
                alt=""
                width={22}
                height={22}
                className="mt-0.5 h-[22px] w-[22px] shrink-0"
              />
              <p className="max-w-[500px]">
                This public Help Center topic explains roles and boundaries. It
                does not submit referrals, display patient information or
                connect clinical systems.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#choose-a-topic"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 py-3 text-[14.5px] font-semibold text-[#16245a] shadow-[0_12px_24px_rgba(8,14,44,0.28)] transition-colors hover:bg-[#eef1fb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore roles and workflows</span>
                <span aria-hidden="true">→</span>
              </a>

              <Link
                href="/help-center"
                className="inline-flex min-h-[48px] items-center rounded-full border border-white/25 bg-white/[0.06] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Back to Help Center
              </Link>
            </div>
          </div>

          {/* Right Collage & Referral Concept Floating Card */}
          <div className="relative">
            <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-[1.08fr_1fr]">
              {/* Clinicians vertical card */}
              <div
                className="relative min-h-[250px] overflow-hidden rounded-[24px] sm:row-span-2 sm:min-h-[346px]"
                style={{
                  backgroundImage:
                    "linear-gradient(143.94422860610402deg, rgb(118, 87, 232) 7.735%, rgb(36, 59, 115) 92.265%)",
                }}
              >
                <Image
                  src="/clinicians-and-institutions/hero-clinicians.webp"
                  alt="Clinician typing on a laptop with stethoscope"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#16245a]/55 via-transparent to-[#16245a]/35"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex items-center gap-2.5 p-4">
                  <Image
                    src="/clinicians-and-institutions/icon-hero-clinicians.svg"
                    alt=""
                    width={30}
                    height={30}
                    className="h-[30px] w-[30px] shrink-0"
                  />
                  <span
                    className={`${fontPoppins} text-[14px] font-semibold text-white drop-shadow-sm`}
                  >
                    Clinicians
                  </span>
                </div>
              </div>

              {/* Institutions top-right card */}
              <div
                className="relative flex min-h-[165px] items-end overflow-hidden rounded-[24px]"
                style={{
                  backgroundImage:
                    "linear-gradient(156.1134846036137deg, rgb(66, 103, 213) 7.735%, rgb(36, 59, 115) 92.265%)",
                }}
              >
                <Image
                  src="/clinicians-and-institutions/hero-institutions.webp"
                  alt="Hospital reception lobby"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 300px"
                  className="object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16245a]/80 via-[#16245a]/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex items-center gap-2.5 p-4">
                  <Image
                    src="/clinicians-and-institutions/icon-hero-institutions.svg"
                    alt=""
                    width={30}
                    height={30}
                    className="h-[30px] w-[30px] shrink-0"
                  />
                  <span
                    className={`${fontPoppins} text-[14px] font-semibold text-white`}
                  >
                    Institutions
                  </span>
                </div>
              </div>

              {/* Care teams bottom-right card */}
              <div
                className="relative flex min-h-[165px] items-end overflow-hidden rounded-[24px]"
                style={{
                  backgroundImage:
                    "linear-gradient(158.07039776981412deg, rgb(91, 111, 216) 7.735%, rgb(22, 36, 90) 92.265%)",
                }}
              >
                <Image
                  src="/clinicians-and-institutions/hero-care-teams.webp"
                  alt="Care team clinician wearing surgical mask"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 300px"
                  className="object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16245a]/80 via-[#16245a]/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex items-center gap-2.5 p-4">
                  <Image
                    src="/clinicians-and-institutions/icon-hero-care-teams.svg"
                    alt=""
                    width={30}
                    height={30}
                    className="h-[30px] w-[30px] shrink-0"
                  />
                  <span
                    className={`${fontPoppins} text-[14px] font-semibold text-white`}
                  >
                    Care teams
                  </span>
                </div>
              </div>
            </div>

            {/* Referral concept overlay card */}
            <div className="relative z-20 mt-4 rounded-[20px] border-[0.8px] border-[#e5e8f1] bg-white p-4 shadow-[0_20px_40px_rgba(11,19,54,0.3)] sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0 sm:w-[266px]">
              <p
                className={`${fontMono} text-[10.5px] font-semibold uppercase tracking-[0.84px] text-[#7883a4]`}
              >
                Referral concept
              </p>

              <ul className="mt-3 space-y-2.5 text-[12.5px] leading-[1.4]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eef3ff] text-[11px] font-bold text-[#4267d5]">
                    1
                  </span>
                  <span className="font-medium text-[#16245a]">
                    Request sent through an authorized process
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fff1ee] text-[10px] font-bold text-[#b84a39]">
                    ✕
                  </span>
                  <span className="font-medium text-[#a34839]">
                    Not yet accepted or confirmed
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eef3ff] text-[11px] font-bold text-[#4267d5]">
                    2
                  </span>
                  <span className="font-medium text-[#16245a]">
                    Responsible team confirms its response
                  </span>
                </li>
              </ul>
            </div>

            <p className="mt-2.5 text-right text-[11px] text-[#c9d2ee]/80">
              Illustrative photos and concept
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
