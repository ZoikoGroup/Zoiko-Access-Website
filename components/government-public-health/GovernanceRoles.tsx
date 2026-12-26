import Image from "next/image";
import { fontPoppins } from "./fonts";
import { SectionBannerHeader, constellationBgStyle } from "./ui";

const ROLES = [
  {
    title: "Public sponsor",
    description: "Set program purpose and objectives within mandate.",
    neverImplies:
      "Access to a resident's record through sponsorship or funding.",
    icon: "/government-public-health/icon-gov-sponsor.svg",
  },
  {
    title: "Statutory authority",
    description: "Exercise specifically validated applicable powers.",
    neverImplies:
      "Unlimited access, cross-border powers or automatic endorsement.",
    icon: "/government-public-health/icon-gov-statutory.svg",
  },
  {
    title: "Clinical provider",
    description:
      "Make clinical decisions and explicitly accept responsibility where appropriate.",
    neverImplies: "Transfer of duty solely because a message arrived.",
    icon: "/government-public-health/icon-gov-clinical.svg",
  },
  {
    title: "Service operator",
    description: "Operate the contracted service within approved scope.",
    neverImplies:
      "Independent decision on lawful basis or clinical care.",
    icon: "/government-public-health/icon-gov-operator.svg",
  },
  {
    title: "Data steward",
    description:
      "Assess authorized use, sharing, access and retention in line with approved governance.",
    neverImplies: "Authority or consent inferred from a page click.",
    icon: "/government-public-health/icon-gov-steward.svg",
  },
  {
    title: "Privacy oversight",
    description: "Review applicable privacy obligations under its remit.",
    neverImplies:
      "Approval of Zoiko or any program by a regulator without evidence.",
    icon: "/government-public-health/icon-gov-privacy.svg",
  },
] as const;

export default function GovernanceRoles() {
  return (
    <section
      id="governance"
      style={constellationBgStyle}
      className={`scroll-mt-24 py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SectionBannerHeader
          code="A06"
          eyebrow="Governance"
          title="Six roles, distinct responsibilities."
          lead="A proposed governance model. Actual allocations depend on approved arrangements and applicable jurisdiction."
          imageSrc="/government-public-health/arch-governance.webp"
          imageAlt="Governance teams aligned on distinct responsibilities"
        />

        <div className="mt-12 grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {ROLES.map((role) => (
            <div
              key={role.title}
              className="relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#E3E8F1] bg-white p-6"
            >
              {/* Subtle top-right lavender accent circle */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-[120px] w-[120px] rounded-full bg-[#EEEAFE]"
              />

              <div className="relative z-10">
                <Image
                  src={role.icon}
                  alt=""
                  width={26}
                  height={26}
                  className="h-[26px] w-[26px]"
                />
                <h3 className="mt-5 text-[18px] font-bold leading-[29.7px] tracking-[-0.02em] text-[#243B73]">
                  {role.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[23.1px] text-[#273444]">
                  {role.description}
                </p>
              </div>

              <div className="relative z-10 mt-4 border-t border-dashed border-[#E3E8F1] pt-3">
                <p className="text-[12.5px] font-semibold leading-[20.63px] text-[#B93A34]">
                  Must never imply:{" "}
                  <span className="font-normal">{role.neverImplies}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Authority boundary callout */}
        <div className="mt-6 flex items-start gap-3.5 rounded-[20px] bg-[#243B73] px-6 py-5 text-white">
          <Image
            src="/government-public-health/icon-gov-boundary.svg"
            alt=""
            width={20}
            height={20}
            className="mt-0.5 h-5 w-5 shrink-0"
          />
          <p className="text-[14.5px] leading-[23.92px] text-[#DCE3FA]">
            <span className="font-bold text-white">Authority boundary. </span>
            No role on this public page can grant access. Authentication,
            identity, authority, entitlement, purpose and actual program
            authorization are separate checks in any future service.
          </p>
        </div>
      </div>
    </section>
  );
}
