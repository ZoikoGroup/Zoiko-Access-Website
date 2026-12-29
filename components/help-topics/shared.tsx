import type { LucideIcon } from "lucide-react";

export const ASSETS = "/help-topics";
export const POPPINS = "font-[family-name:var(--font-poppins)]";
export const CONTAINER = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]";
export const GRADIENT_TEXT =
  "bg-gradient-to-r from-[#7657E8] to-[#4267D5] bg-clip-text text-transparent";

export function Eyebrow({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <p className="inline-flex items-center gap-[9px] rounded-full border border-[#E6E8F2] bg-white px-[15px] py-[5px] text-[12.5px] font-semibold leading-[20px] text-[#6440D6]">
      <Icon className="h-[14px] w-[14px]" strokeWidth={2} aria-hidden="true" />
      {children}
    </p>
  );
}

interface SectionHeaderProps {
  id: string;
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
}

export function SectionHeader({
  id,
  icon,
  eyebrow,
  title,
  highlight,
  description,
}: SectionHeaderProps) {
  return (
    <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-2 lg:items-end lg:gap-[60px]">
      <div>
        <Eyebrow icon={icon}>{eyebrow}</Eyebrow>
        <h2
          id={id}
          className={`${POPPINS} mt-[12px] pb-[4px] text-[34px] font-bold leading-[1.15] tracking-[-0.04em] text-[#16245A] sm:text-[44px]`}
        >
          {title} <span className={GRADIENT_TEXT}>{highlight}</span>
        </h2>
      </div>
      <p className="text-[16.5px] leading-[27px] text-[#4A5270] lg:pb-[8px]">{description}</p>
    </div>
  );
}
