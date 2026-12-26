import Image from "next/image";
import { fontPoppins } from "./fonts";
import {
  containerClass,
  FigureCard,
  SectionEyebrow,
  SectionHeading,
  SectionLead,
} from "./ui";

const PRIVACY_ITEMS = [
  {
    icon: "/discharge-transition-coordination/icon-t11-purpose.svg",
    title: "Purpose & scope",
    description:
      "Share only what the approved purpose needs in an authorized service. No form, upload or case detail here.",
  },
  {
    icon: "/discharge-transition-coordination/icon-t11-source.svg",
    title: "Source records",
    description:
      "Organizations remain accountable for their own records. No unified global medical record claimed.",
  },
  {
    icon: "/discharge-transition-coordination/icon-t11-patient.svg",
    title: "Patient",
    description:
      "No public status access, identity inference, discharge instruction, prescription or eligibility decision.",
  },
  {
    icon: "/discharge-transition-coordination/icon-t11-caregiver.svg",
    title: "Caregiver",
    description:
      "Requires verified delegation appropriate to scope; no access due to relationship.",
  },
  {
    icon: "/discharge-transition-coordination/icon-t11-guardian.svg",
    title: "Guardian / representative",
    description:
      "Different authority basis, verified by the responsible source.",
  },
  {
    icon: "/discharge-transition-coordination/icon-t11-residency.svg",
    title: "Retention / residency",
    description:
      "Local rules and data roles require review; locale does not determine residency.",
  },
  {
    icon: "/discharge-transition-coordination/icon-t11-comms.svg",
    title: "Communications",
    description:
      "Real updates only to verified recipients, for authorized purposes, through approved channels.",
  },
  {
    icon: "/discharge-transition-coordination/icon-t11-inquiry.svg",
    title: "Institutional inquiry",
    description:
      "Separate business purpose; patient or medical information prohibited.",
  },
] as const;

export default function PrivacyDelegation() {
  return (
    <section
      id="privacy"
      className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]"
    >
      <div
        className={`${containerClass} grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,470fr)_minmax(0,787fr)] lg:gap-14`}
      >
        <FigureCard
          src="/discharge-transition-coordination/t11-privacy-delegation.webp"
          alt="Purpose-limited sharing"
          caption="Purpose-limited sharing"
        />

        <div className="flex flex-col items-start">
          <SectionEyebrow>T11 · PRIVACY &amp; DELEGATION</SectionEyebrow>
          <SectionHeading>Share only within an approved purpose.</SectionHeading>
          <SectionLead>
            Participating organizations retain responsibility for their own
            records and permissions. A patient, caregiver or guardian may
            participate only in the ways their approved local process allows.
          </SectionLead>

          <div className="mt-8 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
            {PRIVACY_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-[14px] border border-[#E3E8F1] bg-white p-4"
              >
                <div className="flex items-center gap-2">
                  <Image
                    src={item.icon}
                    alt=""
                    width={17}
                    height={17}
                    aria-hidden="true"
                  />
                  <h3
                    className={`${fontPoppins} text-[14.5px] font-bold leading-[23.92px] text-[#243B73]`}
                  >
                    {item.title}
                  </h3>
                </div>
                <p
                  className={`${fontPoppins} pt-1.5 text-[13.5px] font-normal leading-[22.27px] text-[#5B6678]`}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 w-full rounded-[16px] border-[1.6px] border-[#A86A12] bg-[#FFF5E2] px-5 py-[18px]">
            <p
              className={`${fontPoppins} pb-1 text-[12px] font-bold uppercase leading-[19.8px] tracking-[0.12em] text-[#A86A12]`}
            >
              NOTICE
            </p>
            <p
              className={`${fontPoppins} text-[14px] font-normal leading-[23.1px] text-[#273444]`}
            >
              Please do not provide names, medical details, medication
              instructions, appointments, discharge records, identifiers or
              attachments on this public page or through an institutional
              business inquiry.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
