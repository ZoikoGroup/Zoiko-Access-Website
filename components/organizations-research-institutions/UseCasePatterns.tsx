import Image from "next/image";
import { fontPoppins } from "@/components/find-care/fonts";
import { Eyebrow } from "./shared";

const PATTERNS = [
  {
    img: "/organizations-research-institutions/ri-pat-public-health.webp",
    icon: "/organizations-research-institutions/icons/pat-1.svg",
    title: "Public-health research",
    desc: "Evaluate population-level questions within a defined and authorized public-health research purpose.",
    note: "Requires applicable authority, study scope and review. No individual surveillance, national dataset or government endorsement.",
  },
  {
    img: "/organizations-research-institutions/ri-pat-service-eval.webp",
    icon: "/organizations-research-institutions/icons/pat-2.svg",
    title: "Service evaluation",
    desc: "Explore how a care service could be evaluated using appropriately approved aggregate information.",
    note: "Requires classification, applicable reviews, custodian approval and output disclosure controls. No live analytics.",
  },
  {
    img: "/organizations-research-institutions/ri-pat-multi-site.webp",
    icon: "/organizations-research-institutions/icons/pat-3.svg",
    title: "Multi-site collaboration",
    desc: "Assess collaboration across institutions while respecting each source’s accountability and approved scope.",
    note: "Requires separate source agreements, participant protections and transfer review. No universal access or cross-border release.",
  },
];

export default function UseCasePatterns() {
  return (
    <section className="w-full bg-[#F6F9FC] py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="mb-[40px]">
          <div className="mb-[16px]">
            <Eyebrow>Illustrative patterns</Eyebrow>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[56px] items-end">
            <h2
              className={`${fontPoppins} text-[30px] sm:text-[36px] font-semibold leading-[43.2px] tracking-[-0.02em] text-[#16245A]`}
            >
              Possible patterns, not actual studies
            </h2>
            <p className="text-[17px] font-normal leading-[27.2px] text-[#5B6678]">
              These examples explain why governance matters. They don’t describe
              a real study, partner, dataset, participant cohort or measured
              result.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
          {PATTERNS.map((pat) => (
            <article
              key={pat.title}
              className="bg-white border border-[#E3E8F2] rounded-[22px] overflow-hidden flex flex-col"
            >
              <div
                className="relative h-[200px] w-full shrink-0"
                style={{
                  background:
                    "linear-gradient(140deg, rgba(53, 80, 184, 1) 0%, rgba(22, 36, 90, 1) 100%)",
                }}
              >
                <Image
                  src={pat.img}
                  alt={pat.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 435px"
                  className="object-cover"
                />
                <span className="absolute left-[14px] top-[14px] bg-[#FFF4DA] text-[#8A5E00] text-[10.5px] font-bold tracking-[0.12em] uppercase px-[10px] py-[6px] rounded-[8px]">
                  Illustrative example
                </span>
              </div>

              <div className="p-[22px] flex flex-col flex-1 gap-[8px]">
                <div className="flex items-center gap-[10px]">
                  <Image
                    src={pat.icon}
                    alt=""
                    width={22}
                    height={22}
                    className="w-[22px] h-[22px] shrink-0"
                  />
                  <h3
                    className={`${fontPoppins} text-[19px] font-semibold leading-[25.65px] text-[#16245A]`}
                  >
                    {pat.title}
                  </h3>
                </div>
                <p className="text-[14.5px] font-normal leading-[23.2px] text-[#273444] flex-1">
                  {pat.desc}
                </p>
                <div className="mt-auto pt-[12px] border-t border-dashed border-[#E3E8F2]">
                  <p className="text-[12.5px] font-normal leading-[20px] text-[#5B6678]">
                    {pat.note}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
