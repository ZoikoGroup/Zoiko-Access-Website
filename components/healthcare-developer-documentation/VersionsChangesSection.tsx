import { Tag } from "lucide-react";
import { CARD, DocSection, EmptyState, MONO } from "./shared";

const LIFECYCLE = [
  {
    label: "preview",
    tone: "bg-[#E8F1FF] text-[#1D4FA8]",
    description: "Only if explicitly released for defined non-production use, with caveats.",
  },
  {
    label: "supported",
    tone: "bg-[#E2F6EE] text-[#0B6B4A]",
    description: "Only with evidence of current authorized support.",
  },
  {
    label: "deprecated",
    tone: "bg-[#FFF4E0] text-[#8A5606]",
    description:
      "Sourced notice, affected version, migration guidance and approved dates.",
  },
  {
    label: "retired · withdrawn",
    tone: "bg-[#F2F3F7] text-[#5C6280]",
    description:
      "No active integration actions; withdrawn items leave search and links.",
  },
];

export default function VersionsChangesSection() {
  return (
    <DocSection
      id="versions-changes"
      title="Versions and changes"
      description="Documentation revisions and interface versions are separate. Use the version agreed for your integration."
      image="versions-changes.webp"
      imageAlt="Large open-plan office with people working at desks"
    >
      <EmptyState
        icon={Tag}
        title="No interface versions or release notes are published here."
        description="No synthesized “v1” or “latest”. A version selector appears only for two or more authorized versions of the same resource."
      />
      <ul className="mt-[15px] grid grid-cols-1 gap-[11px] sm:grid-cols-2 xl:grid-cols-4">
        {LIFECYCLE.map((item) => (
          <li key={item.label} className={`${CARD} px-[16px] pb-[14px] pt-[17px]`}>
            <span
              className={`${MONO} inline-block rounded-[6px] px-[8px] py-[3px] text-[12.5px] font-semibold leading-[19px] ${item.tone}`}
            >
              {item.label}
            </span>
            <p className="mt-[8px] text-[13.5px] leading-[21.6px] text-[#4A5068]">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </DocSection>
  );
}
