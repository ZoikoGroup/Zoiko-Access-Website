import Image from "next/image";
import { fontPoppins } from "./fonts";
import {
  containerClass,
  FigureCard,
  SectionEyebrow,
  SectionHeading,
  SectionLead,
} from "./ui";

const EXCEPTIONS = [
  {
    title: "Missing receiving owner",
    description: "No recipient acceptance or assignment evidenced.",
    resolution:
      "Sending organization verifies intended service and follows approved escalation.",
    dotColor: "bg-[#B93A34]",
  },
  {
    title: "Delayed acceptance",
    description: "Expected receiving decision not yet evidenced.",
    resolution: "Origin and receiving service follow approved process; no SLA.",
    dotColor: "bg-[#E3A23A]",
  },
  {
    title: "Invalid contact",
    description: "Destination not verified or mismatch.",
    resolution:
      "Authorized sender verifies route and intent; no silent reroute.",
    dotColor: "bg-[#B93A34]",
  },
  {
    title: "Undeliverable notice",
    description: "Technical delivery did not occur or is unverified.",
    resolution:
      "Transport/source owner reconciles; no repeated dispatch here.",
    dotColor: "bg-[#B93A34]",
  },
  {
    title: "Permission restriction",
    description: "Required purpose or authority not established.",
    resolution: "Source privacy owner resolves; no public consent action.",
    dotColor: "bg-[#E3A23A]",
  },
  {
    title: "Explicit decline",
    description: "Receiver records decline in defined scope.",
    resolution:
      "Responsible organizations determine authorized next steps.",
    dotColor: "bg-[#9AA6C0]",
  },
  {
    title: "More information needed",
    description: "Receiver requests permitted clarification.",
    resolution:
      "Source responds under approved rule; acceptance unestablished.",
    dotColor: "bg-[#E3A23A]",
  },
  {
    title: "Duplicate or late event",
    description: "Repeated or older event may not be new activity.",
    resolution:
      "Source/integration owner reconciles version and idempotency.",
    dotColor: "bg-[#9AA6C0]",
  },
  {
    title: "Stale or unavailable source",
    description: "Current evidence not verifiable.",
    resolution: "Source operations validates; preserve last verified fact.",
    dotColor: "bg-[#E3A23A]",
  },
  {
    title: "Disputed status",
    description: "Sources conflict about fact or ownership.",
    resolution:
      "Accountable source owners reconcile; no automatic resolution.",
    dotColor: "bg-[#B93A34]",
  },
  {
    title: "Follow-up owner missing",
    description: "Accepted scope does not identify next owner.",
    resolution: "Organization records explicit assignment; no completion.",
    dotColor: "bg-[#E3A23A]",
  },
] as const;

export default function ExceptionsList() {
  return (
    <section
      id="exceptions"
      className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]"
    >
      <div
        className={`${containerClass} grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,683fr)_minmax(0,578fr)] lg:gap-14`}
      >
        <div className="flex flex-col items-start">
          <SectionEyebrow>T09 · EXCEPTIONS</SectionEyebrow>
          <SectionHeading>When a handoff cannot progress.</SectionHeading>
          <SectionLead>
            Responsible organizations resolve exceptions through their approved
            procedures. An unresolved state is not a completed transition. Do
            not enter personal or health information here.
          </SectionLead>

          <div className="mt-8 grid w-full grid-cols-1 gap-x-8 sm:grid-cols-2">
            {EXCEPTIONS.map((item) => (
              <div
                key={item.title}
                className="grid grid-cols-[10px_minmax(0,1fr)] gap-3.5 border-t border-[#E3E8F1] py-4"
              >
                <span
                  className={`mt-2 h-2.5 w-2.5 rounded-[5px] ${item.dotColor}`}
                  aria-hidden="true"
                />
                <div>
                  <h3
                    className={`${fontPoppins} text-[15px] font-bold leading-[24.75px] text-[#243B73]`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`${fontPoppins} pt-0.5 text-[13.5px] font-normal leading-[22px] text-[#5B6678]`}
                  >
                    {item.description}
                  </p>
                  <p
                    className={`${fontPoppins} pt-1 text-[12.5px] italic leading-[20.63px] text-[#4267D5]`}
                  >
                    {item.resolution}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex w-full items-start gap-3.5 rounded-[16px] bg-[#FDECEB] px-[22px] py-5">
            <Image
              src="/discharge-transition-coordination/icon-t09-safe-rule.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />
            <p
              className={`${fontPoppins} text-[14px] leading-[23.1px] text-[#B93A34]`}
            >
              <strong className="font-bold">Safe recovery rule.</strong> No
              send, accept, retry, escalated clinical priority, consent,
              alternative placement or patient action is performed here. For
              individual care concerns, use the responsible provider; for
              emergencies, use local emergency services.
            </p>
          </div>
        </div>

        <FigureCard
          src="/discharge-transition-coordination/t09-exceptions.webp"
          alt="Uncertainty stays visible"
          caption="Uncertainty stays visible"
        />
      </div>
    </section>
  );
}
