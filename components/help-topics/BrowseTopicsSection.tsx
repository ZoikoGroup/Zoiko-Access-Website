"use client";

import Image from "next/image";
import { ArrowRight, Compass } from "lucide-react";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { ASSETS, CONTAINER, POPPINS, SectionHeader } from "./shared";
import { useTopicFilter } from "./TopicFilterContext";
import type { HelpTopic } from "./topics";

function TopicCard({ topic, wide }: { topic: HelpTopic; wide: boolean }) {
  const Icon = topic.icon;
  return (
    <li className={wide ? "sm:col-span-2" : ""}>
      <SmoothHashLink
        href={`#${topic.id}`}
        className={`group flex h-full min-h-[335px] flex-col overflow-hidden rounded-[28px] border border-[#E6E8F2] bg-white shadow-[0_12px_24px_-10px_rgba(22,36,90,0.22)] transition-shadow hover:shadow-[0_18px_32px_-10px_rgba(22,36,90,0.32)] ${
          wide ? "sm:flex-row" : ""
        }`}
      >
        <div
          className={`relative h-[150px] shrink-0 ${wide ? "sm:h-auto sm:w-[46%]" : ""}`}
        >
          <Image
            src={`${ASSETS}/card-${topic.id}.webp`}
            alt=""
            fill
            sizes="340px"
            className="object-cover"
          />
          <span
            className={`absolute -bottom-[24px] left-[18px] flex h-[54px] w-[54px] items-center justify-center rounded-[17px] text-white shadow-[0_10px_20px_-6px_rgba(22,36,90,0.45)] ${
              wide ? "sm:bottom-[18px]" : ""
            }`}
            style={{ backgroundColor: topic.color }}
          >
            <Icon className="h-[24px] w-[24px]" strokeWidth={1.8} aria-hidden="true" />
          </span>
        </div>
        <div
          className={`flex flex-1 flex-col px-[20px] pb-[16px] pt-[34px] ${
            wide ? "sm:px-[28px] sm:pb-[20px] sm:pt-[26px]" : ""
          }`}
        >
          <h3
            className={`${POPPINS} text-[18.5px] font-semibold leading-[32px] tracking-[-0.01em] text-[#16245A]`}
          >
            {topic.title}
          </h3>
          <p className="mt-[6px] text-[14px] leading-[22.6px] text-[#4A5270]">
            {topic.description}
          </p>
          <span className="mt-auto inline-flex items-center gap-[5px] pt-[6px] text-[13.5px] font-semibold leading-[22px] text-[#6440D6] group-hover:underline">
            Read summary
            <ArrowRight className="h-[13px] w-[13px]" strokeWidth={2.4} aria-hidden="true" />
          </span>
        </div>
      </SmoothHashLink>
    </li>
  );
}

export default function BrowseTopicsSection() {
  const { results, reset } = useTopicFilter();

  return (
    <section
      id="browse-topics"
      aria-labelledby="browse-topics-title"
      className="w-full scroll-mt-[68px] bg-white pb-[50px] pt-[60px] lg:scroll-mt-[90px]"
    >
      <div className={CONTAINER}>
        <SectionHeader
          id="browse-topics-title"
          icon={Compass}
          eyebrow="Browse"
          title="Seven topics,"
          highlight="plain answers"
          description="Each topic opens a short summary below: a direct answer, what to understand and what this page can’t do."
        />
        {results.length > 0 ? (
          <ul className="mt-[32px] grid grid-cols-1 gap-[17px] sm:grid-cols-2 xl:grid-cols-4">
            {results.map((topic) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                wide={topic.id === "getting-started"}
              />
            ))}
          </ul>
        ) : (
          <div className="mt-[32px] rounded-[28px] border border-dashed border-[#D5D9E8] p-[28px]">
            <p className="text-[15.5px] leading-[25px] text-[#4A5270]">
              No topics match these filters. Try a broader word or another
              audience.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-[10px] cursor-pointer text-[14.5px] font-semibold text-[#6440D6] hover:underline"
            >
              Show all topics
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
