import Image from "next/image";
import { TopicSectionConfig } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

interface TopicTimelineSectionProps {
  config: TopicSectionConfig;
}

export function TopicTimelineSection({ config }: TopicTimelineSectionProps) {
  const isSidebarLeft = config.sidebarPosition === "left";

  const timelineColumn = (
    <div className="flex flex-col items-start">
      <div className="flex items-center gap-[14px]">
        <span
          className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[16px]"
          style={{ backgroundColor: config.accentColor }}
        >
          <Image
            src={config.headerIcon}
            alt=""
            width={28}
            height={28}
            className="h-7 w-7"
          />
        </span>

        <div className="flex flex-col items-start">
          <p
            className={`${fontMono} text-[12px] font-semibold uppercase tracking-[0.72px]`}
            style={{ color: config.accentColor }}
          >
            {config.eyebrow}
          </p>
          <h2
            id={`${config.id}-heading`}
            className={`${fontPoppins} text-[30px] font-bold leading-[1.12] tracking-[-0.9px] text-[#16245a] sm:text-[36px] lg:text-[40px] lg:leading-[44px] lg:tracking-[-1.2px]`}
          >
            {config.title}
          </h2>
        </div>
      </div>

      <ol
        className="mt-[30px] w-full border-l-[1.6px]"
        style={{ borderColor: config.lineColor }}
      >
        {config.entries.map((entry) => (
          <li
            key={entry.code}
            className={`relative pl-6 sm:pl-[34px] ${
              entry.isFinal ? "pb-0" : "pb-[26px]"
            }`}
          >
            <span
              aria-hidden="true"
              className="absolute -left-[9px] top-[6px] h-[16.8px] w-[16.8px] rounded-full border-[2.4px]"
              style={{
                borderColor: config.accentColor,
                backgroundColor: entry.isFinal ? config.accentColor : "#ffffff",
              }}
            />

            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <h3
                className={`${fontPoppins} text-[18px] font-semibold leading-snug text-[#16245a]`}
              >
                {entry.title}
              </h3>
              <span
                className={`${fontMono} text-[11px] font-semibold text-[#9aa2bc]`}
              >
                {entry.code}
              </span>
            </div>

            <p className="mt-2 max-w-[640px] text-[15.5px] leading-[25.575px] text-[#4a5470]">
              {entry.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );

  const sidebarColumn = (
    <aside
      className="flex flex-col overflow-hidden rounded-[26px] border-[0.8px] border-[#e5e8f1] bg-white shadow-[0_26px_60px_0_rgba(22,36,90,0.1)]"
      aria-label={`${config.title} accountability`}
    >
      <div
        className={`relative w-full ${config.sidebar.imageHeightClass}`}
        style={{ backgroundImage: config.sidebar.imageGradient }}
      >
        <Image
          src={config.sidebar.image}
          alt={config.sidebar.imageAlt}
          fill
          className="object-cover object-center"
          sizes="(max-width: 1024px) 100vw, 546px"
        />

        {config.sidebar.showIllustrativeBadge ? (
          <span className="absolute bottom-3 left-4 rounded-full bg-[#16245a]/60 px-[10px] py-1 text-[11px] font-semibold leading-none text-white">
            Illustrative photo
          </span>
        ) : null}
      </div>

      <dl className="px-[22px] pb-[6px] pt-2">
        <dt
          className="pt-4 text-[11.5px] font-semibold uppercase tracking-[0.92px]"
          style={{ color: config.accentColor }}
        >
          Who decides
        </dt>
        <dd className="pt-1 text-[14.5px] leading-[23.2px] text-[#16245a]">
          {config.sidebar.whoDecides}
        </dd>

        <dt
          className="pt-4 text-[11.5px] font-semibold uppercase tracking-[0.92px]"
          style={{ color: config.accentColor }}
        >
          Your next step
        </dt>
        <dd className="pt-1 text-[14.5px] leading-[23.2px] text-[#16245a]">
          {config.sidebar.nextStep}
        </dd>
      </dl>

      <div className="px-[22px] pb-[22px] pt-4">
        <div className="flex items-start gap-[10px] rounded-[14px] bg-[#f4f6fb] px-4 py-[14px]">
          <Image
            src={config.sidebar.noteIcon}
            alt=""
            width={22}
            height={22}
            className="h-[22px] w-[22px] shrink-0"
          />
          <p className="text-[13.5px] leading-[21.6px] text-[#36405e]">
            {config.sidebar.noteText}
          </p>
        </div>
      </div>
    </aside>
  );

  return (
    <section
      id={config.id}
      className={`${fontInter} w-full scroll-mt-20 bg-white py-16 lg:py-[100px]`}
      aria-labelledby={`${config.id}-heading`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div
          className={`grid grid-cols-1 items-start gap-10 lg:gap-[56px] ${
            isSidebarLeft
              ? "lg:grid-cols-[545.7fr_738.3fr]"
              : "lg:grid-cols-[738.3fr_545.7fr]"
          }`}
        >
          {isSidebarLeft ? (
            <>
              {sidebarColumn}
              {timelineColumn}
            </>
          ) : (
            <>
              {timelineColumn}
              {sidebarColumn}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
