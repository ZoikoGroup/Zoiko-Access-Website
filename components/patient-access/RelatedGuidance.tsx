import Image from "next/image";
import Link from "next/link";
import { fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

type RelatedItem = {
  title: string;
  description: string;
  icon: string;
  href: string;
  note?: string;
};

const RELATED_ITEMS: RelatedItem[] = [
  {
    title: "Hospitals & Clinics",
    description: "The parent overview for institutional pathways.",
    icon: "/patient-access/icon-rel-hospitals.svg",
    href: "/hospitals-clinics",
  },
  {
    title: "Outpatient & specialist services",
    description: "How outpatient and specialist pathways are described.",
    icon: "/patient-access/icon-rel-outpatient.svg",
    href: "/outpatient-specialist-services",
    note: "Verify before release",
  },
  {
    title: "How Zoiko Access works",
    description: "The overall coordination and navigation model.",
    icon: "/patient-access/icon-rel-how.svg",
    href: "/how-it-works",
  },
  {
    title: "Technology & adoption",
    description: "Educational guidance for clinic technology teams.",
    icon: "/patient-access/icon-rel-tech.svg",
    href: "/clinics-technology-adoption",
    note: "Verify before release",
  },
];

export default function RelatedGuidance() {
  return (
    <section id="related" className={`scroll-mt-24 ${fontPoppins}`}>
      <NumberedSectionHeader
        number="15"
        eyebrow="Related"
        title="Continue with related guidance."
        lead="Only verified, substantive destinations are linked at release."
      />

      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
        {RELATED_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex flex-col justify-between rounded-[20px] border border-[#E3E8F1] bg-white p-6 shadow-[0_8px_22px_rgba(36,59,115,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#BFD0F2] hover:shadow-[0_14px_28px_rgba(36,59,115,0.07)]"
          >
            <div className="flex items-start gap-4">
              <Image
                src={item.icon}
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 shrink-0"
              />
              <div>
                <h3 className="text-[15.5px] font-bold text-[#243B73] transition-colors group-hover:text-[#3655B3]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#4E5D7C]">
                  {item.description}
                </p>
              </div>
            </div>

            {item.note ? (
              <p className="mt-4 pl-14 text-[12px] italic text-[#6D7B9A]">
                {item.note}
              </p>
            ) : null}
          </Link>
        ))}
      </div>
    </section>
  );
}
