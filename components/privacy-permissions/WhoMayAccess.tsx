import Image from "next/image";
import { GRADIENT_TEXT_LIGHT, PillEyebrow } from "./shared";

const ROLES = [
  {
    img: "/privacy-permissions/pp-role-1.webp",
    title: "Patient",
    desc: "Understand or manage their own care information where a supported service and applicable rights allow.",
    note: "No automatic access to every source record.",
  },
  {
    img: "/privacy-permissions/pp-role-2.webp",
    title: "Authorized provider",
    desc: "Care or coordination within approved clinical or operational scope.",
    note: "No universal access; entitlement and purpose verified.",
  },
  {
    img: "/privacy-permissions/pp-role-3.webp",
    title: "Platform service actor",
    desc: "Operate an approved coordination service with necessary scoped information.",
    note: "No clinical judgment or authority to release data.",
  },
  {
    img: "/privacy-permissions/pp-role-4.webp",
    title: "Caregiver / guardian",
    desc: "Support another person within verified representative authority.",
    note: "Family or informal relationship alone grants no access.",
  },
  {
    img: "/privacy-permissions/pp-role-5.webp",
    title: "Institutional partner",
    desc: "An approved specific care or administrative function under applicable arrangements.",
    note: "No blanket payer, employer, sponsor or institutional access.",
  },
];

export default function WhoMayAccess() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-5 lg:gap-[60px] items-end mb-[44px]">
          <div>
            <div className="mb-[16px]">
              <PillEyebrow>Roles</PillEyebrow>
            </div>
            <h2 className="font-[family-name:var(--font-poppins)] text-[32px] sm:text-[40px] lg:text-[44px] font-semibold leading-[1.1] lg:leading-[48.4px] tracking-[-0.025em] text-[#16245A]">
              Access depends on
              <br />
              <span style={GRADIENT_TEXT_LIGHT}>role, purpose and scope</span>
            </h2>
          </div>
          <p className="text-[17.5px] font-normal leading-[28px] text-[#5B6678] lg:pb-1 lg:text-right">
            The roles below are educational examples, not access grants.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[14px]">
          {ROLES.map((role) => (
            <article
              key={role.title}
              className="relative h-[440px] rounded-[28px] overflow-hidden bg-[#16245A] flex flex-col justify-end"
            >
              <Image
                src={role.img}
                alt={role.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 257px"
                className="object-cover"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(22, 36, 90, 0) 20%, rgba(22, 36, 90, 0.95) 70%)",
                }}
              />
              <div className="relative z-10 p-[20px] flex flex-col gap-[8px]">
                <h3 className="font-[family-name:var(--font-poppins)] text-[18px] font-semibold leading-[24px] text-white">
                  {role.title}
                </h3>
                <p className="text-[13.5px] font-normal leading-[21px] text-[#D6DDF2]">
                  {role.desc}
                </p>
                <div className="mt-1 bg-white/[0.12] backdrop-blur-[8px] rounded-[14px] px-[12px] py-[10px] flex items-start gap-[8px]">
                  <Image
                    src="/privacy-permissions/icons/role-cross.svg"
                    alt=""
                    width={15}
                    height={15}
                    className="w-[15px] h-[15px] shrink-0 mt-[2px] brightness-0 invert"
                  />
                  <span className="text-[12.5px] font-normal leading-[20px] text-white">
                    {role.note}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
