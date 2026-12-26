import Image from "next/image";
import type { CSSProperties } from "react";
import { fontPoppins } from "./fonts";

export const blueprintGridStyle: CSSProperties = {
  backgroundColor: "#FFFFFF",
  backgroundImage:
    "linear-gradient(to right, rgba(66, 103, 213, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(66, 103, 213, 0.06) 1px, transparent 1px)",
  backgroundSize: "36px 36px",
};

export const constellationBgStyle: CSSProperties = {
  backgroundColor: "#F8FAFF",
  backgroundImage:
    "linear-gradient(90deg, rgba(255, 255, 255, 0.94) 37%, rgba(66, 103, 213, 0.14) 100%), url('/technology-adoption/sheet-blue-accent.webp')",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

export function SheetHeader({
  sheetNumber,
  badge,
  title,
  lead,
  imageSrc,
  imageAlt,
  imageSide = "left",
}: {
  sheetNumber: string;
  badge: string;
  title: string;
  lead?: string;
  imageSrc: string;
  imageAlt: string;
  imageSide?: "left" | "right";
}) {
  const imageBlock = (
    <div className="relative mx-auto h-[190px] w-[190px] shrink-0 sm:h-[230px] sm:w-[230px] lg:mx-0">
      <div className="relative h-full w-full overflow-hidden rounded-full bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)] shadow-[0_24px_50px_rgba(36,59,115,0.16),0_0_0_10px_#FFFFFF,0_0_0_11px_#CFC4FB]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 190px, 230px"
          className="object-cover"
        />
      </div>
      <span
        className={`absolute bottom-3 ${
          imageSide === "left" ? "-right-2 sm:right-0" : "-left-2 sm:left-0"
        } bg-[#243B73] px-2.5 py-1.5 text-[11px] font-semibold uppercase leading-[18.15px] tracking-[0.1em] text-white ${fontPoppins}`}
      >
        {badge}
      </span>
    </div>
  );

  const textBlock = (
    <div className="min-w-0 flex-1 self-center">
      <div className="flex items-center gap-3">
        <span
          className={`text-[12px] font-bold uppercase leading-[19.8px] tracking-[0.16em] text-[#7657E8] ${fontPoppins}`}
        >
          SHEET {sheetNumber}
        </span>
        <span
          className={`text-[12px] font-medium uppercase leading-[19.8px] tracking-[0.16em] text-[#5B6678] ${fontPoppins}`}
        >
          / 15
        </span>
      </div>

      <h2
        className={`mt-3 max-w-[900px] text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#243B73] sm:text-[36px] lg:text-[44px] lg:leading-[49.28px] ${fontPoppins}`}
      >
        {title}
      </h2>

      {lead ? (
        <p
          className={`mt-3.5 max-w-[820px] text-[15.5px] font-normal leading-[1.65] text-[#5B6678] sm:text-[16.5px] sm:leading-[27.23px] ${fontPoppins}`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );

  return (
    <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-12">
      {imageSide === "left" ? (
        <>
          {imageBlock}
          {textBlock}
        </>
      ) : (
        <>
          <div className="order-2 min-w-0 flex-1 self-center lg:order-1">
            {textBlock}
          </div>
          <div className="order-1 mx-auto lg:order-2 lg:mx-0">
            {imageBlock}
          </div>
        </>
      )}
    </div>
  );
}
