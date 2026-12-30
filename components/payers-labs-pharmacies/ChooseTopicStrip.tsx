import Image from "next/image";
import { CHOOSE_TOPIC_ITEMS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function ChooseTopicStrip() {
  return (
    <section
      id="choose-a-topic"
      className={`${fontInter} w-full scroll-mt-20 bg-[#16245a]`}
      aria-labelledby="choose-a-topic-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_1fr_1fr]">
          <div className="flex items-center py-6 pr-6 lg:min-h-[154px] lg:py-7">
            <h2
              id="choose-a-topic-heading"
              className={`${fontPoppins} text-[20px] font-semibold leading-snug text-white`}
            >
              Choose a topic
            </h2>
          </div>

          {CHOOSE_TOPIC_ITEMS.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="group flex items-start gap-[14px] border-t-[0.8px] border-white/12 py-6 transition-colors hover:bg-white/[0.04] lg:border-l-[0.8px] lg:border-t-0 lg:px-6 lg:py-7 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#b7a6ff]"
            >
              <span
                className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px]"
                style={{ backgroundColor: item.iconBg }}
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px]"
                />
              </span>

              <div className="flex flex-col items-start">
                <span
                  className={`${fontPoppins} text-[17px] font-semibold leading-snug text-white`}
                >
                  {item.title}
                </span>
                <span className="mt-0.5 text-[14px] leading-[22px] text-[#c9d2ee]">
                  {item.description}
                </span>
                <span className="pt-[6px] text-[13px] font-semibold text-[#b7a6ff] transition-transform group-hover:translate-x-0.5">
                  Read section →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
