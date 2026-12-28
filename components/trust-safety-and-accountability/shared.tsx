import React from "react";

export const TRUST_GRADIENT_TEXT: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(90deg, rgba(118, 87, 232, 1) 0%, rgba(20, 168, 137, 1) 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export const TRUST_HEADING_ACCENT: React.CSSProperties = {
  color: "#8264FC",
};

export function ArrowIcon({
  className = "",
  strokeWidth = 1.6,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      width="14"
      height="12"
      viewBox="0 0 14 12"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M1 6H12.5M8 1.5L12.5 6L8 10.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EyebrowLine({
  children,
  teal = false,
}: {
  children: React.ReactNode;
  teal?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-[10px]">
      <span
        aria-hidden="true"
        className={`h-[2px] w-[28px] shrink-0 ${
          teal ? "bg-[#14A889]" : "bg-[#8264FC]"
        }`}
      />
      <span
        className={`text-[12px] font-semibold uppercase tracking-[0.18em] leading-[18px] ${
          teal ? "text-[#14A889]" : "text-[#8264FC]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}
