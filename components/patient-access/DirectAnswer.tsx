import { fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

const CONCEPTS = [
  {
    title: "Request",
    description: "A proposed visit or service.",
    dark: false,
  },
  {
    title: "Offer / hold",
    description: "Proposed per source rules; not confirmation.",
    dark: false,
  },
  {
    title: "Booking",
    description: "Only the scheduler confirms it.",
    dark: true,
  },
  {
    title: "Follow-up",
    description: "Source-reported next steps.",
    dark: false,
  },
] as const;

export default function DirectAnswer() {
  return (
    <section id="direct-answer" className="scroll-mt-24">
      <NumberedSectionHeader
        number="01"
        eyebrow="Direct answer"
        title="What is patient access and scheduling coordination?"
      />

      <div className="mt-8 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,570fr)_minmax(0,356fr)]">
        <div className="relative rounded-[24px] bg-[#F6F9FC] px-8 py-9 sm:px-10">
          <span
            className="pointer-events-none absolute left-6 top-0 select-none font-serif text-[84px] leading-none text-[#D9D0FD]"
            aria-hidden="true"
          >
            “
          </span>
          <p
            className={`${fontPoppins} relative z-10 pt-4 text-[16.5px] font-normal leading-[1.7] text-[#273444] sm:text-[17.5px] sm:leading-[29.75px]`}
          >
            It is an approach for helping people and authorized teams understand
            entry points, send permitted requests and follow source-reported
            outcomes. A request or possible slot does not establish a booking.
            Confirmation, changes and cancellations belong to the
            facility&apos;s authoritative scheduler.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {CONCEPTS.map((item) => (
            <div
              key={item.title}
              className={`flex flex-col justify-between rounded-[18px] border p-4 ${
                item.dark
                  ? "border-[#243B73] bg-[#243B73] text-white"
                  : "border-[#E3E8F1] bg-white"
              }`}
            >
              <h3
                className={`${fontPoppins} text-[15px] font-bold leading-[22px] ${
                  item.dark ? "text-white" : "text-[#243B73]"
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`${fontPoppins} pt-2 text-[13px] font-normal leading-[19.5px] ${
                  item.dark ? "text-[#DCE3FA]" : "text-[#5B6678]"
                }`}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
