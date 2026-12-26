import { fontPoppins } from "./fonts";
import {
  containerClass,
  FigureCard,
  SectionEyebrow,
  SectionHeading,
  SectionLead,
} from "./ui";

const STEPPER_NODES = [
  { code: "A", role: "Sender", state: "Prepared", active: true },
  { code: "B", role: "Transport", state: "Delivered", active: true },
  { code: "C", role: "Receiver", state: "Receipt unknown", active: false },
  {
    code: "D",
    role: "Clinical decision",
    state: "Not evidenced",
    active: false,
  },
  { code: "E", role: "Follow-up owner", state: "Not evidenced", active: false },
  { code: "S", role: "Scheduler", state: "No confirmation", active: false },
] as const;

const SCENARIO_CASES = [
  {
    title: "Delivered only",
    description: "Transport reports technical delivery; no receiver event.",
    rule: "Sender/receiver verify receipt through approved process.",
    amber: false,
  },
  {
    title: "Accepted, owner pending",
    description: "Receiver records scoped acceptance; assignment absent.",
    rule: "Organization establishes a named next owner; no completion.",
    amber: true,
  },
  {
    title: "Follow-up activity reported",
    description: "Named owner records an activity; no completion event.",
    rule: "Do not mark the entire transition complete.",
    amber: true,
  },
] as const;

export default function CoordinationPanel() {
  return (
    <section
      id="example"
      className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]"
    >
      <div
        className={`${containerClass} grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,520fr)_minmax(0,714fr)] lg:gap-14`}
      >
        <FigureCard
          src="/discharge-transition-coordination/t07-readonly-example.webp"
          alt="Hypothetical read-only coordination example"
          caption="Hypothetical example only"
          aspectClass="h-[300px] sm:h-[353px]"
        />

        <div className="flex flex-col items-start">
          <SectionEyebrow>T07 · READ-ONLY EXAMPLE</SectionEyebrow>
          <SectionHeading>
            See how evidence and ownership can differ.
          </SectionHeading>
          <SectionLead>
            These hypothetical, non-patient examples explain what a source event
            means. No real handoff, record or operational state is shown.
          </SectionLead>

          {/* Illustrative Coordination Panel */}
          <div className="mt-7 w-full rounded-[24px] border border-[#E3E8F1] bg-white p-6">
            <p
              className={`${fontPoppins} text-[11px] font-bold uppercase tracking-[0.14em] text-[#A86A12]`}
            >
              ILLUSTRATIVE COORDINATION PANEL — NO LIVE RECORD
            </p>

            <div className="relative mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-2">
              <div
                className="pointer-events-none absolute left-10 right-10 top-6 hidden border-t-[1.6px] border-dashed border-[#CFC4FB] lg:block"
                aria-hidden="true"
              />
              {STEPPER_NODES.map((node) => (
                <div
                  key={node.code}
                  className="relative z-10 flex flex-col items-center text-center"
                >
                  <div
                    className={`${fontPoppins} flex h-12 w-12 items-center justify-center rounded-full border-2 text-[15px] font-bold ${
                      node.active
                        ? "border-[#4267D5] bg-[#EEF2FD] text-[#4267D5]"
                        : "border-[#F1D9A8] bg-[#FFF5E2] text-[#A86A12]"
                    }`}
                  >
                    {node.code}
                  </div>
                  <p
                    className={`${fontPoppins} pt-2 text-[12.5px] font-bold leading-[18px] text-[#243B73]`}
                  >
                    {node.role}
                  </p>
                  <p
                    className={`${fontPoppins} pt-0.5 text-[11.5px] font-normal leading-[17px] text-[#5B6678]`}
                  >
                    {node.state}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 border-t border-[#E3E8F1] pt-3.5">
              <p
                className={`${fontPoppins} text-[13.5px] font-medium leading-[22.27px] text-[#243B73]`}
              >
                Delivery alone does not establish operational receipt,
                acceptance or a confirmed follow-up.
              </p>
            </div>
          </div>

          <div className="mt-4 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
            {SCENARIO_CASES.map((item) => (
              <div
                key={item.title}
                className={`flex flex-col rounded-[14px] p-4 ${
                  item.amber
                    ? "border border-[#F1D9A8] bg-[#FFF5E2]"
                    : "bg-[#F6F9FC]"
                }`}
              >
                <h3
                  className={`${fontPoppins} text-[14.5px] font-bold leading-[22px] text-[#243B73]`}
                >
                  {item.title}
                </h3>
                <p
                  className={`${fontPoppins} pt-1.5 text-[13px] font-normal leading-[21.45px] text-[#5B6678]`}
                >
                  {item.description}
                </p>
                <p
                  className={`${fontPoppins} mt-auto pt-3 text-[13px] italic leading-[21.45px] text-[#273444]`}
                >
                  {item.rule}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
