import { fontMono, fontPoppins } from "./fonts";
import {
  containerClass,
  FigureCard,
  InfoFootnote,
  SectionEyebrow,
  SectionHeading,
  SectionLead,
} from "./ui";

const EVENTS = [
  {
    event: "sender.handoff_prepared / sent",
    meaning: "Source facts separate from clinical discharge decision.",
  },
  {
    event: "transport.delivery_confirmed",
    meaning: "Contract-specific technical result; receiver receipt separate.",
  },
  {
    event: "receiver.acknowledged / review_started",
    meaning: "Operational recognition distinct from clinical review.",
  },
  {
    event: "receiver.decision_recorded",
    meaning: "Explicit source, authority, disposition and scoped acceptance.",
  },
  {
    event: "followup.assigned / activity / completed",
    meaning: "Distinct source facts; never inferred from other events.",
  },
  {
    event: "source.correction / dispute",
    meaning: "Authoritative version and reconciliation; unknown until verified.",
  },
  {
    event: "security & permissions",
    meaning:
      "Approved recipient, purpose, least privilege, integrity, audit, bounded retry, incident owner.",
  },
] as const;

export default function SourceSystems() {
  return (
    <section
      id="systems"
      className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]"
    >
      <div
        className={`${containerClass} grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,724fr)_minmax(0,554fr)] lg:gap-14`}
      >
        <div className="flex flex-col items-start">
          <SectionEyebrow>T12 · SOURCE SYSTEMS</SectionEyebrow>
          <SectionHeading>
            Keep authority with the source systems.
          </SectionHeading>
          <SectionLead>
            An approved connection can exchange defined messages within a
            permitted scope. Each organization remains authoritative for its own
            records and decisions.
          </SectionLead>

          {/* 3-Box Architecture Flow */}
          <div className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-[16px] border border-[#E3E8F1] bg-white p-4">
              <p
                className={`${fontPoppins} text-[11px] font-bold uppercase tracking-[0.08em] text-[#7657E8]`}
              >
                SENDING SOURCE
              </p>
              <p
                className={`${fontPoppins} pt-1.5 text-[14.5px] font-bold leading-[22px] text-[#243B73]`}
              >
                Prepared · dispatch · clinical decision
              </p>
            </div>

            <div className="rounded-[16px] bg-[linear-gradient(135deg,#4267D5_0%,#7657E8_100%)] p-4 text-white">
              <p
                className={`${fontPoppins} text-[11px] font-bold uppercase tracking-[0.08em]`}
              >
                APPROVED ROUTING
              </p>
              <p
                className={`${fontPoppins} pt-1.5 text-[14.5px] font-bold leading-[22px]`}
              >
                Scoped transport evidence
              </p>
            </div>

            <div className="rounded-[16px] border border-[#E3E8F1] bg-white p-4">
              <p
                className={`${fontPoppins} text-[11px] font-bold uppercase tracking-[0.08em] text-[#7657E8]`}
              >
                RECEIVING SOURCE
              </p>
              <p
                className={`${fontPoppins} pt-1.5 text-[14.5px] font-bold leading-[22px] text-[#243B73]`}
              >
                Receipt · review · scoped decision
              </p>
            </div>
          </div>

          <div className="mt-3 flex w-full flex-col gap-2">
            <div className="rounded-[14px] bg-[#EEEAFE] px-4 py-3 text-[#243B73]">
              <p className={`${fontPoppins} text-[13.5px] leading-[22px]`}>
                <strong className="font-bold">Separate follow-up owner</strong>{" "}
                — assignment, reported activity, completion.
              </p>
            </div>
            <div className="rounded-[14px] bg-[#FFF5E2] px-4 py-3 text-[#243B73]">
              <p className={`${fontPoppins} text-[13.5px] leading-[22px]`}>
                <strong className="font-bold">Independent scheduler</strong> —
                appointment confirmation from its own source only.
              </p>
            </div>
          </div>

          {/* Monospace Event Rows */}
          <div className="mt-5 w-full divide-y divide-[#E3E8F1] border-t border-[#E3E8F1]">
            {EVENTS.map((item) => (
              <div
                key={item.event}
                className="grid grid-cols-1 gap-1.5 py-3 sm:grid-cols-[270px_minmax(0,1fr)] sm:gap-4"
              >
                <code
                  className={`${fontMono} text-[12.5px] font-medium leading-[21px] text-[#7657E8]`}
                >
                  {item.event}
                </code>
                <p
                  className={`${fontPoppins} text-[13px] font-normal leading-[21.45px] text-[#5B6678]`}
                >
                  {item.meaning}
                </p>
              </div>
            ))}
          </div>

          <InfoFootnote iconSrc="/discharge-transition-coordination/icon-t12-info.svg">
            Event names are illustrative, not existing endpoints.
          </InfoFootnote>
        </div>

        <FigureCard
          src="/discharge-transition-coordination/t12-source-systems.webp"
          alt="Conceptual architecture"
          caption="Conceptual architecture"
          aspectClass="h-[300px] sm:h-[352px]"
        />
      </div>
    </section>
  );
}
