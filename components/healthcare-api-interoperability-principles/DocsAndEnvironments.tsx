import Image from "next/image";
import { StatusDotPill } from "./shared";

const DOC_CARDS = [
  {
    img: "/healthcare-api-interoperability-principles/doc-api-ref.webp",
    alt: "API reference documentation",
    title: "API reference",
    body: "Reviewed reference documentation for an exact version and scope.",
  },
  {
    img: "/healthcare-api-interoperability-principles/doc-sandbox.webp",
    alt: "Sandbox testing environment",
    title: "Sandbox",
    body: "An approved test environment with its own access requirements.",
  },
  {
    img: "/healthcare-api-interoperability-principles/doc-live-status.webp",
    alt: "Live status overview",
    title: "Live status",
    body: "A verified status resource for released interfaces.",
  },
];

export default function DocsAndEnvironments() {
  return (
    <section className="w-full bg-white pt-[16px] pb-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
          {DOC_CARDS.map((card) => (
            <article
              key={card.title}
              className="flex flex-col overflow-hidden rounded-[28px] border border-[#E6EAF2] bg-white shadow-[0px_10px_20px_0px_rgba(0,0,0,0.1)]"
            >
              <div className="relative h-[180px] w-full overflow-hidden bg-[#F2F4F8]">
                <Image
                  src={card.img}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 436px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-[22px]">
                <h3 className="font-[family-name:var(--font-poppins)] text-[19px] font-semibold leading-[26px] text-[#16213E]">
                  {card.title}
                </h3>
                <p className="mt-[8px] pb-[12px] text-[14px] leading-[22.4px] text-[#4C5672]">
                  {card.body}
                </p>
                <div className="mt-auto">
                  <StatusDotPill label="Not published here" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
