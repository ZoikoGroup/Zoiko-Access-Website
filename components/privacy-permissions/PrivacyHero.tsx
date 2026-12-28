import Image from "next/image";
import Link from "next/link";
import {
  GLASS_CARD,
  GRADIENT_TEXT_LIGHT,
  PillEyebrow,
} from "./shared";

const ANATOMY = [
  {
    icon: "/privacy-permissions/icons/hero-who.svg",
    title: "Who",
    desc: "A specifically verified person or authorized role.",
    bg: "linear-gradient(135deg, rgba(118, 87, 232, 1) 0%, rgba(66, 103, 213, 1) 100%)",
  },
  {
    icon: "/privacy-permissions/icons/hero-action.svg",
    title: "Action",
    desc: "One defined permitted action.",
    bg: "linear-gradient(135deg, rgba(66, 103, 213, 1) 0%, rgba(47, 166, 232, 1) 100%)",
  },
  {
    icon: "/privacy-permissions/icons/hero-info.svg",
    title: "Information",
    desc: "Only the approved information or resource.",
    bg: "linear-gradient(135deg, rgba(47, 166, 232, 1) 0%, rgba(43, 198, 166, 1) 100%)",
  },
  {
    icon: "/privacy-permissions/icons/hero-purpose.svg",
    title: "Purpose",
    desc: "A defined permitted purpose.",
    bg: "linear-gradient(135deg, rgba(232, 108, 180, 1) 0%, rgba(118, 87, 232, 1) 100%)",
  },
  {
    icon: "/privacy-permissions/icons/hero-validity.svg",
    title: "Validity",
    desc: "A reviewed time/scope limit, subject to suspension or revocation.",
    bg: "linear-gradient(135deg, rgba(241, 162, 75, 1) 0%, rgba(232, 108, 180, 1) 100%)",
  },
];

const NAV_LINKS = [
  {
    icon: "/privacy-permissions/icons/nav-1.svg",
    label: "Permissions",
    href: "#permissions",
  },
  {
    icon: "/privacy-permissions/icons/nav-2.svg",
    label: "Information",
    href: "#information",
  },
  {
    icon: "/privacy-permissions/icons/nav-3.svg",
    label: "Your rights",
    href: "#your-rights",
  },
  {
    icon: "/privacy-permissions/icons/nav-4.svg",
    label: "Notice & help",
    href: "#notice-help",
  },
];

