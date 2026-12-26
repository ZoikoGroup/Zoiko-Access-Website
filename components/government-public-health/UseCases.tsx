import Image from "next/image";
import { fontPoppins } from "./fonts";
import { SectionBannerHeader } from "./ui";

const USE_CASES = [
  {
    title: "Governed care navigation",
    description:
      "Help people understand approved local services and the responsible contact route, within a defined program.",
    owner: "Public sponsor and participating service owners.",
    limit: "No eligibility or booking determination.",
    image: "/government-public-health/card-care-navigation.webp",
  },
  {
    title: "Accountable care transitions",
    description:
      "Coordinate permitted handoffs between participating care organizations, with responsibility explicitly confirmed by the relevant provider.",
    owner: "Referring and receiving providers.",
    limit: "Receipt does not transfer clinical responsibility.",
    image: "/government-public-health/card-care-transitions.webp",
  },
  {
    title: "Public-health coordination",
    description:
      "Support a specifically approved exchange or coordination objective within its defined population, geography and data scope.",
    owner: "Authority and steward named in approved arrangements.",
    limit:
      "No population surveillance, unrestricted records or statutory reporting portal.",
    image: "/government-public-health/card-public-health.webp",
  },
] as const;

export default function UseCases() {
  return (
    <section id="use-cases" className={`scroll-mt-24 bg-white py-12 lg:py-[50px] ${fontPoppins}`}>
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SectionBannerHeader
          code="A04"
          eyebrow="Use cases"
          title="Where a governed public program could help."
          lead="These examples illustrate possible approaches, not current programs or approved services."
          imageSrc="/government-public-health/arch-use-cases.webp"
          imageAlt="Healthcare and public health collaboration"
        />

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {USE_CASES.map((card) => (
            <article
              key={card.title}
              className="flex flex-col justify-between rounded-[28px] border border-[#E3E8F1] bg-white p-4 pb-6 shadow-[0_10px_30px_rgba(36,59,115,0.06)]"
            >
              <div>
                <div className="relative h-[260px] w-full overflow-hidden rounded-t-[999px] rounded-b-[18px] bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)] sm:h-[300px]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 428px"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#FFF5E2] px-3 py-1 text-[11px] font-bold uppercase leading-[18.15px] tracking-[0.1em] text-[#A86A12]">
                    ILLUSTRATIVE
                  </span>
                </div>

                <div className="px-2.5 pt-5">
                  <h3 className="text-[20px] font-bold leading-[33px] tracking-[-0.02em] text-[#243B73]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[23.92px] text-[#5B6678]">
                    {card.description}
                  </p>
                </div>
              </div>

              <dl className="mt-4 space-y-2.5 px-2.5 pt-2">
                <div className="border-t border-[#E3E8F1] pt-2.5">
                  <dt className="text-[12px] font-semibold uppercase leading-[19.8px] tracking-[0.06em] text-[#243B73]">
                    Owner
                  </dt>
                  <dd className="mt-0.5 text-[13px] leading-[21.45px] text-[#5B6678]">
                    {card.owner}
                  </dd>
                </div>

                <div className="border-t border-[#E3E8F1] pt-2.5">
                  <dt className="text-[12px] font-semibold uppercase leading-[19.8px] tracking-[0.06em] text-[#243B73]">
                    Limit
                  </dt>
                  <dd className="mt-0.5 text-[13px] leading-[21.45px] text-[#B93A34]">
                    {card.limit}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
