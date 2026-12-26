import Image from "next/image";
import { fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

const SITUATIONS = [
  {
    title: "New outpatient visit",
    description:
      "A first-visit request may be directed to the responsible facility. The facility validates its own scheduling conditions and confirms any appointment.",
    note: "Facility scheduler; do not promise a slot.",
    icon: "/patient-access/icon-sit-outpatient.svg",
    noteIcon: "/patient-access/icon-sit-outpatient-note.svg",
    variant: "light",
    spanClass: "lg:col-span-2",
  },
  {
    title: "Specialist referral",
    description:
      "A request may depend on a referral recognized by the receiving organization. The receiving service determines the applicable referral and scheduling rules.",
    note: "Request is not referral acceptance.",
    icon: "/patient-access/icon-sit-referral.svg",
    noteIcon: "/patient-access/icon-sit-referral-note.svg",
    variant: "lavender",
    spanClass: "lg:col-span-2",
  },
  {
    title: "Reschedule / cancel",
    description:
      "A change or cancellation request is separate from a change applied by the scheduler. Pending requests do not overwrite the last evidenced appointment state.",
    note: "Source scheduler; see changes & cancellations.",
    icon: "/patient-access/icon-sit-reschedule.svg",
    noteIcon: "/patient-access/icon-sit-reschedule-note.svg",
    variant: "light",
    spanClass: "lg:col-span-2",
  },
  {
    title: "Multiple sites",
    description:
      "Different sites may have different service context, scheduling owners and local rules. Do not assume capacity is interchangeable.",
    note: "No pooled inventory or automatic reassignment.",
    icon: "/patient-access/icon-sit-multisite.svg",
    noteIcon: "/patient-access/icon-sit-multisite-note.svg",
    variant: "dark",
    spanClass: "lg:col-span-3",
  },
  {
    title: "Accessibility accommodations",
    description:
      "A person may need accessible assistance through an approved facility route. The receiving facility handles requests within its own purpose, rules and permissions.",
    note: "No accommodation or health details on this page.",
    icon: "/patient-access/icon-sit-a11y.svg",
    noteIcon: "/patient-access/icon-sit-a11y-note.svg",
    variant: "light",
    spanClass: "lg:col-span-3",
  },
] as const;

export default function SchedulingSituations() {
  return (
    <section id="scheduling-situations" className="scroll-mt-24">
      <NumberedSectionHeader
        number="04"
        eyebrow="Scheduling situations"
        title="Understand the scheduling situation that fits your organization."
        lead="Each scenario illustrates a possible approved pathway and the source responsible for its outcome. Availability and rules vary by facility and location."
      />

      <div className="mt-8 grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-6">
        {SITUATIONS.map((item) => {
          const isDark = item.variant === "dark";
          const isLavender = item.variant === "lavender";
          return (
            <article
              key={item.title}
              className={`flex flex-col justify-between rounded-[22px] border p-6 ${item.spanClass} ${
                isDark
                  ? "border-[#243B73] bg-[#243B73] text-white"
                  : isLavender
                    ? "border-[#E1D9FD] bg-[linear-gradient(160deg,#F5F2FF_0%,#ECE6FE_100%)]"
                    : "border-[#E3E8F1] bg-white"
              }`}
            >
              <div>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-[14px] ${
                    isDark ? "bg-white/[0.14]" : "bg-[#EEEAFE]"
                  }`}
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={22}
                    height={22}
                    aria-hidden="true"
                  />
                </div>

                <h3
                  className={`${fontPoppins} pt-4 text-[18px] font-bold leading-[23.4px] tracking-[-0.02em] ${
                    isDark ? "text-white" : "text-[#243B73]"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`${fontPoppins} pt-2 text-[13.5px] font-normal leading-[21.6px] ${
                    isDark ? "text-[#DCE3FA]" : "text-[#5B6678]"
                  }`}
                >
                  {item.description}
                </p>
              </div>

              <div
                className={`mt-6 flex items-start gap-2 border-t pt-3.5 ${
                  isDark ? "border-white/15" : "border-[#E3E8F1]"
                }`}
              >
                <Image
                  src={item.noteIcon}
                  alt=""
                  width={15}
                  height={15}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
                <span
                  className={`${fontPoppins} text-[12.5px] font-normal leading-[20px] ${
                    isDark ? "text-[#C9D4FF]" : "text-[#273444]"
                  }`}
                >
                  {item.note}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
