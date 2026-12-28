import Image from "next/image";
import React from "react";

export const HERO_OVERVIEW_GRADIENT: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(90deg, rgba(158, 61, 255, 1) 10%, rgba(45, 139, 224, 1) 50%, rgba(67, 56, 202, 1) 90%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export const SECTION_ACCENT_GRADIENT: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(90deg, rgba(246, 88, 255, 1) 0%, rgba(67, 56, 202, 1) 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export const DARK_CARD_GRADIENT =
  "linear-gradient(160deg, rgba(22, 33, 62, 1) 0%, rgba(43, 42, 122, 1) 100%)";

export function EyebrowPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-[8px] rounded-full bg-[#E9FBF4] px-[16px] py-[8px]">
      <Image
        src="/healthcare-api-interoperability-principles/icons/hero-eyebrow.svg"
        alt=""
        width={16}
        height={16}
        unoptimized
        className="h-[16px] w-[16px] shrink-0"
      />
      <span className="text-[12px] font-semibold tracking-[0.02em] text-[#0B7F63]">
        {label}
      </span>
    </span>
  );
}

export function StatusDotPill({
  label,
  white = false,
}: {
  label: string;
  white?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-[8px] rounded-full border border-[#E1E5EE] px-[12px] py-[6px] ${
        white ? "bg-white/70" : "bg-[#F2F4F8]"
      }`}
    >
      <span
        aria-hidden="true"
        className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#A6AEC2]"
      />
      <span className="text-[12px] font-semibold text-[#6B7490]">{label}</span>
    </span>
  );
}

export function ApiArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="15"
      height="13"
      viewBox="0 0 15 13"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M1.25 6.5H13.25M8.5 1.75L13.25 6.5L8.5 11.25"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
