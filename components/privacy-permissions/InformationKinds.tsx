import Image from "next/image";
import { GRADIENT_TEXT_LIGHT, PillEyebrow } from "./shared";

const CARDS = [
  {
    img: "/privacy-permissions/pp-info-1.webp",
    icon: "/privacy-permissions/icons/info-1.svg",
    title: "Public website information",
    desc: "General site use, such as information associated with website operation.",
    note: "Responsible publishing entity, as identified in the applicable notice. No claim of zero tracking.",
  },
  {
    img: "/privacy-permissions/pp-info-2.webp",
    icon: "/privacy-permissions/icons/info-2.svg",
    title: "Account information",
    desc: "Identity and sign-in details for a separately offered account.",
    note: "Only where an account service exists — there’s no account on this page.",
  },
  {
    img: "/privacy-permissions/pp-info-3.webp",
    icon: "/privacy-permissions/icons/info-3.svg",
    title: "Coordination metadata",
    desc: "Information supporting a request, referral or appointment in a separately authorized service.",
    note: "Participating organizations; no access to actual requests here.",
  },
  {
    img: "/privacy-permissions/pp-info-4.webp",
    icon: "/privacy-permissions/icons/info-4.svg",
    title: "Clinical source records",
    desc: "Source records maintained by a provider or authorized institution.",
    note: "Source responsibility retained; no clinical records shown or uploaded.",
  },
];

export default function InformationKinds() {
  return (
    <section id="information" className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-5 lg:gap-[60px] items-end mb-[44px]">
          <div>
            <div className="mb-[16px]">
              <PillEyebrow>Information types</PillEyebrow>
            </div>
            <h2 className="font-[family-name:var(--font-poppins)] text-[32px] sm:text-[40px] lg:text-[44px] font-semibold leading-[1.1] lg:leading-[48.4px] tracking-[-0.025em] text-[#16245A]">
              Information has different
              <br />
              <span style={GRADIENT_TEXT_LIGHT}>
                sources and responsibilities
              </span>
            </h2>
          </div>
          <p className="text-[17.5px] font-normal leading-[28px] text-[#5B6678] lg:pb-1">
            These examples explain categories — they aren’t a verified
            processing inventory. Consult the applicable approved notice for
            actual processing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] mb-[22px]">
          {CARDS.map((card) => (
            <article
              key={card.title}
              className="relative bg-white border border-[#ECE7FB] rounded-[26px] overflow-hidden flex flex-col"
            >
              <div
                className="relative h-[150px] w-full shrink-0"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(118, 87, 232, 1) 0%, rgba(36, 59, 115, 1) 100%)",
                }}
              >
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 323px"
                  className="object-cover"
                />
              </div>

              {/* Floating Icon Square */}
              <div className="absolute left-[16px] top-[122px] w-[50px] h-[50px] rounded-[16px] bg-white shadow-[0px_10px_24px_0px_rgba(36,59,115,0.14)] flex items-center justify-center z-10">
                <Image
                  src={card.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px]"
                />
              </div>

              <div className="px-[22px] pt-[34px] pb-[22px] flex flex-col flex-1 gap-[8px]">
                <h3 className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold leading-[23px] text-[#16245A]">
                  {card.title}
                </h3>
                <p className="text-[14px] font-normal leading-[22.4px] text-[#273444] flex-1">
                  {card.desc}
                </p>
                <div className="mt-auto pt-[12px] border-t border-dashed border-[#E2DBFB]">
                  <p className="text-[12.5px] font-normal leading-[20px] text-[#5B6678]">
                    {card.note}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Controller Rule Gradient Banner */}
        <div
          className="rounded-[24px] px-[26px] py-[22px] flex flex-col sm:flex-row sm:items-center gap-[18px]"
          style={{
            background:
              "linear-gradient(120deg, rgba(22, 36, 90, 1) 0%, rgba(53, 80, 184, 1) 100%)",
          }}
        >
          <span className="w-[52px] h-[52px] rounded-[16px] bg-white/[0.14] flex items-center justify-center shrink-0">
            <Image
              src="/privacy-permissions/icons/ctrl-rule.svg"
              alt=""
              width={22}
              height={22}
              className="w-[22px] h-[22px] brightness-0 invert"
            />
          </span>
          <div className="min-w-0">
            <div className="text-[12px] font-bold tracking-[0.14em] uppercase text-white mb-[4px]">
              CONTROLLER RULE
            </div>
            <p className="text-[16px] font-normal leading-[25.6px] text-[#D6DDF2]">
              No controller, processor, retention period or geographic transfer
              is named here as fact. The legal notice is separate and must come
              from the responsible organization.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
