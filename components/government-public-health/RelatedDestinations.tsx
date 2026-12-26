import Image from "next/image";
import Link from "next/link";
import { fontPoppins } from "./fonts";

const DESTINATIONS = [
  {
    title: "Organizations",
    description: "Educational overview.",
    href: "/organisation-overview",
    image: "/government-public-health/related-care-programs.webp",
  },
  {
    title: "Health systems & regional networks",
    description: "Regional coordination education.",
    href: "/organizations-health-systems-regional-networks",
    image: "/government-public-health/related-health-systems.webp",
  },
  {
    title: "Care programs & population access",
    description: "Program education.",
    href: "/organizations-care-programs-population",
    image: "/government-public-health/card-care-navigation.webp",
  },
  {
    title: "Privacy & permissions",
    description: "Educational privacy information.",
    href: "/privacy-permissions",
    image: "/government-public-health/arch-lawful-use.webp",
  },
  {
    title: "Program implementation",
    description: "How programs are implemented.",
    href: "/organizations-program-implementation",
    image: "/government-public-health/arch-operating-model.webp",
  },
] as const;

export default function RelatedDestinations() {
  return (
    <section
      id="related"
      className={`scroll-mt-24 bg-[#F6F9FC] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex rounded-[8px] bg-[#7657E8] px-2.5 py-0.5 text-[12px] font-black uppercase leading-[19.8px] tracking-[0.04em] text-white">
            A16
          </span>
          <span className="text-[12px] font-bold uppercase leading-[19.8px] tracking-[0.14em] text-[#7657E8]">
            Related
          </span>
        </div>

        <h2 className="mt-2.5 text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-[#243B73] sm:text-[36px] lg:text-[40px] lg:leading-[52px]">
          Explore related destinations.
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {DESTINATIONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E3E8F1] bg-white transition-all hover:-translate-y-0.5 hover:border-[#BFD0F2] hover:shadow-[0_14px_28px_rgba(36,59,115,0.07)]"
            >
              <div className="relative h-[150px] w-full bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 255px"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-[15px] font-bold leading-[24.75px] text-[#243B73] group-hover:text-[#4267D5]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] leading-[21.45px] text-[#5B6678]">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
