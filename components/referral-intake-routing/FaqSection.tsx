import Image from "next/image";
import { FAQ_ITEMS } from "./data";

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="w-full bg-[#F6F9FC] border-t border-[#E3E8F1] py-[56px] md:py-[68px]"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] xl:grid-cols-[410px_1fr] gap-10 lg:gap-[64px] items-start">
          {/* Left Header + Tall Portrait Photo */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] whitespace-nowrap">
                R15 · FAQ
              </span>
              <span className="h-[1px] w-[72px] bg-[#CBD3E2]" />
            </div>
            <h2 className="text-[30px] md:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-4 xl:whitespace-nowrap">
              Referral questions,
              <br className="hidden xl:inline" /> answered first.
            </h2>
            <p className="text-[15px] font-normal leading-[24px] text-[#5B6678] mb-7 xl:whitespace-nowrap">
              Every answer is visible in the page HTML, with or
              <br className="hidden xl:inline" /> without JavaScript.
            </p>
            <div className="relative h-[380px] sm:h-[460px] lg:h-[580px] w-full rounded-[20px] overflow-hidden shadow-[0px_14px_30px_-14px_rgba(36,59,115,0.18)]">
              <Image
                src="/referral-intake-routing/rir-faq.webp"
                alt="Clinician reviewing paperwork"
                fill
                sizes="(max-width: 1024px) 100vw, 410px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: 12 Clean Divider Q&A Accordions (all answers present in HTML) */}
          <div className="divide-y divide-[#E3E8F1] border-t border-b border-[#E3E8F1]">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="group py-[20px]">
                <summary className="list-none flex items-center justify-between gap-4 cursor-pointer text-[16px] font-semibold leading-[24px] text-[#243B73] [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span className="text-[16px] leading-none text-[#4267D5] shrink-0 transition-transform duration-200 group-open:rotate-180">
                    ↓
                  </span>
                </summary>
                <p className="mt-3 text-[14.5px] font-normal leading-[23.2px] text-[#5B6678] max-w-[760px]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
