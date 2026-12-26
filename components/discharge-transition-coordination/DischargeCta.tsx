import Image from "next/image";
import Link from "next/link";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { fontPoppins } from "./fonts";
import { SectionEyebrow } from "./ui";

export default function DischargeCta() {
  return (
    <section className="w-full bg-[#243B73]">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-2">
        <div className="relative min-h-[280px] w-full overflow-hidden bg-[linear-gradient(135deg,#3A4FA0_0%,#6B55D8_100%)] lg:min-h-[512px]">
          <Image
            src="/discharge-transition-coordination/banner-stages-cta.webp"
            alt="Clinical care coordination"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(135deg,rgba(58,79,160,0.45)_0%,rgba(107,85,216,0.35)_100%)]"
            aria-hidden="true"
          />
        </div>

        <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:p-16">
          <SectionEyebrow tone="dark">T17 · NEXT STEP</SectionEyebrow>

          <h2
            className={`${fontPoppins} pt-3.5 text-[30px] font-bold leading-[1.25] tracking-[-0.02em] text-white sm:text-[36px] lg:text-[40px] lg:leading-[52px]`}
          >
            Start by clarifying the handoff and its next owner.
          </h2>

          <p
            className={`${fontPoppins} pb-7 pt-3.5 text-[15.5px] font-normal leading-[26.4px] text-[#D5DCF5] lg:text-[16px]`}
          >
            Review how organizations can evaluate evidence, responsibilities and
            permissions before considering a transition-coordination service.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/hospitals-clinics"
              className={`${fontPoppins} inline-flex items-center justify-center gap-2 rounded-[6px] bg-white px-6 py-4 text-[14px] font-semibold leading-[14px] text-[#243B73] transition-opacity hover:opacity-90`}
            >
              <span>Explore Hospitals &amp; Clinics</span>
              <Image
                src="/discharge-transition-coordination/icon-cta-arrow.svg"
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
            </Link>

            <SmoothHashLink
              href="#statuses"
              className={`${fontPoppins} inline-flex items-center justify-center rounded-[6px] border-[1.6px] border-white/60 px-6 py-4 text-[14px] font-semibold leading-[14px] text-white transition-colors hover:bg-white/10`}
            >
              Return to handoff evidence
            </SmoothHashLink>
          </div>
        </div>
      </div>
    </section>
  );
}
