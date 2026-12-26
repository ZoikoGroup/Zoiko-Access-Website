import { fontPoppins } from "./fonts";
import { BannerHeader, containerClass, InfoFootnote } from "./ui";

const STATUSES = [
  {
    number: "1",
    title: "Prepared",
    badge: "Sending source record",
    description: "Permitted handoff prepared.",
    notEstablished: "Discharge readiness or sent.",
    amber: false,
  },
  {
    number: "2",
    title: "Sent",
    badge: "Sending source dispatch event",
    description: "Released for transport under contract.",
    notEstablished: "Delivery or receipt.",
    amber: false,
  },
  {
    number: "3",
    title: "Delivery confirmed",
    badge: "Transport event, endpoint-scoped",
    description: "Technical delivery result.",
    notEstablished: "Receiver recognized it.",
    amber: false,
  },
  {
    number: "4",
    title: "Acknowledged",
    badge: "Receiving organization event",
    description: "Operational recognition of handoff.",
    notEstablished: "Review or acceptance.",
    amber: false,
  },
  {
    number: "5",
    title: "In clinical review",
    badge: "Authorized receiver event",
    description: "Review reported underway.",
    notEstablished: "Acceptance or booking.",
    amber: false,
  },
  {
    number: "6",
    title: "Accepted by receiver",
    badge: "Explicit scoped decision",
    description: "Recipient accepted defined service scope.",
    notEstablished: "Universal duty transfer, assignment or completion.",
    amber: false,
  },
  {
    number: "7",
    title: "Not accepted",
    badge: "Explicit receiver decline in scope",
    description: "Receiver declined that handoff.",
    notEstablished: "Automatic new transfer; missing evidence is not decline.",
    amber: false,
  },
  {
    number: "8",
    title: "Follow-up recorded",
    badge: "Responsible owner source event",
    description: "Activity, assignment or completion as reported.",
    notEstablished: "Entire transition complete.",
    amber: false,
  },
  {
    number: "9",
    title: "Unresolved",
    badge: "Missing, stale or disputed evidence",
    description: "Current fact cannot be determined.",
    notEstablished: "Success, cancellation, decline or failure.",
    amber: true,
  },
] as const;

export default function HandoffStatuses() {
  return (
    <section
      id="statuses"
      className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]"
    >
      <div className={containerClass}>
        <BannerHeader
          src="/discharge-transition-coordination/banner-nine-statuses.webp"
          alt="Nine conceptual handoff statuses"
          eyebrow="T06 · NINE STATUSES"
          title="What does each handoff status establish?"
          lead="Nine conceptual labels — not live system values. A later event never makes an earlier unverified fact true by assumption."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {STATUSES.map((status) => (
            <article
              key={status.number}
              className={`relative flex flex-col justify-between overflow-hidden rounded-[18px] border p-5 ${
                status.amber
                  ? "border-[#F1D9A8] bg-[#FFF5E2]"
                  : "border-[#E3E8F1] bg-white"
              }`}
            >
              <span
                className={`${fontPoppins} pointer-events-none absolute right-5 top-3 select-none text-[40px] font-extrabold leading-[40px] ${
                  status.amber ? "text-[#F1D9A8]" : "text-[#F0EDFB]"
                }`}
                aria-hidden="true"
              >
                {status.number}
              </span>

              <div>
                <h3
                  className={`${fontPoppins} pr-10 text-[16px] font-bold leading-[26.4px] tracking-[-0.02em] text-[#243B73]`}
                >
                  {status.title}
                </h3>

                <span
                  className={`${fontPoppins} mt-2 inline-flex rounded-full bg-[#EEF2FD] px-2.5 py-0.5 text-[11.5px] font-semibold leading-[18.98px] text-[#4267D5]`}
                >
                  {status.badge}
                </span>

                <p
                  className={`${fontPoppins} pt-4 text-[13.5px] font-normal leading-[22.27px] text-[#273444]`}
                >
                  {status.description}
                </p>
              </div>

              <p
                className={`${fontPoppins} pt-3 text-[12.5px] font-normal leading-[20.63px] text-[#B93A34]`}
              >
                ✕ {status.notEstablished}
              </p>
            </article>
          ))}
        </div>

        <InfoFootnote iconSrc="/discharge-transition-coordination/icon-t06-info.svg">
          Retain the last verified fact only with a freshness label and a
          separate unresolved condition. Arrival order or a generic timestamp is
          not clinical evidence.
        </InfoFootnote>
      </div>
    </section>
  );
}
