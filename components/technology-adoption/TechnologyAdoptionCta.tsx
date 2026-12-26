import Image from "next/image";
import Link from "next/link";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { fontPoppins } from "./fonts";

export default function TechnologyAdoptionCta() {
  return (
    <section
      className={`relative w-full overflow-hidden bg-[#243B73] py-14 lg:py-16 ${fontPoppins}`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(255, 255, 255, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.06) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-10 px-5 sm:px-8 lg:flex-row lg:px-[50px]">
        <div className="max-w-[705px]">
          <div className="flex items-center gap-3">
            <span className="text-[12px] font-bold uppercase leading-[19.8px] tracking-[0.16em] text-[#C7B8FF]">
              SHEET 15
            </span>
            <span className="text-[12px] font-medium uppercase leading-[19.8px] tracking-[0.16em] text-[#A9B6E6]">
              / 15
            </span>
          </div>

          <h2 className="mt-3 text-[32px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[42px] lg:text-[48px] lg:leading-[52.8px]">
            Evaluate the technology approach before committing.
          </h2>

          <p className="mt-3.5 text-[15.5px] leading-[27.23px] text-[#D5DCF5] sm:text-[16.5px]">
            Review the evidence and responsibilities your organization would
            need to establish before considering adoption.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/hospitals-clinics"
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#4267D5] px-6 py-4 text-[14px] font-semibold leading-none text-white shadow-[6px_6px_0_0_#C7B8FF] transition-colors hover:bg-[#3556BA]"
            >
              <span>Explore Hospitals &amp; Clinics</span>
              <Image
                src="/technology-adoption/icon-cta-arrow.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4"
              />
            </Link>

            <SmoothHashLink
              href="#readiness"
              className="inline-flex items-center rounded-[4px] border border-white px-6 py-4 text-[14px] font-semibold leading-none text-white transition-colors hover:bg-white/10"
            >
              Return to readiness
            </SmoothHashLink>
          </div>
        </div>

        {/* Right dual circular portraits */}
        <div className="flex items-start justify-end gap-4">
          <div className="relative h-[145px] w-[145px] overflow-hidden rounded-full bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)] shadow-[0_0_0_8px_rgba(255,255,255,0.12)] sm:h-[180px] sm:w-[180px]">
            <Image
              src="/technology-adoption/circle-readiness.webp"
              alt="Clinical leadership team"
              fill
              sizes="(max-width: 640px) 145px, 180px"
              className="object-cover"
            />
          </div>

          <div className="mt-10 sm:mt-[60px]">
            <div className="relative h-[145px] w-[145px] overflow-hidden rounded-full bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)] shadow-[0_0_0_8px_rgba(255,255,255,0.12)] sm:h-[180px] sm:w-[180px]">
              <Image
                src="/technology-adoption/cta-secondary-team.webp"
                alt="Institutional implementation team"
                fill
                sizes="(max-width: 640px) 145px, 180px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
