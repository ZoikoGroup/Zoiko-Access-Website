import Image from "next/image";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { fontPoppins } from "./fonts";

const TRUST_STRIP = [
  {
    icon: "/patient-access/icon-strip-1.svg",
    text: "A request is not a confirmed visit.",
  },
  {
    icon: "/patient-access/icon-strip-2.svg",
    text: "The responsible scheduler confirms.",
  },
  {
    icon: "/patient-access/icon-strip-3.svg",
    text: "No patient data is collected on this page.",
  },
] as const;

export default function PatientAccessHero() {
  return (
    <section className="w-full bg-white px-4 pt-2 sm:px-6 lg:px-[50px]">
      <div className="mx-auto max-w-[1340px]">
        {/* Hero Card */}
        <div className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#2D3F86_0%,#5A49C9_100%)] lg:min-h-[714px] lg:rounded-[32px]">
          <Image
            src="/patient-access/hero-scheduling-review.webp"
            alt="Clinician reviewing scheduling information with a colleague"
            fill
            priority
            sizes="(min-width: 1280px) 1340px, 100vw"
            className="object-cover"
          />

          <div
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(26,43,87,0.96)_0%,rgba(36,59,115,0.88)_38%,rgba(45,72,143,0.62)_54%,rgba(66,103,213,0.35)_70%,rgba(118,87,232,0.15)_100%)]"
            aria-hidden="true"
          />

          <span
            className={`${fontPoppins} absolute right-5 top-5 z-10 rounded-full bg-[rgba(26,43,87,0.6)] px-3 py-1 text-[11px] font-normal leading-[17.6px] text-white backdrop-blur-[4px]`}
          >
            Illustrative image
          </span>

          <div className="relative z-10 flex max-w-[720px] flex-col justify-center px-6 py-12 sm:px-12 lg:p-16 lg:pb-24">
            <div className="flex items-center gap-2.5 pb-4">
              <span className="h-[2px] w-7 bg-[#9DB3F5]" aria-hidden="true" />
              <span
                className={`${fontPoppins} text-[11.5px] font-semibold uppercase leading-[18.4px] tracking-[0.16em] text-[#C9D4FF]`}
              >
                Hospitals &amp; Clinics / Scheduling &amp; Patient Access
              </span>
            </div>

            <h1
              className={`${fontPoppins} text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px] lg:text-[58px] lg:leading-[60.9px]`}
            >
              Clearer patient access.{" "}
              <span className="text-[#C7B8FF]">
                The scheduler owns the booking.
              </span>
            </h1>

            <p
              className={`${fontPoppins} pt-5 text-[16px] font-normal leading-[26px] text-[#DCE3FA] lg:text-[17px] lg:leading-[27.2px]`}
            >
              Zoiko Access is designed to help authorized organizations
              coordinate patient access requests and source-reported updates.
              The responsible facility retains control of scheduling,
              appointment decisions and its own records.
            </p>

            <div className="mt-6 flex items-start gap-2.5 rounded-[14px] border border-white/[0.22] bg-white/10 px-4 py-3 backdrop-blur-[6px]">
              <Image
                src="/patient-access/icon-hero-info.svg"
                alt=""
                width={17}
                height={17}
                aria-hidden="true"
                className="mt-0.5 shrink-0"
              />
              <p
                className={`${fontPoppins} text-[13.5px] leading-[21.6px] text-white`}
              >
                <strong className="font-semibold">
                  Informational overview.
                </strong>{" "}
                <span className="font-normal text-[#DCE3FA]">
                  This page does not display actual availability or make, change
                  or cancel appointments.
                </span>
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <SmoothHashLink
                href="#coordination-model"
                className={`${fontPoppins} inline-flex items-center gap-2 rounded-full border border-transparent bg-white px-6 py-4 text-[14px] font-semibold leading-[14px] text-[#243B73] transition-opacity hover:opacity-90`}
              >
                <span>Explore the scheduling journey</span>
                <Image
                  src="/patient-access/icon-hero-arrow.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
              </SmoothHashLink>

              <SmoothHashLink
                href="#readiness"
                className={`${fontPoppins} inline-flex items-center rounded-full border border-white/[0.45] px-6 py-4 text-[14px] font-semibold leading-[14px] text-white transition-colors hover:bg-white/10`}
              >
                Review institutional readiness
              </SmoothHashLink>
            </div>
          </div>
        </div>

        {/* Overlapping 3-Item Trust Strip */}
        <div className="relative z-20 mx-auto -mt-8 max-w-[1183px] px-2 sm:px-6 lg:-mt-9">
          <div className="grid grid-cols-1 divide-y divide-[#E3E8F1] rounded-[20px] bg-white shadow-[0_20px_50px_rgba(36,59,115,0.14)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {TRUST_STRIP.map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-3.5 px-6 py-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#EEEAFE]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </div>
                <p
                  className={`${fontPoppins} text-[14px] font-semibold leading-[22px] text-[#243B73]`}
                >
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
