import React from "react";

export const HERO_GRADIENT_TEXT: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(180deg, rgba(130, 100, 252, 1) 35%, rgba(195, 34, 220, 1) 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export const MARKER_UNDERLINE: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(180deg, rgba(0, 0, 0, 0) 62%, rgba(240, 106, 53, 0.28) 62%)",
};

export const BLUEPRINT_BG: React.CSSProperties = {
  backgroundColor: "#F7F9FF",
};

export function SectionCodeBadge({
  code,
  label,
  dark = false,
}: {
  code: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-[10px]">
      <span
        className={`inline-flex h-[24px] items-center justify-center rounded-[6px] border px-[6px] font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold tracking-[0.04em] ${
          dark
            ? "border-[#ED93FF] text-[#ED93FF]"
            : "border-[#1D4ED8] text-[#1D4ED8]"
        }`}
      >
        {code}
      </span>
      <span
        className={`font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold uppercase tracking-[0.08em] ${
          dark ? "text-[#ED93FF]" : "text-[#1D4ED8]"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

export function BlueprintCorners() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[10px] top-[10px] h-[14px] w-[14px] rounded-tl-[10px] border-l-[1.6px] border-t-[1.6px] border-[#1D4ED8]/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[10px] right-[10px] h-[14px] w-[14px] rounded-br-[10px] border-b-[1.6px] border-r-[1.6px] border-[#1D4ED8]/50"
      />
    </>
  );
}

export function IgArrow({ className = "" }: { className?: string }) {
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
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
