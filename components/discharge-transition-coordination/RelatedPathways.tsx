import Image from "next/image";
import Link from "next/link";
import { fontPoppins } from "./fonts";
import { containerClass, SectionEyebrow, SectionHeading } from "./ui";

const PATHWAYS = [
  {
    title: "Hospitals & Clinics",
    description: "Parent overview for institutional pathways.",
    href: "/hospitals-clinics",
    image: "/discharge-transition-coordination/banner-four-scenarios.webp",
    note: null,
  },
  {
    title: "Referral intake & routing",
    description: "Why delivery is not acceptance.",
    href: "/referral-intake-routing",
    image: "/discharge-transition-coordination/related-referral-intake.webp",
    note: "Verify before release",
  },
  {
    title: "Scheduling & patient access",
    description: "Why the scheduler owns the booking.",
    href: "/scheduling-patient-access",
    image: "/discharge-transition-coordination/related-scheduling.webp",
    note: "Verify before release",
  },
  {
    title: "Care transitions for clinicians",
    description: "The existing clinician-focused page.",
    href: "/care-transitions",
    image: "/discharge-transition-coordination/scenario-specialist.webp",
    note: "Verify before release",
  },
] as const;

export default function RelatedPathways() {
  return (
    <section
      id="related"
      className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]"
    >
      <div className={containerClass}>
        <SectionEyebrow>T16 · RELATED</SectionEyebrow>
        <SectionHeading>Related pathways</SectionHeading>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PATHWAYS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E3E8F1] bg-white transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative h-[165px] w-full bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 286px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-[18px]">
                <h3
                  className={`${fontPoppins} text-[16px] font-bold leading-[26.4px] tracking-[-0.02em] text-[#243B73]`}
                >
                  {item.title}
                </h3>
                <p
                  className={`${fontPoppins} pt-1 text-[13.5px] font-normal leading-[22px] text-[#5B6678]`}
                >
                  {item.description}
                </p>
                {item.note ? (
                  <p
                    className={`${fontPoppins} mt-auto pt-2 text-[11.5px] italic leading-[18.98px] text-[#9AA6C0]`}
                  >
                    {item.note}
                  </p>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
