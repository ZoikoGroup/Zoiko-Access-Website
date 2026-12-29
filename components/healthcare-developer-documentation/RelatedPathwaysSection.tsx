import Link from "next/link";
import { CARD, DocSection, MONO, POPPINS } from "./shared";

const PATHWAYS = [
  {
    title: "API & interoperability",
    description: "Explore integration principles",
    href: "/api-interoperability",
  },
  {
    title: "SDKs, webhooks & events",
    description: "Developer tooling and event lifecycle",
    href: "/partners-sdks-webhooks-events",
  },
  {
    title: "System integrators",
    description: "Integrator responsibilities",
    href: "/partners-system-integrators",
  },
  {
    title: "Integration security",
    description: "Security principles",
    href: "/partners-integration-security",
  },
  {
    title: "Certification framework",
    description: "Qualification requirements",
    href: "/partners-certification-framework",
  },
];

export default function RelatedPathwaysSection() {
  return (
    <DocSection
      id="related"
      title="Related pathways"
      description="Reviewed destinations for deeper guidance."
      image="related-pathways.webp"
      imageAlt="Colleagues working together on laptops around a table"
    >
      <ul className="grid grid-cols-1 gap-[11px] sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
        {PATHWAYS.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`${CARD} flex h-full min-h-[187px] flex-col items-center px-[15px] py-[18px] text-center transition-colors hover:border-[#B7A6FF]`}
            >
              <h3
                className={`${POPPINS} text-[15px] font-semibold leading-[23px] text-[#0F1222]`}
              >
                {item.title}
              </h3>
              <p className="mt-[7px] text-[13.5px] leading-[21px] text-[#6B7190]">
                {item.description}
              </p>
              <span
                className={`${MONO} mt-auto pt-[8px] text-[12px] font-medium leading-[16px] text-[#5B3BE8]`}
              >
                {item.href}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </DocSection>
  );
}
