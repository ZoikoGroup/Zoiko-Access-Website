import { fontPoppins } from "./fonts";
import {
  containerClass,
  FigureCard,
  SectionEyebrow,
  SectionHeading,
  SectionLead,
} from "./ui";

const REALITIES = [
  {
    number: "01",
    title: "Multiple handoffs",
    description:
      "Show the responsible participant and evidence at each boundary.",
  },
  {
    number: "02",
    title: "Unclear next-step ownership",
    description:
      "Require explicit scoped assignment or state that the owner is unconfirmed.",
  },
  {
    number: "03",
    title: "Fragmented acknowledgment",
    description:
      "Distinguish technical delivery, operational recognition, review and acceptance.",
  },
] as const;

export default function TransitionRealities() {
  return (
    <section
      id="realities"
      className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]"
    >
      <div
        className={`${containerClass} grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,658fr)_minmax(0,570fr)] lg:gap-16`}
      >
        <div className="flex flex-col items-start">
          <SectionEyebrow>T03 · TRANSITION REALITIES</SectionEyebrow>
          <SectionHeading>
            Why can transitions be hard to coordinate?
          </SectionHeading>
          <SectionLead>
            A transition can involve multiple organizations, different records
            and separate decisions. Review the designed response to each common
            coordination problem.
          </SectionLead>

          <ol className="mt-8 w-full">
            {REALITIES.map((item) => (
              <li
                key={item.number}
                className="grid grid-cols-[64px_minmax(0,1fr)] items-start gap-4 border-t border-[#E3E8F1] py-6 sm:grid-cols-[80px_minmax(0,1fr)] sm:gap-5"
              >
                <span
                  className={`${fontPoppins} text-[36px] font-extrabold leading-[44px] text-[#E3E8F1] sm:text-[44px]`}
                >
                  {item.number}
                </span>
                <div>
                  <h3
                    className={`${fontPoppins} pb-1.5 text-[18px] font-bold leading-[29.7px] text-[#243B73]`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`${fontPoppins} text-[15.5px] font-normal leading-[26.4px] text-[#5B6678] sm:text-[16px]`}
                  >
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <FigureCard
          src="/discharge-transition-coordination/t03-transition-realities.webp"
          alt="Several teams working with separate records"
          caption="Several teams, separate records"
          aspectClass="h-[340px] sm:h-[480px] lg:h-[641px]"
        />
      </div>
    </section>
  );
}
