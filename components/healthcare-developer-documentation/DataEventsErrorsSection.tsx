import { Layers, RotateCw, Route, TriangleAlert, X, Zap } from "lucide-react";
import { ConceptGrid, DocSection, MONO, TextLink, type ConceptCard } from "./shared";

const CONCEPTS: ConceptCard[] = [
  {
    icon: Route,
    title: "Source and provenance",
    description:
      "Preserve authoritative source, reference, version and effective time; corrections are traceable.",
  },
  {
    icon: Layers,
    title: "Data minimization",
    description:
      "Exchange only permitted information necessary for the approved purpose.",
  },
  {
    icon: Zap,
    title: "Event semantics",
    description:
      "A publication, delivery attempt or transport acknowledgement is not clinical review, workflow acceptance or medical action.",
  },
  {
    icon: TriangleAlert,
    title: "Failure categories",
    description:
      "Unauthorized scope, invalid input, duplicate delivery, unavailable source, timeout, version mismatch, corrected information.",
  },
  {
    icon: RotateCw,
    title: "Recovery",
    description:
      "Follow the reviewed contract: reject unsafe requests, preserve uncertainty, retry only within approved limits, escalate to the accountable owner.",
  },
];

const STATES = [
  { state: "Received", neverInfer: "A person has reviewed the record." },
  { state: "Duplicate", neverInfer: "A new clinical action is required." },
  { state: "Timeout", neverInfer: "The requested action definitely succeeded or failed." },
  {
    state: "Corrected information",
    neverInfer: "An earlier version can be silently overwritten.",
  },
  { state: "Denied", neverInfer: "Retrying with a guessed credential is allowed." },
];

export default function DataEventsErrorsSection() {
  return (
    <DocSection
      id="data-events-errors"
      title="Data, events and error handling"
      description="Illustrative concepts only — no invented live error codes or operational actions."
      image="data-events-errors.webp"
      imageAlt="Dashboard with charts on a computer screen"
    >
      <ConceptGrid items={CONCEPTS} />
      <div className="mt-[17px] overflow-hidden rounded-[16px] border border-[#ECEDF3] bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-[#7657E8] text-[11.5px] uppercase leading-[20px] tracking-[0.09em] text-white">
              <th scope="col" className="w-[38%] px-[14px] py-[10px] font-semibold sm:w-[30%] sm:px-[18px]">
                Conceptual state
              </th>
              <th scope="col" className="px-[14px] py-[10px] font-semibold sm:px-[18px]">
                Never infer
              </th>
            </tr>
          </thead>
          <tbody>
            {STATES.map((row) => (
              <tr key={row.state} className="border-t border-[#ECEDF3] align-top">
                <th
                  scope="row"
                  className={`${MONO} px-[14px] py-[13px] text-[13px] font-semibold leading-[23px] text-[#0F1222] sm:px-[18px] sm:text-[14px]`}
                >
                  {row.state}
                </th>
                <td className="px-[14px] py-[13px] text-[14.5px] leading-[23px] text-[#7E2A1E] sm:px-[18px]">
                  <span className="flex gap-[4px]">
                    <X
                      className="mt-[4px] h-[15px] w-[15px] shrink-0 text-[#D6402B]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    {row.neverInfer}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <TextLink href="/partners-sdks-webhooks-events">SDKs, Webhooks &amp; Events</TextLink>
    </DocSection>
  );
}
