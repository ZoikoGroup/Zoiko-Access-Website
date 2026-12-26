import Image from "next/image";
import { fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

const ROWS = [
  {
    concept: "Change proposed",
    lastState: "Confirmed (last verified example)",
    outcome: "A proposed alternate time exists; no applied change.",
  },
  {
    concept: "Change request received",
    lastState: "Last verified confirmed; update not yet established.",
    outcome: "Request receipt only; not amended or canceled.",
  },
  {
    concept: "Change applied",
    lastState: "Source records amended appointment.",
    outcome: "New source decision supersedes old schedule within scope.",
  },
  {
    concept: "Change declined / withdrawn",
    lastState: "Last known state retained, subject to freshness.",
    outcome: "Change not applied; no inferred cancellation.",
  },
  {
    concept: "Cancel requested",
    lastState: "Last verified state may be confirmed.",
    outcome: "Cancellation intent pending; no cancellation yet.",
  },
  {
    concept: "Cancel confirmed",
    lastState: "Source records cancellation.",
    outcome: "Effective cancellation evidenced by scheduler.",
  },
  {
    concept: "Cancel declined / unknown",
    lastState: "Last known state clearly labeled.",
    outcome: "Source resolves discrepancy.",
  },
] as const;

export default function ChangesCancellations() {
  return (
    <section id="changes-cancellations" className="scroll-mt-24">
      <NumberedSectionHeader
        number="07"
        eyebrow="Changes & cancellations"
        title="A request to change is not an applied change."
        lead="When a person or approved team requests another time or cancellation through an authorized route, the scheduler must record the effective outcome. Until then, the last verified appointment state and pending request remain separate."
      />

      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,538fr)_minmax(0,384fr)]">
        {/* Table */}
        <div className="overflow-hidden rounded-[22px] border border-[#E3E8F1] bg-white">
          <div className="grid grid-cols-3 gap-4 bg-[#F6F9FC] px-5 py-3.5">
            <span
              className={`${fontPoppins} text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B6678]`}
            >
              Concept
            </span>
            <span
              className={`${fontPoppins} text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B6678]`}
            >
              Last source appointment state
            </span>
            <span
              className={`${fontPoppins} text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B6678]`}
            >
              Intent / source outcome
            </span>
          </div>

          <div className="divide-y divide-[#E3E8F1]">
            {ROWS.map((row, idx) => (
              <div
                key={row.concept}
                className={`grid grid-cols-1 gap-2 px-5 py-3.5 sm:grid-cols-3 sm:gap-4 ${
                  idx % 2 === 1 ? "bg-[#FCFDFF]" : "bg-white"
                }`}
              >
                <p
                  className={`${fontPoppins} text-[13.5px] font-bold leading-[21px] text-[#243B73]`}
                >
                  {row.concept}
                </p>
                <p
                  className={`${fontPoppins} text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]`}
                >
                  {row.lastState}
                </p>
                <p
                  className={`${fontPoppins} text-[13.5px] font-normal leading-[21.6px] text-[#273444]`}
                >
                  {row.outcome}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side Example + Invariants */}
        <div className="flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-[22px] bg-[#1A2B57] p-[26px] text-white">
            <div
              className="pointer-events-none absolute -right-12 -bottom-16 h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle,rgba(118,87,232,0.5)_0%,rgba(118,87,232,0)_70%)]"
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-start gap-2">
              <Image
                src="/patient-access/icon-changes-banner.svg"
                alt=""
                width={15}
                height={15}
                aria-hidden="true"
                className="mt-0.5 shrink-0"
              />
              <span
                className={`${fontPoppins} text-[11px] font-semibold uppercase leading-[17.6px] tracking-[0.14em] text-[#F3C76B]`}
              >
                ILLUSTRATIVE EXAMPLE — NOT A REAL APPOINTMENT
              </span>
            </div>

            <div className="relative z-10 mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-[14px] bg-white/[0.06] p-3.5">
                <p
                  className={`${fontPoppins} text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#A9B6E6]`}
                >
                  LAST VERIFIED APPOINTMENT
                </p>
                <p
                  className={`${fontPoppins} pt-1.5 text-[15px] font-bold leading-6 text-white`}
                >
                  Confirmed by source
                </p>
              </div>

              <div className="rounded-[14px] bg-white/[0.06] p-3.5">
                <p
                  className={`${fontPoppins} text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#A9B6E6]`}
                >
                  CHANGE REQUEST
                </p>
                <p
                  className={`${fontPoppins} pt-1.5 text-[15px] font-bold leading-6 text-white`}
                >
                  Received; not applied
                </p>
              </div>
            </div>

            <p
              className={`${fontPoppins} relative z-10 pt-4 text-[13px] font-normal leading-[20.8px] text-[#DCE3FA]`}
            >
              No revised appointment has been established. Responsible scheduler
              owns the decision.
            </p>
          </div>

          <div className="flex items-start gap-3.5 rounded-[18px] bg-[#243B73] px-[22px] py-[18px] text-white">
            <Image
              src="/patient-access/icon-changes-invariants.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />
            <p className={`${fontPoppins} text-[13.5px] leading-[22px]`}>
              <strong className="font-bold">Invariants.</strong>{" "}
              <span className="font-normal text-[#DCE3FA]">
                No invented new time, released capacity, replaced booking,
                cancellation by duplicate event or patient instruction. No
                operational update control.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