export default function PrivacyHero() {
  return (
    <section
      className="relative w-full overflow-hidden isolate"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 240, 255, 1) 0%, rgba(251, 250, 255, 1) 100%)",
      }}
    >
      {/* Pastel blurred orbs */}
      <div
        aria-hidden="true"
        className="absolute -top-[126px] right-[-104px] w-[525px] h-[525px] rounded-full bg-[#C8B8FF] opacity-55 blur-[70px] pointer-events-none z-0"
      />
      <div
        aria-hidden="true"
        className="absolute top-[174px] left-[-137px] w-[424px] h-[424px] rounded-full bg-[#B6D3FF] opacity-55 blur-[70px] pointer-events-none z-0"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-140px] left-[45%] w-[364px] h-[364px] rounded-full bg-[#FFD6EC] opacity-55 blur-[70px] pointer-events-none z-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-[50px] pt-[56px] lg:pt-[70px] pb-[56px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] xl:grid-cols-[674px_610px] gap-12 lg:gap-[56px] items-center">
          {/* Left Copy */}
          <div className="flex flex-col">
            <div className="mb-[18px]">
              <PillEyebrow>Privacy &amp; permissions</PillEyebrow>
            </div>

            <h1 className="font-[family-name:var(--font-poppins)] text-[42px] sm:text-[56px] xl:text-[70px] font-bold leading-[1.03] xl:leading-[71.4px] tracking-[-0.025em] text-[#16245A] mb-[22px]">
              Privacy and
              <br />
              permissions,
              <br />
              <span style={GRADIENT_TEXT_LIGHT}>explained</span>
            </h1>

            <p className="text-[17px] lg:text-[19px] font-normal leading-[30.4px] text-[#273444] max-w-[600px] mb-[24px]">
              Understand how healthcare information may be used, who may act and
              where to find the responsible organization. Privacy choices and
              permissions depend on the service, purpose and applicable rules.
            </p>

            {/* Glass Notice Card */}
            <div
              className="rounded-[20px] border px-[20px] py-[18px] flex items-start gap-[14px] max-w-[596px] mb-[28px]"
              style={GLASS_CARD}
            >
              <Image
                src="/privacy-permissions/icons/hero-warn.svg"
                alt=""
                width={22}
                height={22}
                className="w-[22px] h-[22px] shrink-0 mt-[2px]"
              />
              <p className="text-[14.5px] leading-[23.2px] text-[#273444]">
                <strong className="font-bold">General information only.</strong>{" "}
                This is not a privacy notice, account or rights request service.
                Do not enter medical details or identity documents here.
              </p>
            </div>

            {/* Dual Pill CTAs */}
            <div className="flex flex-wrap items-center gap-[12px]">
              <Link
                href="#permissions"
                className="inline-flex items-center gap-2 text-white text-[15.5px] font-semibold leading-[24px] px-[26px] py-[14px] rounded-full shadow-[0px_14px_30px_0px_rgba(118,87,232,0.35)] hover:opacity-95 transition-opacity whitespace-nowrap"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(118, 87, 232, 1) 0%, rgba(66, 103, 213, 1) 100%)",
                }}
              >
                Understand permissions
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="#notice-help"
                className="inline-flex items-center justify-center bg-white hover:bg-[#F7F5FF] transition-colors border border-[#DCD3FF] text-[#16245A] text-[15.5px] font-semibold leading-[24px] px-[26px] py-[14px] rounded-full whitespace-nowrap"
              >
                Find the applicable privacy notice
              </Link>
            </div>
          </div>

          {/* Right Layered Glass Anatomy Visual */}
          <div className="relative h-[560px] sm:h-[600px] w-full max-w-[610px] mx-auto lg:ml-auto lg:mr-0">
            {/* Tall Portrait Image */}
            <figure
              className="absolute right-0 top-0 w-[78%] h-full rounded-[40px] overflow-hidden"
              style={{
                background:
                  "linear-gradient(150deg, rgba(118, 87, 232, 1) 0%, rgba(36, 59, 115, 1) 100%)",
              }}
            >
              <Image
                src="/privacy-permissions/pp-hero.webp"
                alt="Healthcare privacy and permissions"
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 476px"
                className="object-cover"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(200deg, rgba(22, 36, 90, 0) 50%, rgba(22, 36, 90, 0.45) 100%)",
                }}
              />
            </figure>

            {/* Anatomy Glass Card */}
            <div
              className="absolute left-0 top-[56px] sm:top-[70px] w-[290px] sm:w-[330px] rounded-[26px] border p-[18px] z-10"
              style={GLASS_CARD}
            >
              <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#7657E8] px-[4px] mb-[10px]">
                Anatomy of a permission
              </div>

              <div className="flex flex-col gap-[8px]">
                {ANATOMY.map((item) => (
                  <div
                    key={item.title}
                    className="bg-white/80 rounded-[16px] px-[12px] py-[10px] flex items-center gap-[12px]"
                  >
                    <span
                      className="w-[40px] h-[40px] rounded-[12px] flex items-center justify-center shrink-0"
                      style={{ background: item.bg }}
                    >
                      <Image
                        src={item.icon}
                        alt=""
                        width={20}
                        height={20}
                        className="w-[20px] h-[20px]"
                      />
                    </span>
                    <div className="min-w-0">
                      <div className="font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[19px] text-[#16245A]">
                        {item.title}
                      </div>
                      <div className="text-[12.5px] font-normal leading-[16.88px] text-[#5B6678]">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-[11.5px] font-normal leading-[18.4px] text-[#5B6678] px-[4px] pt-[10px]">
                Illustrative only. A family relationship or location choice does
                not establish permission.
              </p>
            </div>

            {/* Bottom-right Glass Pill */}
            <div
              className="absolute right-[10px] sm:right-[24px] bottom-[28px] rounded-[18px] border px-[16px] py-[12px] flex items-center gap-[10px] z-20"
              style={GLASS_CARD}
            >
              <Image
                src="/privacy-permissions/icons/hero-lock.svg"
                alt=""
                width={22}
                height={22}
                className="w-[22px] h-[22px] shrink-0"
              />
              <span className="text-[13px] font-normal leading-[20.8px] text-[#16245A] whitespace-nowrap">
                No grants, consents or logins on this page
              </span>
            </div>
          </div>
        </div>

        {/* Floating On-This-Page Pill Nav */}
        <div className="pt-[44px] flex justify-start">
          <nav
            aria-label="On this page"
            className="inline-flex flex-wrap items-center gap-[6px] sm:gap-[10px] rounded-full border p-[8px]"
            style={GLASS_CARD}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-[8px] rounded-full px-[16px] sm:px-[18px] py-[10px] text-[14.5px] font-semibold leading-[23.2px] text-[#16245A] hover:bg-white/70 transition-colors whitespace-nowrap"
              >
                <Image
                  src={link.icon}
                  alt=""
                  width={18}
                  height={18}
                  className="w-[18px] h-[18px] shrink-0"
                />
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
