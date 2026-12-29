import React from "react";

export const DARK_SECTION_STYLE: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(circle at 85% 0%, rgba(118, 87, 232, 0.35) 0%, rgba(118, 87, 232, 0) 60%), linear-gradient(135deg, rgba(15, 26, 68, 1) 0%, rgba(22, 36, 90, 1) 60%, rgba(36, 59, 115, 1) 100%)",
};

export function Eyebrow({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-[10px]">
      <span
        className={`block w-[28px] h-[2px] shrink-0 ${
          dark ? "bg-[#C9BDFB]" : "bg-[#7657E8]"
        }`}
      />
      <span
        className={`text-[12px] font-semibold leading-[19.2px] tracking-[0.14em] uppercase ${
          dark ? "text-[#C9BDFB]" : "text-[#7657E8]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}
