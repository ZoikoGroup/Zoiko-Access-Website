import Image from "next/image";
import { fontPoppins } from "@/components/find-care/fonts";
import { Eyebrow } from "./shared";

const AUDIENCES = [
  {
    title: "Universities",
    desc: "Understand how an institution could evaluate a defined research collaboration.",
    note: "Affiliation alone is not entitlement.",
    img: "/organizations-research-institutions/ri-aud-universities.webp",
    icon: "/organizations-research-institutions/icons/aud-uni.svg",
  },
  {
    title: "Research offices",
    desc: "Explore the responsibilities and review decisions needed before any study-specific arrangement.",
    note: (
      <>
        No application or protocol submission
        <br className="hidden xl:inline" /> here.
      </>
    ),
    img: "/organizations-research-institutions/ri-aud-research-office.webp",
    icon: "/organizations-research-institutions/icons/aud-office.svg",
  },
  {
    title: "Clinical research teams",
    desc: "Understand how research responsibilities and clinical decisions remain separate.",
    note: (
      <>
        Care access doesn’t establish
        <br className="hidden xl:inline" /> research authorization.
      </>
    ),
    img: "/organizations-research-institutions/ri-aud-data-stewards.webp",
    icon: "/organizations-research-institutions/icons/aud-clinical.svg",
  },
  {
    title: "Data stewards",
    desc: "Review the conditions for source custody, purpose limitation and minimum-necessary data use.",
    note: (
      <>
        No record search, download or
        <br className="hidden xl:inline" /> approval here.
      </>
    ),
    img: "/organizations-research-institutions/ri-aud-clinical-teams.webp",
    icon: "/organizations-research-institutions/icons/aud-steward.svg",
  },
];

export default function ResearchAudiences() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="mb-[40px]">
          <div className="mb-[16px]">
            <Eyebrow>Audience</Eyebrow>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[56px] items-end">
            <h2
              className={`${fontPoppins} text-[30px] sm:text-[36px] font-semibold leading-[43.2px] tracking-[-0.02em] text-[#16245A]`}
            >
              Guidance for the research community
            </h2>
            <p className="text-[17px] font-normal leading-[27.2px] text-[#5B6678]">
              The same principles apply across research roles. Affiliation or
              professional status alone does not grant access.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
          {AUDIENCES.map((item) => (
            <article
              key={item.title}
              className="relative bg-white border border-[#E3E8F2] rounded-[22px] overflow-hidden shadow-[0px_10px_20px_0px_rgba(0,0,0,0.06)] flex flex-col"
            >
              <div
                className="relative h-[170px] w-full shrink-0"
                style={{
                  background:
                    "linear-gradient(140deg, rgba(53, 80, 184, 1) 0%, rgba(22, 36, 90, 1) 100%)",
                }}
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 322px"
                  className="object-cover"
                />
              </div>

              {/* Floating Circular Icon */}
              <div className="absolute left-[21px] top-[146px] w-[48px] h-[48px] rounded-full bg-[#EEE9FD] border-[4px] border-white flex items-center justify-center shadow-sm z-10">
                <Image
                  src={item.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px]"
                />
              </div>

              <div className="p-[20px] pt-[34px] flex flex-col flex-1 gap-[10px]">
                <h3
                  className={`${fontPoppins} text-[18px] font-semibold leading-[24.3px] text-[#16245A]`}
                >
                  {item.title}
                </h3>
                <p className="text-[14.5px] font-normal leading-[23.2px] text-[#5B6678] flex-1">
                  {item.desc}
                </p>
                <div className="mt-auto bg-[#F3F6FD] rounded-[10px] px-[10px] py-[10px] flex items-start gap-[8px]">
                  <Image
                    src="/organizations-research-institutions/icons/aud-note-icon.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="w-[16px] h-[16px] shrink-0 mt-[2px]"
                  />
                  <span className="text-[12.5px] font-normal leading-[19.5px] text-[#243B73]">
                    {item.note}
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
