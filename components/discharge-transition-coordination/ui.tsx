import Image from "next/image";
import type { ReactNode } from "react";
import { fontPoppins } from "./fonts";

export const containerClass = "mx-auto w-full max-w-[1292px] px-4 sm:px-6 lg:px-8";

export function SectionEyebrow({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`h-[2px] w-7 shrink-0 rounded-[2px] ${
          tone === "dark" ? "bg-[#C7B8FF]" : "bg-[#7657E8]"
        }`}
        aria-hidden="true"
      />
      <span
        className={`${fontPoppins} text-[12px] font-bold uppercase leading-[19.8px] tracking-[0.16em] ${
          tone === "dark" ? "text-[#C7B8FF]" : "text-[#7657E8]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

export function SectionHeading({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <h2
      className={`${fontPoppins} pt-3.5 text-[30px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[36px] lg:text-[40px] lg:leading-[46px] ${
        tone === "dark" ? "text-white" : "text-[#243B73]"
      } ${className}`}
    >
      {children}
    </h2>
  );
}

export function SectionLead({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={`${fontPoppins} pt-3 text-[15.5px] font-normal leading-[1.65] lg:text-[16.5px] lg:leading-[27.23px] ${
        tone === "dark" ? "text-[#D5DCF5]" : "text-[#5B6678]"
      } ${className}`}
    >
      {children}
    </p>
  );
}

export function FigureCard({
  src,
  alt,
  caption,
  aspectClass = "h-[340px] sm:h-[460px] lg:h-[587px]",
  className = "",
}: {
  src: string;
  alt: string;
  caption: string;
  aspectClass?: string;
  className?: string;
}) {
  return (
    <figure
      className={`relative w-full overflow-hidden rounded-[24px] bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)] ${aspectClass} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 580px, 100vw"
        className="object-cover"
      />
      <figcaption
        className={`${fontPoppins} absolute inset-x-0 bottom-0 bg-[rgba(36,59,115,0.72)] px-4 py-2 text-[12px] font-normal leading-[19.8px] text-white backdrop-blur-[4px]`}
      >
        {caption}
      </figcaption>
    </figure>
  );
}

export function BannerHeader({
  src,
  alt,
  eyebrow,
  title,
  lead,
  heightClass = "min-h-[300px] lg:min-h-[398px]",
}: {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  lead: string;
  heightClass?: string;
}) {
  return (
    <div
      className={`relative flex w-full items-center overflow-hidden rounded-[24px] ${heightClass}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1280px) 1292px, 100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(26,43,87,0.9)_0%,rgba(26,43,87,0.35)_100%)]"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-[680px] p-7 sm:p-11">
        <SectionEyebrow tone="dark">{eyebrow}</SectionEyebrow>
        <SectionHeading tone="dark">{title}</SectionHeading>
        <SectionLead tone="dark" className="text-[15.5px] lg:text-[16px]">
          {lead}
        </SectionLead>
      </div>
    </div>
  );
}

export function InfoFootnote({
  iconSrc,
  children,
  className = "",
}: {
  iconSrc: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-start gap-2.5 pt-4 ${className}`}>
      <Image
        src={iconSrc}
        alt=""
        width={16}
        height={16}
        aria-hidden="true"
        className="mt-[3px] shrink-0"
      />
      <p
        className={`${fontPoppins} text-[13px] font-normal leading-[21.45px] text-[#5B6678]`}
      >
        {children}
      </p>
    </div>
  );
}
