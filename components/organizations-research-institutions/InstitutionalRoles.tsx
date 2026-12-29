import Image from "next/image";
import { fontPoppins } from "@/components/find-care/fonts";
import { Eyebrow } from "./shared";

const ROLES = [
  {
    icon: "/organizations-research-institutions/icons/role-1.svg",
    title: "Data custodian",
    responsible:
      "Protect source data and approve permitted release within applicable authority, policy and agreements.",
    never: "Transfer of ownership or broad release merely by collaboration.",
  },
  {
    icon: "/organizations-research-institutions/icons/role-2.svg",
    title: "Ethics reviewer",
    responsible: "Independent ethical determination within applicable remit.",
    never:
      "Ethics review alone authorizes data access, or this page implies approval.",
  },
  {
    icon: "/organizations-research-institutions/icons/role-3.svg",
    title: "Researcher",
    responsible:
      "Conduct the authorized research within approved purpose and access.",
    never: "Self-authorized access or use beyond approved scope.",
  },
  {
    icon: "/organizations-research-institutions/icons/role-4.svg",
    title: "Sponsor",
    responsible: "Funding and permitted oversight within an approved agreement.",
    never: "Record access or clinical authority from funding.",
  },
  {
    icon: "/organizations-research-institutions/icons/role-5.svg",
    title: "Clinician / provider",
    responsible:
      "Clinical judgment and care responsibility; separate research authorization where applicable.",
    never:
      "A care role authorizes research release or transfers clinical duty.",
  },
  {
    icon: "/organizations-research-institutions/icons/role-6.svg",
    title: "Participant",
    responsible:
      "Exercise applicable rights and choices; consent where applicable.",
    never:
      "Loss of rights, blanket consent, guaranteed access or approval of all uses.",
  },
];

export default function InstitutionalRoles() {
  return (
    <section id="accountability" className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="mb-[40px]">
          <div className="mb-[16px]">
            <Eyebrow>Accountability</Eyebrow>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[56px] items-end">
            <h2
              className={`${fontPoppins} text-[30px] sm:text-[36px] font-semibold leading-[43.2px] tracking-[-0.02em] text-[#16245A]`}
            >
              Distinct roles and accountable decisions
            </h2>
            <p className="text-[17px] font-normal leading-[27.2px] text-[#5B6678]">
              Actual allocations require approved study arrangements and
              applicable review.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px] mb-[22px]">
          {ROLES.map((role) => (
            <article
              key={role.title}
              className="bg-white border border-[#E3E8F2] rounded-[20px] overflow-hidden flex flex-col"
            >
              <div
                className="px-[20px] py-[18px] flex items-center gap-[14px]"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(243, 239, 254, 1) 0%, rgba(255, 255, 255, 1) 100%)",
                }}
              >
                <span className="w-[46px] h-[46px] rounded-full bg-[#243B73] flex items-center justify-center shrink-0">
                  <Image
                    src={role.icon}
                    alt=""
                    width={22}
                    height={22}
                    className="w-[22px] h-[22px] brightness-0 invert"
                  />
                </span>
                <h3
                  className={`${fontPoppins} text-[17px] font-semibold leading-[22.95px] text-[#16245A]`}
                >
                  {role.title}
                </h3>
              </div>

              <div className="px-[20px] pt-[6px] pb-[20px] flex flex-col gap-[12px] flex-1">
                <div>
                  <div className="flex items-center gap-[6px] mb-1">
                    <Image
                      src="/organizations-research-institutions/icons/role-check.svg"
                      alt=""
                      width={15}
                      height={15}
                      className="w-[15px] h-[15px] shrink-0"
                    />
                    <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#0F7A55]">
                      Responsible for
                    </span>
                  </div>
                  <p className="text-[14px] font-normal leading-[22.4px] text-[#273444]">
                    {role.responsible}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-[6px] mb-1">
                    <Image
                      src="/organizations-research-institutions/icons/role-cross.svg"
                      alt=""
                      width={15}
                      height={15}
                      className="w-[15px] h-[15px] shrink-0"
                    />
                    <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#C2412D]">
                      Must never imply
                    </span>
                  </div>
                  <p className="text-[14px] font-normal leading-[22.4px] text-[#273444]">
                    {role.never}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Authority Rule Gradient Banner */}
        <div
          className="rounded-[18px] px-[26px] py-[22px] text-white"
          style={{
            background:
              "linear-gradient(120deg, rgba(118, 87, 232, 1) 0%, rgba(66, 103, 213, 1) 100%)",
          }}
        >
          <div className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#E6DEFF] mb-[6px]">
            AUTHORITY RULE
          </div>
          <p className="text-[15px] font-normal leading-[24px] text-white max-w-[1288px]">
            Affiliation, authentication, participant consent where relevant,
            ethics review, legal basis, custodian release and technical
            entitlement are distinct. No actor can use this
            <br className="hidden xl:inline" /> public interface to authorize a
            study or data release.
          </p>
        </div>
      </div>
    </section>
  );
}
