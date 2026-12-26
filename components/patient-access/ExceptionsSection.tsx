import Image from "next/image";
import { fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

const EXCEPTIONS = [
  {
    title: "Scheduling system offline",
    description:
      "Current source state not available; no guessed capacity or confirmation.",
    owner: "Owner: Facility / source operations",
    icon: "/patient-access/icon-exc-offline.svg",
    badgeBg: "bg-[#FDECEB]",
  },
  {
    title: "Offer withdrawn",
    description:
      "Previously offered time no longer offered; not a cancellation of another booking.",
    owner: "Owner: Responsible scheduler",
    icon: "/patient-access/icon-exc-withdrawn.svg",
    badgeBg: "bg-[#FFF5E2]",
  },
  {
    title: "Duplicate request",
    description: "Repeat evidence cannot create two bookings.",
    owner: "Owner: Integration owner and source scheduler",
    icon: "/patient-access/icon-exc-duplicate.svg",
    badgeBg: "bg-[#FFF5E2]",
  },
  {
    title: "Identity mismatch",
    description: "No silent merge; identity and permission unresolved.",
    owner: "Owner: Authorized identity / source owner",
    icon: "/patient-access/icon-exc-mismatch.svg",
    badgeBg: "bg-[#FDECEB]",
  },
  {
    title: "Missing referral",
    description:
      "Request dependency not satisfied or verified; no acceptance assumed.",
    owner: "Owner: Receiving facility / referral owner",
    icon: "/patient-access/icon-exc-referral.svg",
    badgeBg: "bg-[#FFF5E2]",
  },
  {
    title: "Out-of-hours change",
    description: "Handled under actual local rules; no response-time promise.",
    owner: "Owner: Responsible facility service",
    icon: "/patient-access/icon-exc-hours.svg",
    badgeBg: "bg-[#EEF2FA]",
  },
  {
    title: "Stale availability / status",
    description:
      "Last known evidence may be expired; show as currently unverified.",
    owner: "Owner: Authoritative scheduling source",
    icon: "/patient-access/icon-exc-stale.svg",
    badgeBg: "bg-[#FFF5E2]",
  },
  {
    title: "Conflicting events",
    description: "Competing versions do not establish a reliable outcome.",
    owner: "Owner: Domain / technical reconciliation owner",
    icon: "/patient-access/icon-exc-conflict.svg",
    badgeBg: "bg-[#FFF5E2]",
  },
  {
    title: "Late or replayed event",
    description:
      "Older evidence cannot replace a current decision because it arrived later.",
    owner: "Owner: Source and approved event owner",
    icon: "/patient-access/icon-exc-late.svg",
    badgeBg: "bg-[#EEF2FA]",
  },
  {
    title: "No contact route / outage",
    description:
      "Continue reading; no unverifiable lead capture or help promise.",
    owner: "Owner: Partnerships / support route owner",
    icon: "/patient-access/icon-exc-outage.svg",
    badgeBg: "bg-[#EEF2FA]",
  },
] as const;

export default function ExceptionsSection() {
  return (
    <section id="exceptions" className="scroll-mt-24">
      <NumberedSectionHeader
        number="08"
        eyebrow="Exceptions"
        title="When the scheduling path is uncertain."
        lead="A missing source response, withdrawn offer or inconsistent record does not establish an appointment. Any resolution belongs to the accountable service and its approved process."
      />

      <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
        {EXCEPTIONS.map((item) => (
          <div
            key={item.title}
            className="grid grid-cols-[36px_minmax(0,1fr)] items-start gap-3.5 rounded-[16px] border border-[#E3E8F1] bg-white px-[18px] py-4"
          >
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-[11px] ${item.badgeBg}`}
            >
              <Image
                src={item.icon}
                alt=""
                width={17}
                height={17}
                aria-hidden="true"
              />
            </div>

            <div>
              <h3
                className={`${fontPoppins} text-[15px] font-bold leading-[22px] text-[#243B73]`}
              >
                {item.title}
              </h3>
              <p
                className={`${fontPoppins} pt-1 text-[13px] font-normal leading-[20.8px] text-[#5B6678]`}
              >
                {item.description}
              </p>
              <p
                className={`${fontPoppins} pt-1.5 text-[12px] font-semibold leading-[18px] text-[#243B73]`}
              >
                {item.owner}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-start gap-3.5 rounded-[18px] bg-[#243B73] px-[22px] py-[18px] text-white">
        <Image
          src="/patient-access/icon-exc-rule.svg"
          alt=""
          width={20}
          height={20}
          aria-hidden="true"
          className="mt-0.5 shrink-0"
        />
        <p className={`${fontPoppins} text-[13.5px] leading-[22px]`}>
          <strong className="font-bold">Exception rule.</strong>{" "}
          <span className="font-normal text-[#DCE3FA]">
            No automatic recovery action in public UI. For care or urgent needs
            use appropriate local services, not this information page.
          </span>
        </p>
      </div>
    </section>
  );
}
