import Image from "next/image";
import Link from "next/link";
import { EXPLORE_MORE_TOPICS } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function ExploreMoreTopicsBanner() {
  return (
    <section
      id="explore-more-topics"
      className={`${fontInter} w-full scroll-mt-24 py-12 lg:py-[54px]`}
      style={{
        backgroundImage:
          "linear-gradient(173.63686930601216deg, rgb(27, 44, 107) 8.4861%, rgb(22, 36, 90) 91.514%)",
      }}
      aria-labelledby="explore-more-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <span
          className={`${fontMono} inline-flex rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.96px] text-[#dce2fa]`}
        >
          Keep going
        </span>

        <h2
          id="explore-more-heading"
          className={`${fontPoppins} mt-3 text-[32px] font-bold leading-[1.1] tracking-[-1.1px] text-white sm:text-[38px] lg:text-[42px] lg:tracking-[-1.4px]`}
        >
          Explore more Help Center topics
        </h2>

        {/* 6 Topic Cards Strip */}
        <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {EXPLORE_MORE_TOPICS.map((topic) => {
            const isActiveLink = Boolean(topic.href && topic.ctaLabel);
            return (
              <li
                key={topic.title}
                className={`flex flex-col justify-between gap-4 rounded-[20px] p-5 ${
                  isActiveLink
                    ? "bg-white text-[#16245a] shadow-[0_14px_28px_rgba(10,18,52,0.28)]"
                    : "border-[0.8px] border-white/10 bg-white/[0.06] text-white"
                }`}
              >
                <div>
                  <h3
                    className={`${fontPoppins} text-[16px] font-semibold leading-snug ${
                      isActiveLink ? "text-[#16245a]" : "text-white"
                    }`}
                  >
                    {topic.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-[13px] leading-[1.55] ${
                      isActiveLink ? "text-[#4a5470]" : "text-[#b6c1e4]"
                    }`}
                  >
                    {topic.description}
                  </p>
                </div>

                {topic.href && topic.ctaLabel ? (
                  <Link
                    href={topic.href}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full bg-[#16245a] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#23357a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16245a]"
                  >
                    <span>{topic.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#fff6d9]/14 px-2.5 py-1.5">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e0a800]"
                      aria-hidden="true"
                    />
                    <span className="text-[11.5px] font-semibold leading-none text-[#ffe7a0]">
                      {topic.statusLabel}
                    </span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-6">
          <a
            href="#choose-a-topic"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#a99bff] underline decoration-solid underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a99bff]"
          >
            <Image
              src="/clinicians-and-institutions/icon-arrow-up.svg"
              alt=""
              width={16}
              height={22}
              className="h-[22px] w-4 shrink-0"
            />
            <span>Back to topic list</span>
          </a>
        </div>
      </div>
    </section>
  );
}
