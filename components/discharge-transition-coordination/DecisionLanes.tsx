import Image from "next/image";
import { fontPoppins } from "./fonts";
import {
  containerClass,
  FigureCard,
  SectionEyebrow,
  SectionHeading,
  SectionLead,
} from "./ui";

const CLINICAL_LANE = [
  {
    title: "Sender",
    description: "Readiness · instructions · clinical responsibility",
  },
  {
    title: "Receiving reviewer",
    description: "Suitability · explicit scoped acceptance",
  },
  {
    title: "Follow-up professional",
    description: "Decisions within assigned scope",
  },
] as const;

const ADMIN_LANE = [
  { title: "Prepare / send", description: "Source records" },
  {
    title: "Transport / receive",
    description: "Technical result and distinct intake",
  },
  { title: "Assign / report", description: "Owner and permitted event" },
] as const;

const DEFINITIONS = [
  {
    term: "Sender decision",
    description:
      "Responsible sending clinician uses approved local process. Do not infer readiness from a prepared message.",
  },
  {
    term: "Acceptance",
    description:
      "Only an appropriately authorized receiver records decision and scope; no unrelated responsibility inferred.",
  },
  {
    term: "Unaccepted / more information",
    description:
      "No acceptance implied; origin and receiver use approved next steps, not automated substitution.",
  },
  {
    term: "Follow-through",
    description:
      "An assigned owner may report activity or completion; evidence applies only to its defined scope.",
  },
  {
    term: "Separate appointment",
    description:
      "Only the source scheduler can establish a confirmed appointment. No visit promise on this page.",
  },
] as const;

export default function DecisionLanes() {
  return (
    <section
      id="decisions"
      className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]"
    >
      <div
        className={`${containerClass} grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,497fr)_minmax(0,780fr)] lg:gap-14`}
      >
        <FigureCard
          src="/discharge-transition-coordination/t04b-decision-lanes.webp"
          alt="Clinical authority stays with professionals"
          caption="Clinical authority stays with professionals"
        />

        <div className="flex flex-col items-start">
          <SectionEyebrow>T04 · DECISION LANES</SectionEyebrow>
          <SectionHeading>
            Clinical decisions are different from coordination events.
          </SectionHeading>
          <SectionLead>
            Technical transport and administrative receipt can support a
            transition; they do not make the clinical decision.
          </SectionLead>

          {/* Clinical Authority Lane */}
          <div className="mt-7 w-full rounded-[18px] bg-[linear-gradient(135deg,#F1ECFF_0%,#E6DEFF_100%)] p-5">
            <div className="flex items-center gap-2.5">
              <Image
                src="/discharge-transition-coordination/icon-lane-clinical.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
              <h3
                className={`${fontPoppins} text-[12px] font-bold uppercase tracking-[0.06em] text-[#7657E8]`}
              >
                Clinical authority lane
              </h3>
            </div>
            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {CLINICAL_LANE.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[12px] bg-white p-3.5 shadow-[0_1px_4px_rgba(36,59,115,0.06)]"
                >
                  <p
                    className={`${fontPoppins} text-[14px] font-bold leading-[23.1px] text-[#243B73]`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`${fontPoppins} pt-1 text-[13px] font-normal leading-[21.45px] text-[#5B6678]`}
                  >
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Lane Separator */}
          <div className="my-3 flex w-full items-center gap-3">
            <span className="h-[1.6px] flex-1 bg-[#F3B8B4]" aria-hidden="true" />
            <p
              className={`${fontPoppins} text-center text-[12.5px] font-semibold leading-[20.63px] text-[#B93A34]`}
            >
              No event in the lower lane establishes a clinical decision alone
            </p>
            <span className="h-[1.6px] flex-1 bg-[#F3B8B4]" aria-hidden="true" />
          </div>

          {/* Administrative & Technical Evidence Lane */}
          <div className="w-full rounded-[18px] bg-[linear-gradient(135deg,#EEF3FE_0%,#E1E9FC_100%)] p-5">
            <div className="flex items-center gap-2.5">
              <Image
                src="/discharge-transition-coordination/icon-lane-admin.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
              <h3
                className={`${fontPoppins} text-[12px] font-bold uppercase tracking-[0.06em] text-[#4267D5]`}
              >
                Administrative &amp; technical evidence lane
              </h3>
            </div>
            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {ADMIN_LANE.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[12px] bg-white p-3.5 shadow-[0_1px_4px_rgba(36,59,115,0.06)]"
                >
                  <p
                    className={`${fontPoppins} text-[14px] font-bold leading-[23.1px] text-[#243B73]`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`${fontPoppins} pt-1 text-[13px] font-normal leading-[21.45px] text-[#5B6678]`}
                  >
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Definitions */}
          <dl className="mt-6 w-full divide-y divide-[#E3E8F1] border-t border-[#E3E8F1]">
            {DEFINITIONS.map((item) => (
              <div
                key={item.term}
                className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-5"
              >
                <dt
                  className={`${fontPoppins} text-[14px] font-semibold leading-[23.1px] text-[#243B73]`}
                >
                  {item.term}
                </dt>
                <dd
                  className={`${fontPoppins} text-[14px] font-normal leading-[23.1px] text-[#5B6678]`}
                >
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
