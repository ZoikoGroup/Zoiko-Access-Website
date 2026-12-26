import Image from "next/image";
import { fontPoppins } from "./fonts";
import { BannerHeader, containerClass } from "./ui";

const SCENARIOS = [
  {
    title: "Hospital to home support",
    image: "/discharge-transition-coordination/scenario-home-support.webp",
    alt: "Hospital to home support illustration",
    description:
      "Hospital team communicates a permitted plan to an approved home support service. Receiver records scope acceptance; explicit support owner assigned.",
    boundary: "No implied home visit, medication or coverage.",
  },
  {
    title: "Hospital to rehabilitation",
    image: "/discharge-transition-coordination/scenario-rehabilitation.webp",
    alt: "Hospital to rehabilitation illustration",
    description:
      "Sending team shares a permitted handoff; receiving rehabilitation professional reviews and decides; scheduling separately confirms any visit.",
    boundary: "No inferred bed, slot, placement or discharge readiness.",
  },
  {
    title: "Hospital to specialist",
    image: "/discharge-transition-coordination/scenario-specialist.webp",
    alt: "Hospital to specialist illustration",
    description:
      "Approved handoff moves to the intended service; acknowledgment, review and acceptance are distinct.",
    boundary:
      "No automatic appointment or transfer of unrelated responsibility.",
  },
  {
    title: "Follow-up after discharge",
    image: "/discharge-transition-coordination/scenario-followup.webp",
    alt: "Follow-up after discharge illustration",
    description:
      "Responsible team records the assigned next step and any permitted communication; source reports actual activity or completion.",
    boundary: "No promise of timing or completed care.",
  },
] as const;

export default function Scenarios() {
  return (
    <section
      id="scenarios"
      className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]"
    >
      <div className={containerClass}>
        <BannerHeader
          src="/discharge-transition-coordination/banner-four-scenarios.webp"
          alt="Four care transition scenarios"
          eyebrow="T08 · FOUR SCENARIOS"
          title="Explore four types of transition."
          lead="Hypothetical care settings, not an offer of care. Availability and responsibilities depend on participating organizations, permissions and local approval."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SCENARIOS.map((item) => (
            <article
              key={item.title}
              className="flex flex-col overflow-hidden rounded-[20px] border border-[#E3E8F1] bg-white"
            >
              <div className="relative h-[300px] w-full bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)] lg:h-[380px]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 286px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <span
                  className={`${fontPoppins} absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold leading-[18.15px] text-[#243B73] backdrop-blur-sm`}
                >
                  Illustrative
                </span>
              </div>

              <div className="flex flex-1 flex-col p-[18px]">
                <h3
                  className={`${fontPoppins} text-[16px] font-bold leading-[26.4px] tracking-[-0.02em] text-[#243B73]`}
                >
                  {item.title}
                </h3>
                <p
                  className={`${fontPoppins} pt-2 text-[13px] font-normal leading-[21.45px] text-[#5B6678]`}
                >
                  {item.description}
                </p>
                <div className="mt-auto pt-3">
                  <p
                    className={`${fontPoppins} rounded-[10px] bg-[#F6F9FC] px-3 py-2.5 text-[12.5px] leading-[20.63px] text-[#273444]`}
                  >
                    <strong className="font-bold text-[#243B73]">
                      Boundary:
                    </strong>{" "}
                    {item.boundary}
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
