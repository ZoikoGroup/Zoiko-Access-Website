import { DocSection, POPPINS } from "./shared";

const FAQS = [
  {
    question: "Are APIs available?",
    answer:
      "No release-specific API access is verified on this page. Public guidance is not a grant of access.",
  },
  {
    question: "Which languages are supported?",
    answer:
      "No SDK package or supported language is published here. Languages will be listed only when a reviewed release documents them.",
  },
  {
    question: "Can I test now?",
    answer:
      "No public test access is verified. Testing requires a separately authorized environment and approved synthetic data.",
  },
  {
    question: "Does acknowledgement mean review?",
    answer:
      "No. A transport acknowledgement is not clinical review, workflow acceptance or medical action.",
  },
  {
    question: "How do I find a current version?",
    answer:
      "No interface versions are published here. Use the version agreed for your integration in the approved contract.",
  },
];

export default function DeveloperFaqSection() {
  return (
    <DocSection
      id="developer-faq"
      title="Developer FAQ"
      description="Short, verified answers."
      image="developer-faq.webp"
      imageAlt="People in discussion beside an open laptop and notebook"
    >
      <div className="border-t border-[#ECEDF3] bg-white">
        {FAQS.map((item, index) => (
          <details
            key={item.question}
            name="developer-faq"
            open={index === 0}
            className="group border-b border-[#ECEDF3]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-[16px] px-[24px] py-[18px] [&::-webkit-details-marker]:hidden">
              <h3
                className={`${POPPINS} text-[16.5px] font-semibold leading-[26px] text-[#0F1222]`}
              >
                {item.question}
              </h3>
              <span
                aria-hidden="true"
                className={`${POPPINS} w-[12px] shrink-0 text-center text-[20px] font-semibold leading-[26px] text-[#6D4AFF]`}
              >
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">-</span>
              </span>
            </summary>
            <p className="px-[24px] pb-[18px] text-[15px] leading-[25px] text-[#4A5068]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </DocSection>
  );
}
