import Image from "next/image";
import { fontPoppins } from "@/components/find-care/fonts";
import { Eyebrow } from "./shared";

const CARDS = [
  {
    img: "/organizations-research-institutions/ri-hero-inset.webp",
    icon: "/organizations-research-institutions/icons/con-1.svg",
    title: "Study",
    desc: "What is the specific question, purpose, relevant data, approved use and limits?",
    evidence:
      "Evidence: protocol, purpose, version and approved scope, where applicable.",
  },
  {
    img: "/organizations-research-institutions/ri-consent-jurisdiction.webp",
    icon: "/organizations-research-institutions/icons/con-2.svg",
    title: "Jurisdiction",
    desc: "Which requirements apply where data is held, used or transferred?",
    evidence:
      "Evidence: authorized local review of basis, rights, transfers and restrictions.",
  },
  {
    img: "/organizations-research-institutions/ri-consent-role.webp",
    icon: "/organizations-research-institutions/icons/con-3.svg",
    title: "Role",
    desc: "Who is requesting access, for what role, purpose, resource and period?",
    evidence:
      "Evidence: verified identity and role, and separately authorized entitlement.",
  },
];

const ROWS = [
  {
    label: "Consent where applicable",
    detail:
      "A specific approved process, scope and record — not a website click or marketing opt-in.",
  },
  {
    label: "Alternative authority",
    detail:
      "Determined with an authorized reviewer; no universal legal conclusion.",
  },
  {
    label: "Representation",
    detail:
      "Validate authority and scope; never inferred from family or job title.",
  },
  {
    label: "Amendment / withdrawal",
    detail:
      "Effect reviewed under the approved study and applicable rules; no automatic deletion or reauthorization.",
  },
  {
    label: "Care location / language",
    detail:
      "An optional preference only — not research jurisdiction, identity or consent.",
  },
  {
    label: "No public inputs",
    detail:
      "No study IDs, participant details, study-term checkboxes, signatures, identity documents or medical records.",
  },
];

export default function ConsentPermissions() {
  return (
    <section className="w-full bg-[#F6F9FC] py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="mb-[40px]">
          <div className="mb-[16px]">
            <Eyebrow>Consent &amp; permissions</Eyebrow>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[56px] items-end">
            <h2
              className={`${fontPoppins} text-[30px] sm:text-[36px] font-semibold leading-[43.2px] tracking-[-0.02em] text-[#16245A]`}
            >
              Permissions depend on the study, jurisdiction and role
            </h2>
            <p className="text-[17px] font-normal leading-[27.2px] text-[#5B6678]">
              Participant choices and the applicable lawful basis must be
              evaluated within the responsible study process. This page is not a
              consent form.
            </p>
          </div>
        </div>

        {/* 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px] mb-[26px]">
          {CARDS.map((card) => (
            <article
              key={card.title}
              className="bg-white border border-[#E3E8F2] rounded-[22px] overflow-hidden flex flex-col"
            >
              <div
                className="relative h-[150px] w-full shrink-0"
                style={{
                  background:
                    "linear-gradient(140deg, rgba(53, 80, 184, 1) 0%, rgba(22, 36, 90, 1) 100%)",
                }}
              >
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 436px"
                  className="object-cover"
                />
              </div>
              <div className="p-[20px] flex flex-col flex-1 gap-[10px]">
                <div className="flex items-center gap-[10px]">
                  <Image
                    src={card.icon}
                    alt=""
                    width={22}
                    height={22}
                    className="w-[22px] h-[22px] shrink-0"
                  />
                  <h3
                    className={`${fontPoppins} text-[19px] font-semibold leading-[25.65px] text-[#16245A]`}
                  >
                    {card.title}
                  </h3>
                </div>
                <p className="text-[14.5px] font-normal leading-[23.2px] text-[#273444] flex-1">
                  {card.desc}
                </p>
                <div className="pt-[12px] border-t border-dashed border-[#E3E8F2]">
                  <p className="text-[12.5px] font-normal leading-[20px] text-[#5B6678]">
                    {card.evidence}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Permission Distinctions Table */}
        <div>
          <h3
            className={`${fontPoppins} text-[15px] font-semibold leading-[23px] text-[#16245A] mb-[10px]`}
          >
            Permission distinctions
          </h3>
          <div className="bg-white border border-[#E3E8F2] rounded-[18px] overflow-hidden">
            {ROWS.map((row, idx) => (
              <div
                key={row.label}
                className={`grid grid-cols-1 md:grid-cols-[240px_1fr] ${
                  idx < ROWS.length - 1 ? "border-b border-[#E3E8F2]" : ""
                }`}
              >
                <div className="bg-[#FAFBFE] px-[18px] py-[14px] text-[14.5px] font-semibold leading-[23.2px] text-[#16245A]">
                  {row.label}
                </div>
                <div className="px-[18px] py-[14px] text-[14.5px] font-normal leading-[23.2px] text-[#273444]">
                  {row.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
