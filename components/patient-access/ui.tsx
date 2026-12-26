import { fontPoppins } from "./fonts";

export function NumberedSectionHeader({
  number,
  eyebrow,
  title,
  lead,
  dark = false,
}: {
  number: string;
  eyebrow: string;
  title: string;
  lead?: string;
  dark?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-[52px_minmax(0,1fr)] sm:gap-[22px]">
      <div
        className={`${fontPoppins} flex h-[52px] w-[52px] items-center justify-center rounded-[16px] text-[15px] font-bold leading-6 ${
          dark
            ? "bg-white/10 text-[#C7B8FF]"
            : "bg-[#EEEAFE] text-[#7657E8]"
        }`}
      >
        {number}
      </div>

      <div>
        <p
          className={`${fontPoppins} text-[11.5px] font-semibold uppercase leading-[18.4px] tracking-[0.14em] ${
            dark ? "text-[#A9BCFF]" : "text-[#4267D5]"
          }`}
        >
          {eyebrow}
        </p>
        <h2
          className={`${fontPoppins} pt-1.5 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[36px] sm:leading-[42.48px] ${
            dark ? "text-white" : "text-[#243B73]"
          }`}
        >
          {title}
        </h2>
        {lead ? (
          <p
            className={`${fontPoppins} pt-3 text-[15.5px] font-normal leading-[1.6] sm:text-[16px] sm:leading-[25.6px] ${
              dark ? "text-[#C9D4FF]" : "text-[#5B6678]"
            }`}
          >
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  );
}
