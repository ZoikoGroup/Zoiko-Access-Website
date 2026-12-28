import React from "react";

export const GRADIENT_TEXT_LIGHT: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(90deg, rgba(118, 87, 232, 1) 0%, rgba(66, 103, 213, 1) 60%, rgba(47, 166, 232, 1) 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export const GRADIENT_TEXT_DARK: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(90deg, rgba(201, 189, 251, 1) 0%, rgba(143, 211, 244, 1) 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export const DARK_RADIAL_SECTION: React.CSSProperties = {
  backgroundColor: "#0F1A44",
  backgroundImage:
    "radial-gradient(ellipse 48% 58% at 15% 0%, rgba(118, 87, 232, 0.42) 0%, rgba(118, 87, 232, 0) 68%), radial-gradient(ellipse 45% 55% at 100% 100%, rgba(47, 166, 232, 0.22) 0%, rgba(47, 166, 232, 0) 65%), linear-gradient(135deg, #0F1A44 0%, #142052 55%, #1B2B63 100%)",
};

export const GLASS_CARD: React.CSSProperties = {
  backgroundColor: "rgba(255, 255, 255, 0.62)",
  borderColor: "rgba(255, 255, 255, 0.8)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "0px 20px 50px 0px rgba(36, 59, 115, 0.1)",
};

export function PillEyebrow({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-center gap-[8px] rounded-full px-[14px] py-[6px] border ${
        dark
          ? "bg-white/[0.08] border-white/[0.18]"
          : "bg-white border-[#E2DBFB]"
      }`}
    >
      <span
        className="w-[7px] h-[7px] rounded-full shrink-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(118, 87, 232, 1) 0%, rgba(66, 103, 213, 1) 100%)",
        }}
      />
      <span
        className={`text-[12px] font-semibold tracking-[0.08em] uppercase leading-[18px] ${
          dark ? "text-[#C9BDFB]" : "text-[#7657E8]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}
