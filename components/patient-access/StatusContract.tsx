import Image from "next/image";
import { fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

const REQUEST_STATES = [
  {
    name: "Draft / proposed",
    description:
      "Information may be prepared in an approved system; nothing sent.",
    note: "Originator; no appointment",
  },
  {
    name: "Submitted",
    description: "Request source records submission.",
    note: "No receipt inferred",
  },
  {
    name: "Transmitted",
    description: "Authorized transport records send event.",
    note: "Transport; not source decision",
  },
  {
    name: "Received",
    description: "Facility acknowledges receipt in its source system.",
    note: "Not review or booking",
  },
  {
    name: "Under review",
    description: "Source records applicable review status.",
    note: "Facility / authorized reviewer",
  },
  {
    name: "Needs information",
    description: "Source identifies unresolved dependency.",
    note: "No public data capture",
  },
  {
    name: "Decision recorded",
    description: "Source records its outcome.",
    note: "Not a booking unless confirmation is evidenced",
  },
  {
    name: "Withdrawn / expired / declined",
    description: "Source records termination or negative outcome.",
    note: "Scope-specific",
  },
  {
    name: "Unknown / conflict",
    description: "Evidence missing, stale or inconsistent.",
    note: "Source reconciles; no invented state",
  },
] as const;

const APPOINTMENT_STATES = [
  {
    name: "Not established",
    description: "No source-confirmed appointment evidence.",
    note: null,
  },
  {
    name: "Offer / hold",
    description: "Time proposed or held per source rules; not confirmation.",
    note: "If supported",
  },
  {
    name: "Confirmed",
    description:
      "Only the responsible scheduler records appointment confirmation.",
    note: null,
  },
  {
    name: "Change pending",
    description:
      "Request about an existing appointment; last verified state still separate.",
    note: null,
  },
  {
    name: "Change applied",
    description: "Source records the effective amended appointment.",
    note: null,
  },
  {
    name: "Cancellation pending",
    description: "Cancellation intent received; not effective until confirmed.",
    note: null,
  },
  {
    name: "Canceled",
    description: "Source records cancellation under source rules.",
    note: null,
  },
  {
    name: "Unknown / stale",
    description:
      "Current status could not be verified; no claim of confirmation.",
    note: null,
  },
] as const;

export default function StatusContract() {
  return (
    <section id="status-contract" className="scroll-mt-24">
      <NumberedSectionHeader
        number="05"
        eyebrow="Status contract"
        title="Know what the status actually means."
        lead="A request and an appointment are different records in an authorized service. The examples below illustrate status meaning, not operational data or a universal state machine."
      />

      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Request State Column */}
        <div className="rounded-[24px] border border-[#E3E8F1] bg-white p-6">
          <div className="flex items-center gap-3 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#E8EEFC]">
              <Image
                src="/patient-access/icon-status-request.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
            </div>
            <div>
              <h3
                className={`${fontPoppins} text-[16px] font-bold leading-[24px] text-[#243B73]`}
              >
                Request state
              </h3>
              <p
                className={`${fontPoppins} text-[12px] font-normal leading-[18px] text-[#5B6678]`}
              >
                What happened to the request
              </p>
            </div>
          </div>

          <ul className="divide-y divide-[#E3E8F1] border-t border-[#E3E8F1]">
            {REQUEST_STATES.map((item) => (
              <li
                key={item.name}
                className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-[165px_minmax(0,1fr)] sm:gap-3.5"
              >
                <span
                  className={`${fontPoppins} text-[13.5px] font-bold leading-[21px] text-[#243B73]`}
                >
                  {item.name}
                </span>
                <div>
                  <p
                    className={`${fontPoppins} text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]`}
                  >
                    {item.description}
                  </p>
                  <p
                    className={`${fontPoppins} pt-0.5 text-[12px] italic leading-[19.2px] text-[#4267D5]`}
                  >
                    {item.note}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Appointment State Column */}
        <div className="rounded-[24px] border border-[#E1D9FD] bg-[linear-gradient(180deg,#FBFAFF_0%,#F4F0FF_100%)] p-6">
          <div className="flex items-center gap-3 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#EEEAFE]">
              <Image
                src="/patient-access/icon-status-appointment.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
            </div>
            <div>
              <h3
                className={`${fontPoppins} text-[16px] font-bold leading-[24px] text-[#243B73]`}
              >
                Appointment state
              </h3>
              <p
                className={`${fontPoppins} text-[12px] font-normal leading-[18px] text-[#5B6678]`}
              >
                A separate record
              </p>
            </div>
          </div>

          <ul className="divide-y divide-[#E3E8F1] border-t border-[#E3E8F1]">
            {APPOINTMENT_STATES.map((item) => (
              <li
                key={item.name}
                className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-[165px_minmax(0,1fr)] sm:gap-3.5"
              >
                <span
                  className={`${fontPoppins} text-[13.5px] font-bold leading-[21px] text-[#243B73]`}
                >
                  {item.name}
                </span>
                <div>
                  <p
                    className={`${fontPoppins} text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]`}
                  >
                    {item.description}
                  </p>
                  {item.note ? (
                    <p
                      className={`${fontPoppins} pt-0.5 text-[12px] italic leading-[19.2px] text-[#4267D5]`}
                    >
                      {item.note}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
