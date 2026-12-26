import Image from "next/image";
import { fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

const OUTCOMES = [
  {
    title: "Confirmed example",
    description: "Request received; source scheduler records confirmation.",
    note: "Appointment confirmed by source in this example. No actual date, person or booking.",
    icon: "/patient-access/icon-outcome-confirmed.svg",
    tagColor: "text-[#1F7A5A] bg-[#E8F7F1]",
  },
  {
    title: "Declined example",
    description: "Responsible scheduler records a decline.",
    note: "No appointment established from this request.",
    icon: "/patient-access/icon-outcome-declined.svg",
    tagColor: "text-[#B93A34] bg-[#FDECEB]",
  },
  {
    title: "Expired request / offer",
    description: "Source records expiry of request or offer under its rules.",
    note: "No confirmation implied. An expired offer is not an available slot.",
    icon: "/patient-access/icon-outcome-expired.svg",
    tagColor: "text-[#A86A12] bg-[#FFF5E2]",
  },
  {
    title: "Withdrawn request",
    description: "Authorized source reports a withdrawal.",
    note: "Do not infer cancellation of any separate appointment.",
    icon: "/patient-access/icon-outcome-withdrawn.svg",
    tagColor: "text-[#5B6678] bg-[#F1F5F9]",
  },
  {
    title: "Canceled appointment",
    description:
      "Existing appointment and subsequent source cancellation recorded.",
    note: "A cancel request alone is not enough.",
    icon: "/patient-access/icon-outcome-canceled.svg",
    tagColor: "text-[#7657E8] bg-[#EEEAFE]",
  },
  {
    title: "Unknown example",
    description:
      "Last event stale or contradictory; no current decision evidenced.",
    note: "Current status not established. Responsible source must reconcile.",
    icon: "/patient-access/icon-outcome-unknown.svg",
    tagColor: "text-[#4267D5] bg-[#E8EEFC]",
  },
] as const;

export default function ExampleOutcomes() {
  return (
    <section id="example-outcomes" className="scroll-mt-24">
      <NumberedSectionHeader
        number="06"
        eyebrow="Educational outcomes"
        title="One example, different possible outcomes."
        lead="Review how a source decision changes the meaning of a request. You cannot set, confirm or change an appointment here."
      />

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {OUTCOMES.map((item) => (
          <article
            key={item.title}
            className="flex flex-col justify-between rounded-[20px] border border-[#E3E8F1] bg-white p-5"
          >
            <div>
              <span
                className={`${fontPoppins} inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold leading-none ${item.tagColor}`}
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={15}
                  height={15}
                  aria-hidden="true"
                />
                <span>Example</span>
              </span>

              <h3
                className={`${fontPoppins} pt-3.5 text-[16px] font-bold leading-[25.6px] tracking-[-0.02em] text-[#243B73]`}
              >
                {item.title}
              </h3>

              <p
                className={`${fontPoppins} pt-1.5 text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]`}
              >
                {item.description}
              </p>
            </div>

            <div className="mt-4 rounded-[12px] bg-[#F6F9FC] p-3">
              <p
                className={`${fontPoppins} text-[13px] font-normal leading-[20.8px] text-[#273444]`}
              >
                {item.note}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Dark Illustrative Banner */}
      <div className="relative mt-5 overflow-hidden rounded-[22px] bg-[#1A2B57] p-[26px] text-white">
        <div
          className="pointer-events-none absolute -right-12 -bottom-16 h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle,rgba(118,87,232,0.5)_0%,rgba(118,87,232,0)_70%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center gap-2">
          <Image
            src="/patient-access/icon-outcome-banner.svg"
            alt=""
            width={15}
            height={15}
            aria-hidden="true"
          />
          <span
            className={`${fontPoppins} text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F3C76B]`}
          >
            ILLUSTRATIVE EXAMPLE ONLY — NO LIVE DATA
          </span>
        </div>

        <div className="relative z-10 mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-[14px] bg-white/[0.06] p-4">
            <p
              className={`${fontPoppins} text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#A9B6E6]`}
            >
              REQUEST STATE
            </p>
            <p
              className={`${fontPoppins} pt-1 text-[15px] font-bold leading-6 text-white`}
            >
              Received
            </p>
          </div>

          <div className="rounded-[14px] bg-white/[0.06] p-4">
            <p
              className={`${fontPoppins} text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#A9B6E6]`}
            >
              APPOINTMENT STATE
            </p>
            <p
              className={`${fontPoppins} pt-1 text-[15px] font-bold leading-6 text-white`}
            >
              Not established
            </p>
          </div>
        </div>

        <p
          className={`${fontPoppins} relative z-10 pt-4 text-[13px] font-normal leading-[20.8px] text-[#DCE3FA]`}
        >
          Source authority: responsible facility / scheduler. Source
          confirmation not evidenced in this example. Next step: responsible
          source follows its approved review process.
        </p>
      </div>
    </section>
  );
}
