import Image from "next/image";
import { fontPoppins } from "./fonts";
import { containerClass, FigureCard, SectionEyebrow, SectionHeading } from "./ui";

const DOES_NOT = [
  {
    icon: "/discharge-transition-coordination/icon-t02-no-readiness.svg",
    label: "Determine discharge readiness",
  },
  {
    icon: "/discharge-transition-coordination/icon-t02-no-instructions.svg",
    label: "Provide instructions",
  },
  {
    icon: "/discharge-transition-coordination/icon-t02-no-acceptance.svg",
    label: "Establish acceptance or completed care",
  },
] as const;

export default function DirectAnswer() {
  return (
    <section id="meaning" className="w-full scroll-mt-32 bg-white py-14 lg:py-[64px]">
      <div
        className={`${containerClass} grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,560fr)_minmax(0,658fr)] lg:gap-16`}
      >
        <FigureCard
          src="/discharge-transition-coordination/t02-direct-answer.webp"
          alt="Illustrative clinical handoff setting"
          caption="Illustrative — no patient or institution depicted"
        />

        <div className="flex flex-col items-start">
          <SectionEyebrow>T02 · DIRECT ANSWER</SectionEyebrow>
          <SectionHeading>
            What is discharge transition coordination?
          </SectionHeading>

          <blockquote className="mt-4 border-l-4 border-[#7657E8] pl-6">
            <p
              className={`${fontPoppins} text-[17px] font-normal leading-[1.6] text-[#243B73] sm:text-[20px] sm:leading-[32px]`}
            >
              Discharge transition coordination concerns authorized handoffs
              between the hospital and the next responsible service or care
              team. It makes communication, acceptance and next-step ownership
              easier to understand.
            </p>
          </blockquote>

          <p
            className={`${fontPoppins} pt-7 text-[16px] font-semibold leading-[26.4px] text-[#243B73]`}
          >
            It does not:
          </p>

          <div className="mt-3 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
            {DOES_NOT.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 rounded-[14px] border border-[#F3D8D6] bg-[#FDECEB] p-3.5"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                  className="mt-[3px] shrink-0"
                />
                <span
                  className={`${fontPoppins} text-[13.5px] font-medium leading-[22.27px] text-[#B93A34]`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
