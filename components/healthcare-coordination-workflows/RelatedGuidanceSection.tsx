import Image from "next/image";
import Link from "next/link";
import { RELATED_GUIDANCE } from "./data";

export default function RelatedGuidanceSection() {
  return (
    <section className="w-full bg-[#F6F9FC] py-[72px] md:py-[88px]">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="max-w-[700px] mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Related guidance
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            Continue with related guidance.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678] xl:whitespace-nowrap">
            Durable anchors make every example shareable. Related destinations
            are linked
            <br className="hidden lg:inline" /> only once verified.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RELATED_GUIDANCE.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group bg-white border border-[#E3E8F1] rounded-[16px] p-[26px] flex flex-col gap-3 min-h-[245px] hover:border-[#C8D3F2] shadow-[0px_8px_24px_-16px_rgba(36,59,115,0.1)] hover:shadow-[0px_12px_28px_-14px_rgba(36,59,115,0.16)] transition-all"
            >
              <span className="w-[42px] h-[42px] rounded-[12px] bg-[#EEEAFE] flex items-center justify-center mb-1">
                <Image
                  src={item.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px]"
                />
              </span>
              <h3 className="text-[17px] md:text-[18px] font-semibold leading-[24.3px] tracking-[-0.02em] text-[#243B73]">
                {item.title}
              </h3>
              <p className="text-[14px] font-normal leading-[22.4px] text-[#5B6678] flex-1">
                {item.description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold leading-[21.6px] text-[#4267D5] pt-2">
                Read more
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="w-[14px] h-[14px] group-hover:translate-x-0.5 transition-transform"
                >
                  <path
                    d="M3.333 8h9.334M8.667 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
