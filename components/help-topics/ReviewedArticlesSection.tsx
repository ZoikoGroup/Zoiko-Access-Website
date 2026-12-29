import { BookOpen, FileText } from "lucide-react";
import { CONTAINER, POPPINS, SectionHeader } from "./shared";

export default function ReviewedArticlesSection() {
  return (
    <section
      aria-labelledby="reviewed-articles-title"
      className="w-full bg-white pb-[50px] pt-[50px]"
    >
      <div className={CONTAINER}>
        <SectionHeader
          id="reviewed-articles-title"
          icon={BookOpen}
          eyebrow="Articles"
          title="Reviewed help"
          highlight="articles"
          description="Articles appear here only once reviewed and published, with their audience, country scope and review date."
        />
        <div className="mt-[32px] flex flex-col gap-[20px] rounded-[28px] border border-dashed border-[#D5D9E8] p-[28px] sm:flex-row sm:items-center">
          <span className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[20px] bg-[#F3EFFE] text-[#6440D6]">
            <FileText className="h-[27px] w-[27px]" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div>
            <h3
              className={`${POPPINS} text-[19.5px] font-semibold leading-[30px] tracking-[-0.01em] text-[#16245A]`}
            >
              No reviewed articles are available here yet.
            </h3>
            <p className="mt-[6px] text-[14.5px] leading-[24px] text-[#4A5270]">
              Browse the topic summaries above.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
