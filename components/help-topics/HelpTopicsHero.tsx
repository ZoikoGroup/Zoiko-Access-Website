import Image from "next/image";
import {
  ArrowRight,
  CircleQuestionMark,
  Key,
  Lock,
  Search,
  TriangleAlert,
} from "lucide-react";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { ASSETS, CONTAINER, Eyebrow, GRADIENT_TEXT, POPPINS } from "./shared";

/** Positions are percentages of the 642×500 collage in the design. */
const PHOTOS = [
  {
    src: "hero-iv-stand.webp",
    alt: "Intravenous drip stand against a teal wall",
    className:
      "left-[60%] top-0 h-[46%] w-[40%] rounded-[36px] rounded-tl-[90px] sm:rounded-tl-[120px]",
  },
  {
    src: "hero-clinician.webp",
    alt: "Smiling clinician in a white coat standing outdoors",
    className:
      "left-[44%] top-[56%] h-[44%] w-[50%] rounded-[36px] rounded-br-[90px] rounded-tl-[12px] sm:rounded-br-[120px]",
  },
  {
    src: "hero-patient-portrait.webp",
    alt: "Smiling woman with curly hair in a striped jacket",
    className:
      "left-0 top-[6%] h-[64%] w-[56%] rounded-[36px] rounded-br-[24px] rounded-tr-[12px]",
  },
];

const QUESTIONS = [
  {
    icon: Search,
    text: "What does “requested” mean?",
    className: "left-[30%] top-[4%] rounded-bl-[4px]",
  },
  {
    icon: Lock,
    text: "Who holds my records?",
    className: "right-[-2%] top-[48%] rounded-bl-[4px]",
  },
  {
    icon: Key,
    text: "Can I help a parent?",
    className: "left-[-2%] top-[75.6%] rounded-br-[4px]",
  },
];

export default function HelpTopicsHero() {
  return (
    <section
      aria-labelledby="help-topics-title"
      className={`${CONTAINER} grid grid-cols-1 items-center gap-[44px] pb-[30px] pt-[48px] lg:grid-cols-[minmax(0,560px)_minmax(0,642px)] lg:justify-between lg:pt-[86px]`}
    >
      <div>
        <Eyebrow icon={CircleQuestionMark}>Help Center</Eyebrow>
        <h1
          id="help-topics-title"
          className={`${POPPINS} mt-[14px] pb-[10px] text-[54px] font-bold leading-[1.1] tracking-[-0.05em] text-[#16245A] sm:text-[72px] xl:text-[84px]`}
        >
          Help <span className={GRADIENT_TEXT}>topics</span>
        </h1>
        <p className="text-[17px] leading-[30.5px] text-[#4A5270] sm:text-[19px]">
          Find plain-language guidance about using Zoiko Access, understanding
          healthcare navigation and knowing what an authorized next step may
          involve.
        </p>

        <div className="mt-[28px] flex flex-wrap gap-[12px]">
          <SmoothHashLink
            href="#browse-topics"
            className="inline-flex min-h-[54px] items-center gap-[12px] rounded-[16px] bg-[#7657E8] px-[26px] text-[15.5px] font-semibold text-white shadow-[0_12px_24px_-8px_rgba(118,87,232,0.6)] transition-colors hover:bg-[#6440D6]"
          >
            Browse help topics
            <ArrowRight className="h-[15px] w-[15px]" strokeWidth={2.2} aria-hidden="true" />
          </SmoothHashLink>
          <SmoothHashLink
            href="#find-topic"
            className="inline-flex min-h-[54px] items-center rounded-[16px] border border-[#E6E8F2] bg-white px-[26px] text-[15.5px] font-semibold text-[#16245A] transition-colors hover:border-[#B9A8F6]"
          >
            Find the right topic
          </SmoothHashLink>
        </div>

        <div className="mt-[24px] flex items-start gap-[13px] rounded-[18px] border border-[#F6CFC4] bg-white px-[19px] py-[16px] text-[14.5px] leading-[23px] text-[#7E2A1E]">
          <TriangleAlert
            className="mt-[1px] h-[21px] w-[21px] shrink-0 text-[#DB5340]"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold">Educational help only.</strong> Not
            medical advice or an emergency service. If someone is in immediate
            danger, contact local emergency services.
          </p>
        </div>
      </div>

      <div className="relative mx-auto aspect-[642/500] w-full max-w-[642px]">
        {PHOTOS.map((photo) => (
          <div
            key={photo.src}
            className={`absolute overflow-hidden shadow-[0_24px_48px_-16px_rgba(22,36,90,0.35)] ${photo.className}`}
          >
            <Image
              src={`${ASSETS}/${photo.src}`}
              alt={photo.alt}
              fill
              loading="eager"
              sizes="360px"
              className="object-cover"
            />
          </div>
        ))}
        {QUESTIONS.map(({ icon: Icon, text, className }) => (
          <p
            key={text}
            className={`absolute hidden items-center gap-[11px] whitespace-nowrap rounded-[16px] bg-white px-[17px] py-[10px] text-[14px] font-semibold leading-[22px] text-[#16245A] shadow-[0_12px_28px_-8px_rgba(22,36,90,0.3)] sm:flex ${className}`}
          >
            <Icon className="h-[16px] w-[16px] text-[#4267D5]" strokeWidth={2} aria-hidden="true" />
            {text}
          </p>
        ))}
      </div>
    </section>
  );
}
