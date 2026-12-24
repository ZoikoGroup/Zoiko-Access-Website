import Image from "next/image";
import Link from "next/link";
import { RELATED_ITEMS } from "./data";

export default function RelatedGuidanceSection() {
  return (
    <section
      id="related"
      className="w-full bg-white border-t border-[#E3E8F1] py-[56px] md:py-[68px]"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="mb-8">
          <p className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] mb-3">
            R16 · RELATED
          </p>
          <h2 className="text-[30px] md:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-3">
            Continue with related guidance.
          </h2>
          <p className="text-[15.5px] font-normal leading-[24.8px] text-[#5B6678]">
            Only verified, substantive destinations are linked at release.
          </p>
        </div>

        {/* 4-Column Borderless Strip with Dark Navy Top Rule */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t-[1.5px] border-t-[#243B73] border-b border-b-[#E3E8F1]">
          {RELATED_ITEMS.map((item, idx) => (
            <Link
              key={item.title}
              href={item.href}
              className={`group py-[22px] flex flex-col gap-2 hover:bg-[#FAFBFD] transition-colors ${
                idx > 0
                  ? "border-t sm:border-t-0 lg:border-l border-[#E3E8F1] lg:pl-6"
                  : ""
              } ${
                idx % 2 === 1
                  ? "sm:max-lg:border-l sm:max-lg:border-[#E3E8F1] sm:max-lg:pl-6"
                  : ""
              } ${
                idx >= 2
                  ? "sm:max-lg:border-t sm:max-lg:border-[#E3E8F1]"
                  : ""
              } ${idx < RELATED_ITEMS.length - 1 ? "lg:pr-6" : ""}`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[15px] font-bold leading-[22px] text-[#243B73] whitespace-nowrap">
                  {item.title}
                </h3>
                <Image
                  src={item.icon}
                  alt=""
                  width={14}
                  height={14}
                  className="w-[14px] h-[14px] shrink-0 transition-transform group-hover:translate-x-0.5"
                />
              </div>
              <p className="text-[13px] font-normal leading-[19.5px] text-[#5B6678]">
                {item.description}
              </p>
              {item.verify && (
                <span className="text-[11.5px] font-medium leading-[17px] text-[#A86A12] pt-1">
                  Verify before release
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
