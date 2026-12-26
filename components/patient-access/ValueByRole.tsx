import Image from "next/image";
import { fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

export default function ValueByRole() {
  return (
    <section id="value-by-role" className={`scroll-mt-24 ${fontPoppins}`}>
      <NumberedSectionHeader
        number="11"
        eyebrow="Value by role"
        title="A clearer role for each participating team."
        lead="These are intended benefits of a responsibly designed coordination model, not measured clinical or operational results."
      />

      <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-6">
        <div className="relative flex min-h-[240px] flex-col justify-end overflow-hidden rounded-[22px] border border-[#E3E8F1] lg:col-span-2">
          <Image
            src="/patient-access/value-access-teams.webp"
            alt="Hospital access coordination team"
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,33,68,0.12) 0%, rgba(20,33,68,0.86) 100%)",
            }}
          />
          <div className="relative z-10 p-6">
            <h3 className="text-[16px] font-bold text-white">Access teams</h3>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#E6ECFA]">
              Understand where approved requests are intended to reach and who
              owns follow-up.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[22px] border border-[#E3E8F1] bg-white p-6 shadow-[0_8px_22px_rgba(36,59,115,0.03)] lg:col-span-2">
          <Image
            src="/patient-access/icon-val-schedulers.svg"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10"
          />
          <div className="mt-6">
            <h3 className="text-[16px] font-bold text-[#243B73]">
              Clinic schedulers
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4E5D7C]">
              Keep the booking decision in the source and make request meaning
              clearer.
            </p>
          </div>
        </div>

        <div
          className="flex flex-col justify-between rounded-[22px] border border-[#DFD8F6] p-6 lg:col-span-2"
          style={{
            background: "linear-gradient(155deg, #F7F3FF 0%, #EEF2FD 100%)",
          }}
        >
          <Image
            src="/patient-access/icon-val-clinicians.svg"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10"
          />
          <div className="mt-6">
            <h3 className="text-[16px] font-bold text-[#243B73]">Clinicians</h3>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4E5D7C]">
              Understand the separation of administrative status from clinical
              need and urgency.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[22px] border border-[#E3E8F1] bg-white p-6 shadow-[0_8px_22px_rgba(36,59,115,0.03)] lg:col-span-3">
          <Image
            src="/patient-access/icon-val-patients.svg"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10"
          />
          <div className="mt-6">
            <h3 className="text-[16px] font-bold text-[#243B73]">
              Patients and caregivers
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4E5D7C]">
              Understand why a request is not confirmation and where authorized
              communication belongs.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[22px] border border-[#243B73] bg-[#243B73] p-6 text-white lg:col-span-3">
          <Image
            src="/patient-access/icon-val-it.svg"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10"
          />
          <div className="mt-6">
            <h3 className="text-[16px] font-bold text-white">
              IT / operations
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#CBD6F4]">
              Evaluate event meaning, partner scope, version, duplicates and
              failure recovery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
