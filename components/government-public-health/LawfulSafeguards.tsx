import Image from "next/image";
import Link from "next/link";
import { fontPoppins } from "./fonts";
import { SectionBannerHeader } from "./ui";

const SAFEGUARDS = [
  {
    title: "Purpose limitation",
    description: "Use data only for the specifically approved purpose.",
    icon: "/government-public-health/icon-law-purpose.svg",
  },
  {
    title: "Lawful authority",
    description:
      "Confirm applicable authority and lawful basis for each exchange. Consent is not presumed or universally sufficient.",
    icon: "/government-public-health/icon-law-authority.svg",
  },
  {
    title: "Role and scope",
    description:
      "Permit only approved roles, purposes, resources and recipients.",
    icon: "/government-public-health/icon-law-role.svg",
  },
  {
    title: "Retention and review",
    description:
      "Define retention, deletion, review and access evidence under applicable arrangements.",
    icon: "/government-public-health/icon-law-retention.svg",
  },
  {
    title: "Rights and location",
    description:
      "Identify rights, local rules, representation, transfer and location requirements with authorized reviewers.",
    icon: "/government-public-health/icon-law-rights.svg",
  },
] as const;

const ACCOUNTABLE_ITEMS = [
  "Clinical triage and treatment — appropriately authorized clinicians.",
  "Emergency response — appropriate local emergency services.",
  "Statutory duties — the responsible public authority.",
  "Resident rights — applicable authority or approved privacy channel.",
] as const;

const NOT_OFFERED_ITEMS = [
  "No clinical advice, triage or diagnosis.",
  "No emergency handling or dispatch.",
  "No statutory reporting, determination or substitute for public duties.",
  "No record request, identity proof or rights submission here.",
] as const;

export default function LawfulSafeguards() {
  return (
    <section
      id="lawful-safeguards"
      className={`scroll-mt-24 bg-white py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SectionBannerHeader
          code="A08–A09"
          eyebrow="Lawful use & rights"
          title="Safeguards to establish before a program operates."
          lead="Lawful use, rights and the separation between clinical and public duties."
          imageSrc="/government-public-health/arch-lawful-use.webp"
          imageAlt="Privacy and lawful use review"
        />

        {/* 5 safeguard cards */}
        <div className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {SAFEGUARDS.map((item) => (
            <div
              key={item.title}
              className="rounded-[20px] border border-[#E3E8F1] bg-white p-5"
            >
              <Image
                src={item.icon}
                alt=""
                width={216}
                height={44}
                className="h-[44px] w-[216px] max-w-full"
              />
              <h3 className="mt-1 text-[15px] font-bold leading-[24.75px] text-[#243B73]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[22.27px] text-[#5B6678]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* 2-col separation box */}
        <div className="mt-7 grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#E3E8F1] lg:grid-cols-2">
          <div className="bg-white p-6">
            <h3 className="text-[14px] font-bold uppercase leading-[23.1px] tracking-[0.1em] text-[#243B73]">
              Stays with accountable people
            </h3>
            <ul className="mt-3.5 divide-y divide-[#243B73]/8">
              {ACCOUNTABLE_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 py-2.5">
                  <Image
                    src="/government-public-health/icon-check-accountable.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="mt-1 h-4 w-4 shrink-0"
                  />
                  <span className="text-[14px] leading-[23.1px] text-[#273444]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#FDECEB] p-6">
            <h3 className="text-[14px] font-bold uppercase leading-[23.1px] tracking-[0.1em] text-[#B93A34]">
              Not offered here
            </h3>
            <ul className="mt-3.5 divide-y divide-[#243B73]/8">
              {NOT_OFFERED_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 py-2.5">
                  <Image
                    src="/government-public-health/icon-cross-notoffered.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="mt-1 h-4 w-4 shrink-0"
                  />
                  <span className="text-[14px] leading-[23.1px] text-[#273444]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Resident notice */}
        <div className="mt-5 flex items-start gap-3 rounded-[18px] border border-[#F1D9A8] bg-[#FFF5E2] px-[22px] py-[18px]">
          <Image
            src="/government-public-health/icon-resident-notice.svg"
            alt=""
            width={20}
            height={20}
            className="mt-0.5 h-5 w-5 shrink-0"
          />
          <p className="text-[14px] leading-[23.1px] text-[#273444]">
            <span className="font-bold">Resident notice. </span>
            If you need urgent help, use the appropriate local emergency or
            clinical services. For privacy questions, explore the verified{" "}
            <Link
              href="/privacy-permissions"
              className="text-[#4267D5] underline hover:text-[#243B73]"
            >
              Privacy &amp; Permissions
            </Link>{" "}
            information. Do not enter medical or personal information on this
            page.
          </p>
        </div>
      </div>
    </section>
  );
}
