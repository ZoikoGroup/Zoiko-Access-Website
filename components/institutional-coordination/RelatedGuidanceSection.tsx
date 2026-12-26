import Image from "next/image";
import Link from "next/link";
import { RELATED_GUIDANCE } from "./data";

export default function RelatedGuidanceSection() {
  return (
    <section className="w-full bg-white py-[72px] md:py-[88px]">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="max-w-[700px] mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Related guidance
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            Explore related institutional guidance.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678] xl:whitespace-nowrap">
            Return to this page, share the public URL with colleagues, or review
            the relevant
            <br className="hidden lg:inline" /> capability and responsibility
            guidance.
          </p>
        </div>

        {/* 4 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {RELATED_GUIDANCE.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group bg-white border border-[#E3E8F1] rounded-[16px] p-[26px] min-h-[245px] flex flex-col gap-3 shadow-[0px_8px_24px_-16px_rgba(36,59,115,0.1)] hover:border-[#C8D3F2] hover:shadow-[0px_12px_28px_-14px_rgba(36,59,115,0.16)] transition-all"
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
              <h3 className="text-[18px] font-semibold leading-[24.3px] tracking-[-0.02em] text-[#243B73]">
                {item.title === "How Zoiko Access works" ? (
                  <>
                    How Zoiko Access
                    <br className="hidden lg:inline" /> works
                  </>
                ) : (
                  item.title
                )}
              </h3>
              <p className="text-[14px] font-normal leading-[22.4px] text-[#5B6678] flex-1">
                {item.description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#4267D5] pt-2">
                Read more
                <Image
                  src="/institutional-coordination/icons/related-arrow.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="w-[15px] h-[15px] group-hover:translate-x-0.5 transition-transform"
                />
              </span>
            </Link>
          ))}
        </div>

        {/* 2 Notice Rows (exact Figma #EEEAFE bg, #DCD3FC border, 18px/20px padding, 488px text) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#EEEAFE] border border-[#DCD3FC] rounded-[12px] px-[20px] py-[18px] flex items-start gap-[14px]">
            <Image
              src="/institutional-coordination/icons/related-note-1.svg"
              alt=""
              width={20}
              height={20}
              className="w-[20px] h-[20px] mt-[2px] shrink-0"
            />
            <p className="text-[14.5px] leading-[23.2px] text-[#243B73] max-w-[488px]">
              <strong className="font-bold">
                Already working with Zoiko Access?
              </strong>{" "}
              <span className="font-normal text-[#273444]">
                Use your assigned
                <br className="hidden lg:inline" /> operational support route,
                if one exists.
              </span>
            </p>
          </div>

          <div className="bg-[#EEEAFE] border border-[#DCD3FC] rounded-[12px] px-[20px] py-[18px] flex items-start gap-[14px]">
            <Image
              src="/institutional-coordination/icons/related-note-2.svg"
              alt=""
              width={20}
              height={20}
              className="w-[20px] h-[20px] mt-[2px] shrink-0"
            />
            <p className="text-[14.5px] leading-[23.2px] text-[#243B73] max-w-[488px]">
              <strong className="font-bold">Looking for care?</strong>{" "}
              <span className="font-normal text-[#273444]">
                Explore patient information or appropriate local
                <br className="hidden lg:inline" /> services.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
