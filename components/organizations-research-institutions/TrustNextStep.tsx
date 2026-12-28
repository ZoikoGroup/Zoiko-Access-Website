import Image from "next/image";
import Link from "next/link";
import { fontPoppins } from "@/components/find-care/fonts";

const RELATED_CARDS = [
  {
    eyebrow: "Organizations",
    title: "Organizations overview",
    desc: "Explore organization pathways.",
    img: "/organizations-research-institutions/ri-rel-orgs.webp",
    href: "/organizations",
  },
  {
    eyebrow: "Public sector",
    title: "Government & Public Health",
    desc: "Explore public-sector governance.",
    img: "/organizations-research-institutions/ri-rel-gov.webp",
    href: "/government-public-health",
  },
  {
    eyebrow: "Privacy",
    title: "Privacy & Permissions",
    desc: "Understand privacy and permissions — education, not a rights request form.",
    img: "/organizations-research-institutions/ri-rel-privacy.webp",
    href: "/privacy",
  },
  {
    eyebrow: "Accountability",
    title: "Clinical Responsibility",
    desc: "Understand clinical accountability.",
    img: "/organizations-research-institutions/ri-rel-hospitals.webp",
    href: "/clinical-responsibility",
  },
];

export default function TrustNextStep() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        {/* Trust Summary Banner */}
        <div className="bg-white border border-[#DCD3FF] rounded-[22px] px-[26px] sm:px-[30px] py-[24px] flex flex-col sm:flex-row sm:items-center gap-[20px] mb-[28px]">
          <span className="w-[60px] h-[60px] rounded-[18px] bg-[#7657E8] flex items-center justify-center shrink-0">
            <Image
              src="/organizations-research-institutions/icons/trust-icon.svg"
              alt=""
              width={22}
              height={22}
              className="w-[22px] h-[22px] brightness-0 invert"
            />
          </span>
          <p className="text-[15.5px] font-normal leading-[24.8px] text-[#16245A]">
            Research purpose, lawful authority, ethics review, participant
            rights, custodianship and security require separate evaluation.
            Institutional affiliation alone grants no access.
          </p>
        </div>

        {/* 4 Dark-Scrim Photo Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] mb-[40px]">
          {RELATED_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative h-[230px] rounded-[20px] overflow-hidden bg-[#16245A] flex flex-col justify-end"
            >
              <Image
                src={card.img}
                alt={card.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 323px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(15, 26, 68, 0.1) 0%, rgba(15, 26, 68, 0.92) 100%)",
                }}
              />
              <div className="relative z-10 p-[20px]">
                <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#C9BDFB] mb-[4px]">
                  {card.eyebrow}
                </span>
                <h3
                  className={`${fontPoppins} text-[18px] font-semibold leading-[24px] text-white mb-[4px]`}
                >
                  {card.title}
                </h3>
                <p className="text-[13.5px] font-normal leading-[20px] text-[#D6DDF2]">
                  {card.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Dark Gradient CTA Banner */}
        <div
          className="rounded-[28px] px-[28px] sm:px-[56px] py-[44px] sm:py-[56px] grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-[30px] items-center"
          style={{
            background:
              "linear-gradient(120deg, rgba(22, 36, 90, 1) 0%, rgba(53, 80, 184, 1) 70%, rgba(118, 87, 232, 1) 100%)",
          }}
        >
          <div className="flex flex-col">
            <h2
              className={`${fontPoppins} text-[28px] sm:text-[36px] font-bold leading-[1.2] sm:leading-[50px] text-white mb-[8px]`}
            >
              Explore a responsible next step.
            </h2>
            <p className="text-[16px] font-normal leading-[25.6px] text-[#D6DDF2] max-w-[660px] mb-[22px]">
              Start with the governance requirements, then explore the relevant
              education pathways for your institution.
            </p>
            <div className="flex flex-wrap items-center gap-[12px]">
              <Link
                href="#lifecycle"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F3EFFE] transition-colors text-[#243B73] text-[15px] font-semibold leading-[24px] px-[22px] py-[13px] rounded-[10px] whitespace-nowrap"
              >
                Review governance process
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/organizations"
                className="inline-flex items-center justify-center border-[1.6px] border-white hover:bg-white/10 transition-colors text-white text-[15px] font-semibold leading-[24px] px-[22px] py-[13px] rounded-[10px] whitespace-nowrap"
              >
                Explore organization pathways
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex justify-end">
            <Image
              src="/organizations-research-institutions/icons/cta-emblem.svg"
              alt=""
              width={260}
              height={260}
              className="w-[260px] h-[260px] opacity-95 pointer-events-none select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
