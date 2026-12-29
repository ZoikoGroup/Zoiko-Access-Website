import Image from "next/image";
import Link from "next/link";
import { GLASS_CARD, GRADIENT_TEXT_LIGHT, PillEyebrow } from "./shared";

const AUTHORITY_ROLES = [
  {
    icon: "/privacy-permissions/icons/rep-1.svg",
    title: "Patient",
    body: "Makes their own choices where applicable and can identify support through an authorized process.",
  },
  {
    icon: "/privacy-permissions/icons/rep-2.svg",
    title: "Parent or guardian",
    body: "May act within applicable authority, scope and the responsible organization’s review; relationship alone is insufficient.",
  },
  {
    icon: "/privacy-permissions/icons/rep-3.svg",
    title: "Legal representative",
    body: "Authority must be established, evidenced and limited in the relevant context.",
  },
  {
    icon: "/privacy-permissions/icons/rep-4.svg",
    title: "Caregiver assistant",
    body: "May support specifically authorized tasks — not all medical records or decisions.",
  },
  {
    icon: "/privacy-permissions/icons/rep-5.svg",
    title: "Clinical professional",
    body: "Acts within authorized professional and organizational scope; a clinical role is not blanket data access.",
  },
];

export default function KindsOfAuthority() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[704px_1fr] gap-[20px] lg:gap-[60px] items-end">
          <div>
            <PillEyebrow>Representation</PillEyebrow>
            <h2 className="mt-[16px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#16245A]">
              Acting for another person
              <br className="hidden lg:inline" /> requires{" "}
              <span style={GRADIENT_TEXT_LIGHT}>an established basis</span>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[17.5px] leading-[28px] text-[#5B6678] lg:pb-[6px]">
            Age, capacity, documentation, purpose, scope, validity and
            safeguarding requirements vary. This page cannot verify or grant
            authority.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 lg:grid-cols-[590px_1fr] gap-[28px] items-stretch">
          <div className="relative min-h-[420px] lg:min-h-full overflow-hidden rounded-[32px]">
            <Image
              src="/privacy-permissions/pp-rep-bg.webp"
              alt="Caregiver supporting another person"
              fill
              sizes="(max-width: 1024px) 100vw, 590px"
              className="object-cover"
            />
            <div
              className="absolute inset-x-[20px] bottom-[20px] rounded-[20px] border px-[18px] py-[16px]"
              style={GLASS_CARD}
            >
              <p className="text-[13.5px] leading-[21px] text-[#16245A]">
                Family name, location, a shared account or a selected role never
                establish authority on their own.
              </p>
            </div>
          </div>

          <div className="flex flex-col">
            <ul className="flex flex-col gap-[12px]">
              {AUTHORITY_ROLES.map((role) => (
                <li
                  key={role.title}
                  className="grid grid-cols-[52px_1fr] gap-[16px] items-center rounded-[20px] border border-[#ECE7FB] bg-white px-[18px] py-[16px]"
                >
                  <div
                    className="flex h-[52px] w-[52px] items-center justify-center rounded-[26px]"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(238, 233, 253, 1) 0%, rgba(227, 237, 255, 1) 100%)",
                    }}
                  >
                    <Image
                      src={role.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="h-[22px] w-[22px]"
                    />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[24px] text-[#16245A]">
                      {role.title}
                    </h3>
                    <p className="text-[14px] leading-[25.6px] text-[#273444]">
                      {role.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-[14px] rounded-[20px] border border-[#F4D8A8] bg-[#FFF6E8] px-[20px] py-[18px]">
              <p className="pb-[4px] text-[14px] font-bold leading-[22.4px] text-[#6B4E12]">
                Safeguarding and review
              </p>
              <p className="text-[14px] leading-[22.4px] text-[#6B4E12]">
                Where identity, capacity, representative authority or scope is
                uncertain, use the responsible organization’s verified process.
                This page can’t collect guardianship documents.{" "}
                <Link
                  href="/for-caregivers"
                  className="font-semibold text-[#7657E8] underline hover:text-[#5B3FD1]"
                >
                  Understanding
                  <br className="hidden xl:inline" /> caregiver support →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
