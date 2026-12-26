import { fontPoppins } from "./fonts";
import {
  containerClass,
  FigureCard,
  InfoFootnote,
  SectionEyebrow,
  SectionHeading,
  SectionLead,
} from "./ui";

const STEP_COLUMNS = [
  {
    title: "Next step assigned",
    description: "Owner, scope and assignment recorded.",
    notYet: "Activity, appointment or completion",
    heightClass: "lg:h-[206px]",
    tone: "lavender",
  },
  {
    title: "Activity reported",
    description: "Owner records defined follow-up activity.",
    notYet: "Entire transition completed",
    heightClass: "lg:h-[230px]",
    tone: "lavender",
  },
  {
    title: "Completion recorded",
    description: "Source records completion of a named task.",
    notYet: "All care duties or outcome completed",
    heightClass: "lg:h-[258px]",
    tone: "lavender",
  },
  {
    title: "Appointment confirmed",
    description: "Independent scheduler records it.",
    notYet: "Acceptance or completed visit",
    heightClass: "lg:h-[295px]",
    tone: "blue",
  },
  {
    title: "Unknown / correction",
    description: "Missing evidence or verified correction.",
    notYet: "Cancellation, reassignment or success",
    heightClass: "lg:h-[225px]",
    tone: "amber",
  },
] as const;

const BUBBLES = [
  {
    title: "Handoff sent",
    description: "Sender dispatch evidence; no acceptance.",
    align: "left",
  },
  {
    title: "Next-step owner assigned",
    description: "Source assignment; no appointment or completion.",
    align: "right",
  },
  {
    title: "Receiving decision recorded",
    description: "Disposition within approved scope; private service only.",
    align: "left",
  },
  {
    title: "Receiving service acknowledged",
    description: "Receiver recognition; no clinical decision.",
    align: "right",
  },
  {
    title: "Follow-up reported",
    description: "Owner documents specific activity; no broader inferred outcome.",
    align: "left",
  },
] as const;

export default function FollowThrough() {
  return (
    <section
      id="follow-through"
      className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]"
    >
      <div
        className={`${containerClass} grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,470fr)_minmax(0,782fr)] lg:gap-14`}
      >
        <FigureCard
          src="/discharge-transition-coordination/t10-follow-through.webp"
          alt="Next-step ownership is explicit"
          caption="Next-step ownership is explicit"
          aspectClass="h-[300px] sm:h-[353px]"
        />

        <div className="flex flex-col items-start">
          <SectionEyebrow>T10 · FOLLOW-THROUGH</SectionEyebrow>
          <SectionHeading>Assignment is not completion.</SectionHeading>
          <SectionLead>
            A responsible organization can record a next-step owner and later
            report activity or completion, within its approved process. No
            record is shown or updated here.
          </SectionLead>

          {/* 5 Stepped Columns */}
          <div className="mt-8 grid w-full grid-cols-1 items-end gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {STEP_COLUMNS.map((col) => {
              const styleClass =
                col.tone === "blue"
                  ? "border-[#D2DCF7] bg-[linear-gradient(180deg,#FFFFFF_0%,#EAF0FD_100%)]"
                  : col.tone === "amber"
                    ? "border-[#F1D9A8] bg-[#FFF5E2]"
                    : "border-[#E4DDFD] bg-[linear-gradient(180deg,#FFFFFF_0%,#F4F1FF_100%)]";

              return (
                <div
                  key={col.title}
                  className={`flex flex-col justify-between rounded-t-[14px] border p-4 ${styleClass} ${col.heightClass}`}
                >
                  <div>
                    <h3
                      className={`${fontPoppins} pb-1.5 text-[14px] font-bold leading-[20px] text-[#243B73]`}
                    >
                      {col.title}
                    </h3>
                    <p
                      className={`${fontPoppins} text-[12.5px] font-normal leading-[19.5px] text-[#5B6678]`}
                    >
                      {col.description}
                    </p>
                  </div>
                  <p
                    className={`${fontPoppins} pt-3 text-[12px] italic leading-[18.5px] text-[#B93A34]`}
                  >
                    ✕ {col.notYet}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Staggered Notification Bubbles */}
          <div className="mt-5 flex w-full flex-col gap-2.5">
            {BUBBLES.map((bubble) => (
              <div
                key={bubble.title}
                className={`w-full max-w-[460px] border px-4 py-3 ${
                  bubble.align === "right"
                    ? "self-end rounded-[18px] rounded-br-[4px] border-[#E4DDFD] bg-[#F4F1FF]"
                    : "self-start rounded-[18px] rounded-bl-[4px] border-[#E3E8F1] bg-white"
                }`}
              >
                <p
                  className={`${fontPoppins} text-[14px] font-bold leading-[23.1px] text-[#243B73]`}
                >
                  {bubble.title}
                </p>
                <p
                  className={`${fontPoppins} text-[13.5px] font-normal leading-[22.27px] text-[#5B6678]`}
                >
                  {bubble.description}
                </p>
              </div>
            ))}
          </div>

          <InfoFootnote iconSrc="/discharge-transition-coordination/icon-t10-info.svg">
            Real notifications require an authorized service, verified identity,
            permissions and source evidence. This page collects no personal
            information.
          </InfoFootnote>
        </div>
      </div>
    </section>
  );
}
