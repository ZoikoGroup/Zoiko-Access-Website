import { BookOpen, TriangleAlert } from "lucide-react";
import { Callout, CARD, DocSection, MONO, POPPINS } from "./shared";

const PREREQUISITES = [
  {
    title: "Purpose",
    description:
      "Identify the purpose, scope, authorized stakeholders and intended receiving organization.",
  },
  {
    title: "Authority",
    description:
      "Confirm legal basis and organization-approved permission for the data and action.",
  },
  {
    title: "Technical contract",
    description:
      "Obtain the reviewed interface specification, version and supported environment.",
  },
  {
    title: "Assurance",
    description:
      "Obtain security, privacy and clinical-governance reviews appropriate to the integration.",
  },
  {
    title: "Validation",
    description:
      "Agree synthetic scenarios, negative cases, acceptance criteria and accountable reviewers.",
  },
  {
    title: "Release",
    description:
      "Obtain independent operational and release authorization; define monitoring, rollback, expiry and revocation.",
  },
];

export default function PrerequisitesSection() {
  return (
    <DocSection
      id="integration-prerequisites"
      title="Integration prerequisites"
      description="Before building a connection, confirm a legitimate use case, accountable owners and the reviewed technical agreement that defines the exchange."
      image="integration-prerequisites.webp"
      imageAlt="Team planning with sticky notes on a wall during a meeting"
    >
      <ol className="grid grid-cols-1 gap-[13px] md:grid-cols-2">
        {PREREQUISITES.map((item, index) => (
          <li key={item.title} className={`${CARD} flex gap-[14px] p-[18px] pl-[20px]`}>
            <span
              aria-hidden="true"
              className={`${MONO} flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#0F1222] text-[14px] font-semibold text-white`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3
                className={`${POPPINS} text-[16px] font-semibold leading-[25px] text-[#0F1222]`}
              >
                {item.title}
              </h3>
              <p className="mt-[3px] text-[14px] leading-[23px] text-[#4A5068]">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <Callout tone="info" icon={BookOpen}>
        Implementation guidance is not yet published; continue reviewing the
        prerequisites above.
      </Callout>
      <Callout tone="warning" icon={TriangleAlert} label="Boundary">
        A public readiness checklist — not an application, compliance
        attestation, signed contract or credential request. No submissions,
        uploads or personal data.
      </Callout>
    </DocSection>
  );
}
