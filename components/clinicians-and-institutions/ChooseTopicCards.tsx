import Image from "next/image";
import { CHOOSE_TOPICS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function ChooseTopicCards() {
  return (
    <section
      id="choose-a-topic"
      className={`${fontInter} relative z-20 -mt-12 w-full scroll-mt-24 pb-4 lg:-mt-[54px]`}
      aria-labelledby="choose-topic-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <h2 id="choose-topic-heading" className="sr-only">
          Choose a topic
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CHOOSE_TOPICS.map((topic) => (
            <a
              key={topic.number}
              href={topic.href}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border-[0.8px] border-[#e5e8f1] bg-white p-6 shadow-[0_14px_30px_rgba(22,36,90,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4267d5]/40 hover:shadow-[0_18px_36px_rgba(22,36,90,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267d5]"
            >
              <span
                className={`${fontPoppins} pointer-events-none absolute right-5 top-3 select-none text-[52px] font-bold leading-none text-[#eef2ff] transition-colors group-hover:text-[#e3e9ff]`}
                aria-hidden="true"
              >
                {topic.number}
              </span>

              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#16245a]">
                  <Image
                    src={topic.icon}
                    alt=""
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px]"
                  />
                </div>

                <h3
                  className={`${fontPoppins} mt-4 text-[19px] font-bold leading-snug text-[#16245a]`}
                >
                  {topic.title}
                </h3>

                <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#4a5470]">
                  {topic.description}
                </p>
              </div>

              <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#4267d5] group-hover:underline">
                <span>Read topic</span>
                <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
