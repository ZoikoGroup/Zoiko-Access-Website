import Image from "next/image";
import type { CSSProperties } from "react";
import { fontPoppins } from "./fonts";

export const constellationBgStyle: CSSProperties = {
  backgroundColor: "#F6F9FC",
  backgroundImage:
    "linear-gradient(90deg, rgba(246, 249, 252, 0.94) 37%, rgba(66, 103, 213, 0.14) 100%), url('/government-public-health/section-constellation-bg.webp')",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

export function SectionBannerHeader({
  code,
  eyebrow,
  title,
  lead,
  imageSrc,
  imageAlt,
}: {
  code: string;
  eyebrow: string;
  title: string;
  lead?: string;
  imageSrc: string;
  imageAlt: string;
}) {
  return (
    <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
      <div>
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex rounded-[8px] bg-[#7657E8] px-2.5 py-0.5 text-[12px] font-black uppercase leading-[19.8px] tracking-[0.04em] text-white ${fontPoppins}`}
          >
            {code}
          </span>
          <span
            className={`text-[12px] font-bold uppercase leading-[19.8px] tracking-[0.14em] text-[#7657E8] ${fontPoppins}`}
          >
            {eyebrow}
          </span>
        </div>

        <h2
          className={`mt-3 max-w-[820px] text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-[#243B73] sm:text-[38px] lg:text-[46px] lg:leading-[50.6px] ${fontPoppins}`}
        >
          {title}
        </h2>

        {lead ? (
          <p
            className={`mt-3.5 max-w-[760px] text-[15.5px] leading-[1.65] text-[#5B6678] sm:text-[16.5px] sm:leading-[27.23px] ${fontPoppins}`}
          >
            {lead}
          </p>
        ) : null}
      </div>

      {/* Arch-framed portrait on right */}
      <div className="relative mx-auto h-[230px] w-full max-w-[340px] overflow-hidden rounded-t-[999px] rounded-b-[28px] border-[5.6px] border-white bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)] shadow-[0_20px_40px_rgba(36,59,115,0.15)] lg:mx-0 lg:h-[260px]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 340px"
          className="object-cover"
        />
      </div>
    </div>
  );
}
