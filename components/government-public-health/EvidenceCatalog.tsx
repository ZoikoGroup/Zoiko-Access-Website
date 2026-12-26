import Image from "next/image";
import Link from "next/link";
import { fontPoppins } from "./fonts";
import { SectionBannerHeader, constellationBgStyle } from "./ui";

const EVIDENCE_ITEMS = [
  {
    title: "Privacy overview",
    description: "How information may be handled.",
    icon: "/government-public-health/icon-doc-privacy.svg",
    href: "/privacy-permissions",
    linkLabel: "Explore Privacy & Permissions →",
  },
  {
    title: "Security overview",
    description: "Security requirements and boundaries.",
    icon: "/government-public-health/icon-doc-security.svg",
  },
  {
    title: "Accessibility",
    description:
      "Approach and support. A conformance statement requires evaluated evidence.",
    icon: "/government-public-health/icon-doc-accessibility.svg",
  },
  {
    title: "Clinical responsibility",
    description: "Where clinical decisions remain.",
    icon: "/government-public-health/icon-doc-clinical.svg",
  },
  {
    title: "Approved policies",
    description: "Program policies and applicable terms.",
    icon: "/government-public-health/icon-doc-policies.svg",
  },
] as const;

export default function EvidenceCatalog() {
  return (
    <section
      id="evidence"
      style={constellationBgStyle}
      className={`scroll-mt-24 py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SectionBannerHeader
          code="A14"
          eyebrow="Evidence catalog"
          title="Review published evidence."
          lead="Documents are listed only when approved for public release and linked to a verified destination. Absence of evidence is not a certification claim."
          imageSrc="/government-public-health/arch-evidence.webp"
          imageAlt="Published evidence catalog"
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {EVIDENCE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#E3E8F1] bg-white p-5 shadow-[0_10px_24px_rgba(36,59,115,0.05)]"
            >
              {/* Top-right folded corner visual */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-7 w-7 border-b-[28px] border-l-[28px] border-b-[#F6F9FC] border-l-transparent"
              />

              <div>
                <Image
                  src={item.icon}
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7"
                />
                <h3 className="mt-5 text-[15.5px] font-bold leading-[25.58px] text-[#243B73]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[21.45px] text-[#5B6678]">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 space-y-2.5">
                <span className="inline-block rounded-full bg-[#FFF5E2] px-2.5 py-1 text-[11.5px] font-semibold leading-[18.98px] text-[#A86A12]">
                  Publication not verified
                </span>

                {"href" in item && item.href ? (
                  <div>
                    <Link
                      href={item.href}
                      className="text-[13px] font-semibold leading-[21.45px] text-[#4267D5] hover:underline"
                    >
                      {item.linkLabel}
                    </Link>
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
