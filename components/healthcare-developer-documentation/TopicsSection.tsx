"use client";

import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { CARD, DocSection, IconTile, MONO, POPPINS } from "./shared";
import { useTopicSearch } from "./TopicSearchContext";

export default function TopicsSection() {
  const { query, setQuery, results } = useTopicSearch();

  return (
    <DocSection
      id="topics"
      title="Documentation topics"
      description="Six educational topics. Each leads to a section on this page — informational, not SDK or API documentation."
      image="documentation-topics.webp"
      imageAlt="Laptop with code on screen beside a plant and a yellow mug"
      first
    >
      {results.length > 0 ? (
        <ul className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 xl:grid-cols-3">
          {results.map((topic) => (
            <li key={topic.title}>
              <SmoothHashLink
                href={`#${topic.target}`}
                className={`${CARD} flex h-full flex-col p-[22px] transition-colors hover:border-[#B7A6FF]`}
              >
                <IconTile icon={topic.icon} size={44} />
                <h3
                  className={`${POPPINS} mt-[14px] text-[17px] font-semibold leading-[27px] text-[#0F1222]`}
                >
                  {topic.title}
                </h3>
                <p className="mt-[7px] text-[14px] leading-[22.6px] text-[#4A5068]">
                  {topic.description}
                </p>
                <span className={`${MONO} mt-auto pt-[5px] text-[12px] leading-[18px] text-[#71778F]`}>
                  #{topic.target}
                </span>
              </SmoothHashLink>
            </li>
          ))}
        </ul>
      ) : (
        <div className={`${CARD} p-[28px]`}>
          <p className="break-words text-[15px] leading-[24px] text-[#4A5068]">
            No topics match “{query.trim()}”, and no technical references are
            published here yet.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-[12px] cursor-pointer text-[14.5px] font-semibold text-[#4F2FD6] hover:underline"
          >
            Show all topics
          </button>
        </div>
      )}
    </DocSection>
  );
}
