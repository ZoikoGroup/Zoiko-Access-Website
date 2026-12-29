import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, MessageSquare, TriangleAlert } from "lucide-react";
import { ASSETS, CONTAINER, POPPINS } from "./shared";

const LINKS = [
  { label: "Back to Help Center", href: "/help-center" },
  {
    label: "Explore general questions about Zoiko Access",
    href: "/resources-frequently-asked-questions",
  },
  { label: "Browse help topics", href: "/help-topics" },
];

const NOTES = [
  {
    title: "Availability",
    text: "Actual services and information depend on approved context. No account or capability is activated by reading this FAQ.",
    icon: Globe,
    className: "bg-[#F2EDFE] text-[#43307F]",
    iconClassName: "text-[#7657E8]",
  },
  {
    title: "Support",
    text: "Contact support is not available from this page.",
    icon: MessageSquare,
    className: "text-[#4A5270]",
    iconClassName: "text-[#3D4666]",
  },
  {
    title: "Safety",
    text: "This is educational help, not clinical advice or emergency support.",
    icon: TriangleAlert,
    className: "bg-[#FFF0EC] text-[#7E2A1E]",
    iconClassName: "text-[#DB5340]",
  },
];

const ROW = `${POPPINS} flex h-full min-h-[76px] items-center justify-between gap-[16px] rounded-[24px] border border-[#E6E8F2] bg-white px-[22px] py-[16px] text-[16px] font-semibold leading-[25px]`;

export default function NextStepsSection() {
  return (
    <section
      aria-labelledby="still-looking-title"
      className="w-full bg-[#F6F9FC] py-[60px] lg:py-[90px]"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-[592fr_724fr]">
          <div className="relative flex min-h-[380px] items-end overflow-hidden rounded-[32px]">
            <Image
              src={`${ASSETS}/clinician-outdoors.webp`}
              alt="Smiling clinician in a white coat standing beneath trees"
              fill
              sizes="(min-width: 1024px) 592px, 100vw"
              className="object-cover object-[50%_20%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#16245A]/90 via-[#16245A]/45 via-30% to-transparent to-60%"
            />
            <h2
              id="still-looking-title"
              className={`${POPPINS} relative px-[26px] pb-[20px] text-[28px] font-bold leading-[1.3] tracking-[-0.02em] text-white sm:text-[34px]`}
            >
              Still looking for an answer?
            </h2>
          </div>

          <ul className="grid auto-rows-fr gap-[10px]">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${ROW} text-[#16245A] transition-colors hover:border-[#B9A8F6]`}
                >
                  {link.label}
                  <ArrowRight
                    className="h-[15px] w-[15px] shrink-0 text-[#7657E8]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
            <li className={`${ROW} text-[#6B728A]`}>
              Explore guided help
              <span className="shrink-0 rounded-full bg-[#F1F4F9] px-[10px] py-[3px] font-sans text-[12px] font-semibold leading-[19px] text-[#5B6275]">
                Not yet published
              </span>
            </li>
          </ul>
        </div>

        <ul className="mt-[22px] grid grid-cols-1 gap-[12px] md:grid-cols-3">
          {NOTES.map(({ title, text, icon: Icon, className, iconClassName }) => (
            <li
              key={title}
              className={`flex items-start gap-[13px] rounded-[22px] px-[21px] py-[17px] ${className}`}
            >
              <Icon
                className={`mt-[2px] h-[20px] w-[20px] shrink-0 ${iconClassName}`}
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <div>
                <h3 className={`${POPPINS} text-[15px] font-semibold leading-[25px]`}>{title}</h3>
                <p className="text-[14.5px] leading-[23px]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
