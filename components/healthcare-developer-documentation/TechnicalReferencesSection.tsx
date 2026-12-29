import { FileText } from "lucide-react";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { CARD, DocSection, EmptyState, MONO, POPPINS } from "./shared";

const STATUSES = [
  {
    status: "none",
    title: "Document release",
    description: "No release-specific reference published here.",
  },
  {
    status: "not verified",
    title: "Sandbox / test",
    description: "No public test access verified.",
  },
  {
    status: "not verified",
    title: "Production",
    description: "No production access verified.",
  },
  {
    status: "n/a",
    title: "Qualification",
    description: "No certification or enrollment granted by viewing.",
  },
];

export default function TechnicalReferencesSection() {
  return (
    <DocSection
      id="technical-references"
      title="Reviewed technical references"
      description="This directory lists only reviewed documents approved for public release. A published document does not establish test or production access."
      image="technical-references.webp"
      imageAlt="Library shelves filled with reference books under hanging lights"
    >
      <EmptyState
        icon={FileText}
        title="No release-specific technical references are published here."
        description="Browse the educational topics and integration prerequisites while reviewed references are unavailable."
        action={
          <SmoothHashLink
            href="#integration-prerequisites"
            className="inline-flex min-h-[50px] shrink-0 items-center justify-center self-start rounded-[10px] border border-[#E4E6EE] bg-white px-[22px] text-[14.5px] font-semibold text-[#0F1222] transition-colors hover:border-[#B7A6FF] md:self-auto"
          >
            Review integration prerequisites
          </SmoothHashLink>
        }
      />
      <ul className="mt-[15px] grid grid-cols-1 gap-[11px] sm:grid-cols-2 xl:grid-cols-4">
        {STATUSES.map((item) => (
          <li key={item.title} className={`${CARD} px-[16px] pb-[14px] pt-[18px]`}>
            <span
              className={`${MONO} inline-flex items-center gap-[6px] rounded-[6px] bg-[#F2F3F7] px-[8px] py-[3px] text-[12.5px] font-medium leading-[19px] text-[#5C6280]`}
            >
              <span aria-hidden="true" className="h-[6px] w-[6px] rounded-full bg-[#9AA0B5]" />
              {item.status}
            </span>
            <h3
              className={`${POPPINS} mt-[8px] text-[14.5px] font-semibold leading-[23px] text-[#0F1222]`}
            >
              {item.title}
            </h3>
            <p className="mt-[5px] text-[13.5px] leading-[25px] text-[#4A5068]">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </DocSection>
  );
}
