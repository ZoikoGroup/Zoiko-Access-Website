import Image from "next/image";
import Link from "next/link";
import { fontPoppins } from "./fonts";
import { SheetHeader } from "./ui";

type PathwayCard = {
  title: string;
  description: string;
  href: string;
  image: string;
  verifyNote?: string;
};

const PATHWAYS: PathwayCard[] = [
  {
    title: "Hospitals & Clinics",
    description: "Parent institutional overview.",
    href: "/hospitals-clinics",
    image: "/technology-adoption/related-hospitals-clinics.webp",
  },
  {
    title: "EHR interoperability",
    description: "Separate education on source systems.",
    href: "/ehr-interoperability",
    image: "/technology-adoption/circle-principles.webp",
    verifyNote: "Verify before release",
  },
  {
    title: "Partner security",
    description: "Security guidance for partners.",
    href: "/partners-integration-security",
    image: "/technology-adoption/circle-identity.webp",
    verifyNote: "Verify before release",
  },
  {
    title: "Enterprise onboarding info",
    description: "Descriptive only — not enrollment.",
    href: "/enterprise-onboarding",
    image: "/technology-adoption/circle-phases.webp",
    verifyNote: "Verify before release",
  },
];

export default function RelatedPathways() {
  return (
    <section
      id="related"
      className={`scroll-mt-28 bg-[#F6F9FC] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="14"
          badge="RELATED"
          title="Related pathways"
          lead="Accurate, substantive informational links only."
          imageSrc="/technology-adoption/circle-related.webp"
          imageAlt="Related institutional pathways"
          imageSide="right"
        />

        <div className="mt-12 grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4">
          {PATHWAYS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group grid grid-cols-[90px_minmax(0,1fr)] items-center gap-4 border border-[#243B73] bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#DCD3FC]"
            >
              <div className="relative h-[90px] w-[90px] overflow-hidden rounded-full bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)]">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="90px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0">
                <h3 className="text-[15px] font-bold leading-[24.75px] text-[#243B73] group-hover:text-[#7657E8]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[12.5px] leading-[22px] text-[#5B6678]">
                  {item.description}
                </p>
                {item.verifyNote ? (
                  <p className="mt-1 text-[11px] leading-[18.15px] text-[#A86A12]">
                    {item.verifyNote}
                  </p>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
