import Image from "next/image";
import type { TopicSectionConfig } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

interface TopicBannerGridSectionProps {
  config: TopicSectionConfig;
}

export function TopicBannerGridSection({ config }: TopicBannerGridSectionProps) {
  const isTinted = config.surface === "tinted";

  return (
    <section
      id={config.id}
      className={`${fontInter} w-full scroll-mt-24 py-14 lg:py-[72px] ${
        isTinted ? "bg-[#f7f8fc]" : "bg-white"
      }`}
      aria-labelledby={`${config.id}-heading`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        {/* Banner Card */}
        <div
          className="relative flex min-h-[220px] w-full flex-col justify-center overflow-hidden rounded-[28px] px-6 py-8 sm:min-h-[260px] sm:px-10 lg:px-12"
          style={{
            backgroundImage:
              "linear-gradient(161.42407007872418deg, rgb(36, 59, 115) 7.735%, rgb(66, 103, 213) 92.265%)",
          }}
        >
          <Image
            src={config.bannerImage}
            alt={config.bannerAlt}
            fill
            sizes="(max-width: 1440px) 100vw, 1340px"
            className="pointer-events-none object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(16, 28, 74, 0.92) 0%, rgba(22, 36, 90, 0.78) 46%, rgba(22, 36, 90, 0.25) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[600px]">
            <p
              className={`${fontMono} text-[12px] font-semibold uppercase tracking-[0.96px] text-[#b7a6ff]`}
            >
              {config.topicLabel}
            </p>
            <h2
              id={`${config.id}-heading`}
              className={`${fontPoppins} mt-2 text-[32px] font-bold leading-[1.1] tracking-[-1.1px] text-white sm:text-[38px] lg:text-[42px] lg:tracking-[-1.4px]`}
            >
              {config.title}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.55] text-[#dce3fa] sm:text-[16.5px]">
              {config.subtitle}
            </p>
          </div>

          <span className="relative z-10 mt-4 self-end text-[11px] text-white/75 sm:absolute sm:bottom-4 sm:right-6 sm:mt-0">
            Illustrative photo
          </span>
        </div>

        {/* 6 Concept Cards */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {config.cards.map((card) => {
            const dark = Boolean(card.highlighted);
            return (
              <article
                key={card.code}
                className={`flex flex-col rounded-[20px] border-[0.8px] p-6 shadow-[0_10px_18px_rgba(22,36,90,0.06)] ${
                  dark
                    ? "border-[#16245a] bg-[#16245a] text-white"
                    : "border-[#e5e8f1] bg-white text-[#16245a]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3
                    className={`${fontPoppins} text-[17px] font-semibold leading-snug ${
                      dark ? "text-white" : "text-[#16245a]"
                    }`}
                  >
                    {card.title}
                  </h3>
                  <span
                    className={`${fontMono} shrink-0 text-[11px] font-semibold ${
                      dark ? "text-[#8f9bc4]" : "text-[#9aa2bc]"
                    }`}
                  >
                    {card.code}
                  </span>
                </div>

                <p
                  className={`mt-2.5 text-[14.5px] leading-[1.65] ${
                    dark ? "text-[#c9d2ee]" : "text-[#4a5470]"
                  }`}
                >
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* 2 Notice Pills */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {config.notices.map((notice) => {
            const isLavender = notice.tone === "lavender";
            return (
              <div
                key={notice.text}
                className={`flex items-center gap-3 rounded-[18px] px-5 py-[18px] ${
                  isLavender ? "bg-[#f3effe]" : "bg-[#f4f6fb]"
                }`}
              >
                <Image
                  src={notice.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px] shrink-0"
                />
                <p
                  className={`text-[15px] leading-snug ${
                    isLavender
                      ? "font-semibold text-[#3a2e7a]"
                      : "font-normal text-[#36405e]"
                  }`}
                >
                  {notice.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* Optional Conceptual / Scope Diagram */}
        {config.diagram ? (
          <div
            className={`mt-4 overflow-hidden rounded-[24px] p-[14px] ${
              config.diagram.variant === "dark"
                ? "bg-[#1a2d67] lg:min-h-[319px] lg:flex lg:items-center"
                : "lg:h-[225px]"
            }`}
            style={
              config.diagram.variant === "light"
                ? {
                    backgroundImage:
                      "linear-gradient(163.78401440540551deg, rgb(243, 246, 255) 7.735%, rgb(239, 234, 255) 92.265%)",
                  }
                : undefined
            }
          >
            <Image
              src={config.diagram.src}
              alt={config.diagram.alt}
              width={config.diagram.width}
              height={config.diagram.height}
              className="h-auto w-full"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
