import Image from "next/image";
import { EyebrowLine, TRUST_HEADING_ACCENT } from "./shared";

const CARDS = [
  {
    icon: "/trust-safety-and-accountability/icons/acc-1.svg",
    title: "Plain language",
    body: "Explain key healthcare and technical words in context; use descriptive links.",
    pos: "lg:col-start-3 lg:row-start-1",
  },
  {
    icon: "/trust-safety-and-accountability/icons/acc-2.svg",
    title: "Keyboard access",
    body: "All navigation and controls usable from a keyboard with clear focus.",
    pos: "lg:col-start-4 lg:row-start-1",
  },
  {
    icon: "/trust-safety-and-accountability/icons/acc-3.svg",
    title: "Assistive technology",
    body: "Headings, landmarks, visible labels and text alternatives.",
    pos: "lg:col-start-3 lg:row-start-2",
  },
  {
    icon: "/trust-safety-and-accountability/icons/acc-4.svg",
    title: "Responsive access",
    body: "Readable at narrow widths and larger text sizes.",
    pos: "lg:col-start-4 lg:row-start-2",
  },
  {
    icon: "/trust-safety-and-accountability/icons/acc-5.svg",
    title: "Language",
    body: "Changes the language of approved content — not jurisdiction, identity or eligibility.",
    pos: "lg:col-start-1 lg:row-start-3",
  },
  {
    icon: "/trust-safety-and-accountability/icons/acc-6.svg",
    title: "Accessibility assistance",
    body: "A verified assistance route appears only once its team and scope are approved.",
    pos: "lg:col-start-2 lg:row-start-3",
  },
];

export default function AccessibilitySection() {
  return (
    <section
      id="accessibility"
      className="pb-[90px] lg:pb-[110px] scroll-mt-[90px]"
    >
      <EyebrowLine>Accessibility</EyebrowLine>
      <h2 className="mt-[12px] max-w-[900px] font-[family-name:var(--font-poppins)] text-[34px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.04] tracking-[-0.04em] text-[#14183A]">
        Information should be{" "}
        <span style={TRUST_HEADING_ACCENT}>understandable and usable</span>
      </h2>
      <p className="mt-[16px] max-w-[700px] text-[16px] lg:text-[17.5px] leading-[28px] text-[#5A6080]">
        The experience should support different ways of reading, navigating and
        asking for help.
      </p>

      <div className="mt-[34px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[14px]">
        <article className="relative flex min-h-[280px] sm:col-span-2 lg:col-start-1 lg:col-span-2 lg:row-start-1 lg:row-span-2 flex-col justify-end overflow-hidden rounded-[24px] bg-[#14183A] border border-[#14183A]">
          <div
            className="flex flex-col gap-[6px] p-[24px]"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(20, 24, 58, 0) 0%, rgba(20, 24, 58, 0.92) 100%)",
            }}
          >
            <h3 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-[30px] text-white">
              Designed for every reader
            </h3>
            <p className="max-w-[465px] text-[14px] leading-[22.4px] text-[#D6DAEE]">
              Clear language, keyboard and assistive-technology support, and
              readable layouts at any size.
            </p>
          </div>
        </article>

        {CARDS.map((card) => (
          <article
            key={card.title}
            className={`flex flex-col gap-[8px] rounded-[24px] border border-[#EAE6DC] bg-white p-[22px] ${card.pos}`}
          >
            <span className="flex h-[46px] w-[46px] items-center justify-center rounded-[14px] bg-[#F1EEFC]">
              <Image
                src={card.icon}
                alt=""
                width={22}
                height={22}
                unoptimized
                className="h-[22px] w-[22px]"
              />
            </span>
            <h3 className="pt-[4px] font-[family-name:var(--font-poppins)] text-[16.5px] font-semibold leading-[24px] text-[#14183A]">
              {card.title}
            </h3>
            <p className="text-[14px] leading-[22.4px] text-[#4A5068]">
              {card.body}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-[14px] rounded-[18px] bg-[#EAF7F3] px-[20px] py-[16px]">
        <p className="text-[12px] font-bold uppercase tracking-[0.1em] leading-[19.2px] text-[#0E5E4D]">
          Design target
        </p>
        <p className="mt-[2px] text-[14px] leading-[22.4px] text-[#0E5E4D]">
          WCAG 2.2 AA is specified for implementation and testing — not a claim
          that the site already conforms. The accessibility statement is linked
          only when its published destination is verified.
        </p>
      </div>
    </section>
  );
}
