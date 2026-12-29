"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { ASSETS, CONTAINER, POPPINS } from "./shared";
import { useTopicFilter } from "./TopicFilterContext";
import type { HelpTopic } from "./topics";

const LABEL = "text-[12px] font-semibold uppercase leading-[19px] tracking-[0.1em]";

function TopicSummary({ topic }: { topic: HelpTopic }) {
  const Icon = topic.icon;
  const limits = (
    <div className="rounded-[18px] bg-[#FFF4F0] px-[18px] pb-[18px] pt-[14px]">
      <h4 className={`${LABEL} text-[#B93E2A]`}>What this does not do</h4>
      <p className="mt-[5px] text-[14.5px] leading-[23px] text-[#7E2A1E]">{topic.limits}</p>
    </div>
  );

  return (
    <article
      id={topic.id}
      aria-labelledby={`${topic.id}-title`}
      className="grid scroll-mt-[84px] grid-cols-1 overflow-hidden rounded-[32px] border border-[#E6E8F2] bg-white shadow-[0_16px_32px_-14px_rgba(22,36,90,0.25)] md:grid-cols-[260px_1fr] lg:scroll-mt-[133px] xl:grid-cols-[320px_1fr]"
    >
      <div className="relative flex min-h-[240px] flex-col justify-end p-[30px] text-white">
        <Image
          src={`${ASSETS}/summary-${topic.id}.webp`}
          alt=""
          fill
          sizes="(min-width: 768px) 320px, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#16245A]/15 via-[#16245A]/55 to-[#16245A]/95"
        />
        <div className="relative">
          <span
            className="flex h-[52px] w-[52px] items-center justify-center rounded-[16px]"
            style={{ backgroundColor: topic.color }}
          >
            <Icon className="h-[21px] w-[21px]" strokeWidth={1.9} aria-hidden="true" />
          </span>
          <h3
            id={`${topic.id}-title`}
            className={`${POPPINS} mt-[13px] text-[26px] font-bold leading-[30px] tracking-[-0.02em]`}
          >
            {topic.title}
          </h3>
          <p className="mt-[11px] text-[12.5px] leading-[20px] text-[#E2E6F5]">
            Educational summary · requires content approval before release
          </p>
        </div>
      </div>

      <div className="flex flex-col px-[20px] py-[26px] sm:px-[34px] sm:py-[32px]">
        <p className="border-l-4 border-[#7657E8] pl-[18px] text-[16.5px] leading-[27px] text-[#16245A]">
          {topic.answer}
        </p>

        {topic.roles ? (
          <>
            <ul className="mt-[16px] grid grid-cols-1 gap-[10px] lg:grid-cols-3">
              {topic.roles.map((role) => (
                <li key={role.title} className="rounded-[16px] bg-[#F3EFFE] px-[16px] py-[12px]">
                  <h4
                    className={`${POPPINS} text-[14.5px] font-semibold leading-[25px] text-[#16245A]`}
                  >
                    {role.title}
                  </h4>
                  <p className="mt-[3px] text-[13.5px] leading-[25px] text-[#4A5270]">
                    {role.text}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-[16px] grid grid-cols-1 gap-[22px] lg:grid-cols-2">{limits}</div>
          </>
        ) : (
          <div className="mt-[16px] grid grid-cols-1 gap-[22px] lg:grid-cols-2">
            {topic.detail ? (
              <div>
                <h4 className={`${LABEL} text-[#667085]`}>{topic.detail.label}</h4>
                <p className="mt-[5px] text-[14.5px] leading-[23px] text-[#4A5270]">
                  {topic.detail.text}
                </p>
              </div>
            ) : null}
            {limits}
          </div>
        )}

        <div className="mt-auto pt-[16px]">
          <div className="flex flex-wrap items-center gap-[10px] border-t border-[#EDEFF6] pt-[15px]">
            <Link
              href="/help-center"
              className="inline-flex min-h-[42px] items-center gap-[9px] rounded-full bg-[#16245A] px-[16px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#243B73]"
            >
              Return to Help Center
              <ArrowRight className="h-[13px] w-[13px]" strokeWidth={2.4} aria-hidden="true" />
            </Link>
            {topic.upcomingGuide ? (
              <p className="inline-flex min-h-[42px] items-center gap-[10px] rounded-[21px] bg-[#F1F0ED] px-[15px] py-[8px] text-[13px] font-semibold leading-[20px] text-[#5B6275]">
                <BookOpen className="h-[17px] w-[17px] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                “{topic.upcomingGuide}” — not yet published
              </p>
            ) : null}
            <p className="text-[13px] leading-[20px] text-[#667085] lg:ml-auto">
              For:{" "}
              {topic.audiences === "all" ? "All audiences" : topic.audiences.join(", ")}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function TopicSummariesSection() {
  const { results } = useTopicFilter();
  if (results.length === 0) return null;

  return (
    <section aria-label="Topic summaries" className="w-full bg-[#F6F9FC] py-[50px]">
      <div className={`${CONTAINER} flex flex-col gap-[23px]`}>
        {results.map((topic) => (
          <TopicSummary key={topic.id} topic={topic} />
        ))}
      </div>
    </section>
  );
}
