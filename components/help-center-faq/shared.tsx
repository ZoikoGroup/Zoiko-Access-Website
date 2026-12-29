export const ASSETS = "/help-center-faq";
export const POPPINS = "font-[family-name:var(--font-poppins)]";
export const CONTAINER = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]";

export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-[8px] text-[12.5px] font-semibold uppercase leading-[20px] tracking-[0.12em] text-[#6440D6]">
      <span aria-hidden="true" className="h-[2px] w-[24px] bg-[#7657E8]" />
      {children}
    </p>
  );
}
