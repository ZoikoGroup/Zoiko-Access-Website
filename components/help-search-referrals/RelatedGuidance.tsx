import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, TriangleAlert } from "lucide-react";
import { ASSETS, CONTAINER, POPPINS } from "./shared";

const CARDS = [
  {
    title: "Help Center",
    text: "Browse public help topics and reviewed answers.",
    image: "related-help-center.webp",
    alt: "Person pointing at a laptop screen",
    href: "/help-center",
  },
  {
    title: "Acting for another person",
    text: "Permissions guidance is a separate module with its own review.",
    image: "related-acting-for-another.webp",
    alt: "Two people shaking hands",
  },
  {
    title: "Accessibility and support",
    text: "Accessible alternatives for reading guidance, once verified.",
    image: "related-accessibility-support.webp",
    alt: "Yellow armchair in a bright, tidy room",
  },
];

export default function RelatedGuidance() {
  return (
    <section
      aria-labelledby="related-guidance-title"
      className="w-full bg-[#F6F9FC] py-[60px] lg:py-[90px]"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-[12px] lg:flex-row lg:items-end">
          <h2
            id="related-guidance-title"
            className={`${POPPINS} text-[34px] font-bold leading-[1.2] tracking-[-0.04em] text-[#16245A] sm:text-[41px]`}
          >
            Related guidance
          </h2>
          <p className="max-w-[480px] text-[16px] leading-[25px] text-[#4A5270]">
            Independently released resources only. Pages awaiting release are
            listed as status, not links.
          </p>
        </div>

        <ul className="mt-[26px] grid grid-cols-1 gap-[19px] md:grid-cols-3">
          {CARDS.map((card) => (
            <li
              key={card.title}
              className="flex flex-col overflow-hidden rounded-[26px] border border-[#E6E8F2] bg-white shadow-[0_12px_24px_-12px_rgba(22,36,90,0.25)]"
            >
              <Image
                src={`${ASSETS}/${card.image}`}
                alt={card.alt}
                width={434}
                height={190}
                className="h-[190px] w-full object-cover"
              />
              <div className="flex flex-1 flex-col items-start px-[22px] pb-[20px] pt-[20px]">
                <h3 className={`${POPPINS} text-[19px] font-semibold leading-[32px] text-[#16245A]`}>
                  {card.title}
                </h3>
                <p className="mb-[9px] mt-[15px] text-[14.5px] leading-[23px] text-[#4A5270]">
                  {card.text}
                </p>
                {card.href ? (
                  <Link
                    href={card.href}
                    className="mt-auto inline-flex items-center gap-[9px] text-[14.5px] font-semibold leading-[24px] text-[#4267D5] hover:underline"
                  >
                    Back to Help Center
                    <ArrowRight className="h-[13px] w-[13px]" strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="mt-auto rounded-full bg-[#F1F4F9] px-[12px] py-[3px] text-[12.5px] font-semibold leading-[20px] text-[#5B6275]">
                    Not yet published
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-[24px] grid grid-cols-1 gap-[14px] md:grid-cols-2">
          <div className="flex items-start gap-[13px] rounded-[22px] border border-[#F9D5CB] bg-[#FFF0EC] px-[21px] py-[18px] text-[14.5px] leading-[23px] text-[#7E2A1E]">
            <TriangleAlert className="mt-[1px] h-[20px] w-[20px] shrink-0 text-[#DB5340]" strokeWidth={1.8} aria-hidden="true" />
            <p>
              This help search is not a medical or emergency service. For an
              emergency, contact local emergency services.
            </p>
          </div>
          <div className="flex items-start gap-[13px] rounded-[22px] border border-transparent bg-[#F2EDFE] px-[21px] py-[18px] text-[14.5px] leading-[23px] text-[#43307F]">
            <ShieldCheck className="mt-[1px] h-[20px] w-[20px] shrink-0 text-[#7657E8]" strokeWidth={1.8} aria-hidden="true" />
            <p>
              Reading public help does not grant permission to access another
              person’s information.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
