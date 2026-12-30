import { FAQ_ITEMS } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function AnswerFirstFaqSection() {
  return (
    <section
      id="faq"
      className={`${fontInter} w-full scroll-mt-24 bg-[#f7f8fc] py-16 lg:py-[90px]`}
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <span
          className={`${fontMono} inline-flex rounded-full bg-[#eef3ff] px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.96px] text-[#4267d5]`}
        >
          Answer first
        </span>

        <h2
          id="faq-heading"
          className={`${fontPoppins} mt-3 text-[34px] font-bold leading-[1.1] tracking-[-1.1px] text-[#16245a] sm:text-[40px] lg:text-[44px] lg:tracking-[-1.54px]`}
        >
          Frequently asked questions
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FAQ_ITEMS.map((item) => (
            <article
              key={item.code}
              className="flex flex-col rounded-[20px] border-[0.8px] border-[#e5e8f1] bg-white p-[22px] shadow-[0_10px_18px_rgba(22,36,90,0.06)]"
            >
              <span
                className={`${fontMono} text-[11px] font-semibold text-[#9aa2bc]`}
              >
                {item.code}
              </span>

              <h3
                className={`${fontPoppins} mt-1.5 text-[16.5px] font-semibold leading-[1.35] text-[#16245a]`}
              >
                {item.question}
              </h3>

              <div className="mt-2.5 flex items-start gap-2">
                <span
                  className="mt-0.5 inline-flex h-[19px] shrink-0 items-center justify-center rounded-[6px] bg-[#4267d5] px-[7px] text-[12px] font-bold leading-none text-white"
                  aria-hidden="true"
                >
                  A
                </span>
                <p className="text-[14.5px] leading-[1.6] text-[#4a5470]">
                  {item.answer}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
