import Image from "next/image";
import { TOPIC_STEP_CARDS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function FindHelpByTopic() {
  return (
    <section
      id="find-help-by-topic"
      className={`${fontInter} w-full scroll-mt-20 bg-white py-16 lg:py-[96px]`}
      aria-labelledby="find-help-by-topic-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div className="max-w-[720px]">
          <div className="flex items-center gap-2">
            <span
              className="h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#7657e8]"
              aria-hidden="true"
            />
            <p className="text-[11.5px] font-semibold uppercase tracking-[1.61px] text-[#7657e8]">
              Your next step
            </p>
          </div>

          <h2
            id="find-help-by-topic-heading"
            className={`${fontPoppins} mt-[14px] text-[30px] font-semibold leading-[1.15] tracking-[-0.9px] text-[#16245a] sm:text-[36px] lg:text-[40px] lg:leading-[44.8px] lg:tracking-[-1.2px]`}
          >
            Find help by topic
          </h2>

          <p className="mt-[14px] max-w-[640px] text-[16px] leading-[1.6] text-[#4a5470] lg:text-[16.5px] lg:leading-[26.4px]">
            Start with the topic that matches your task. Each link takes you to
            a section on this page.
          </p>
        </div>

        <div className="mt-[34px] grid grid-cols-1 gap-5 md:grid-cols-3">
          {TOPIC_STEP_CARDS.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="group flex flex-col items-center gap-[10px] rounded-[20px] border-[0.8px] border-[#e6e8f2] bg-white px-7 py-[34px] text-center drop-shadow-[0_10px_10px_rgba(0,0,0,0.1)] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#cdbffb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7657e8]"
            >
              <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[26px] bg-[#f3effe]">
                <Image
                  src={card.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px]"
                />
              </span>

              <h3
                className={`${fontPoppins} text-[19px] font-semibold leading-snug text-[#16245a]`}
              >
                {card.title}
              </h3>

              <p className="text-[14.5px] leading-[23.2px] text-[#4a5470]">
                {card.description}
              </p>

              <span className="pt-[6px] text-[14px] font-semibold text-[#7657e8] transition-transform group-hover:translate-x-0.5">
                Go to section →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
