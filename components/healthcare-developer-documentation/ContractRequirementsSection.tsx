import { X } from "lucide-react";
import { Callout, DocSection, MONO } from "./shared";

const FIELDS = [
  {
    name: "interface_identification",
    description:
      "Exact service name, contract identifier, version, lifecycle and owning organization.",
  },
  {
    name: "operations",
    description:
      "Actual method, path, event topic or interaction identifier — only what is verified.",
  },
  {
    name: "request_response",
    description:
      "Field definitions, types, required/optional semantics, constraints, examples and validation errors.",
  },
  {
    name: "authorization",
    description:
      "Approved method, required permissions, environment and actor restrictions.",
  },
  {
    name: "semantics",
    description:
      "Source authority, idempotency, ordering, correction, consistency and transport versus review.",
  },
  {
    name: "limits",
    description:
      "Rate limits, quotas, timeouts, retries and pagination only when the source defines them; otherwise “not documented”.",
  },
  {
    name: "safety",
    description: "Data minimization, logging/redaction, permitted data and escalation.",
  },
  {
    name: "compatibility",
    description: "Version changes, migration, deprecation and dates if reviewed.",
  },
  {
    name: "verification",
    description:
      "Source artifact, checksum if applicable, named owner/reviewer and review validity.",
  },
];

export default function ContractRequirementsSection() {
  return (
    <DocSection
      id="contract-requirements"
      title="API contract requirements"
      description="What a reviewed reference must specify. Scope, version and authority must come from an approved technical source."
      image="contract-requirements.webp"
      imageAlt="Source code open in an editor on a dark monitor"
    >
      <div className="overflow-hidden rounded-[16px] bg-[#0F1222]">
        <div
          className={`${MONO} flex flex-wrap items-center justify-between gap-x-[16px] px-[19px] py-[11px] text-[12.5px] font-medium leading-[20px]`}
        >
          <span className="text-white">reviewed_reference</span>
          <span className="text-[#FFB066]">{"// fields only — no values"}</span>
        </div>
        <dl>
          {FIELDS.map((field) => (
            <div
              key={field.name}
              className="grid grid-cols-1 gap-x-[20px] gap-y-[4px] border-t border-white/[0.07] px-[19px] py-[14px] md:grid-cols-[240px_1fr]"
            >
              <dt className={`${MONO} text-[13px] font-medium leading-[20px] text-[#B7A6FF]`}>
                {field.name}
                <span aria-hidden="true" className="text-[#6B7190]">
                  :
                </span>
              </dt>
              <dd className="text-[14.5px] leading-[23px] text-[#C3C8DA]">
                {field.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <Callout tone="danger" icon={X}>
        No endpoint URLs, methods, schemas, credentials, numerical limits or
        executable code are invented. The approved contract remains the
        authoritative source.
      </Callout>
    </DocSection>
  );
}
