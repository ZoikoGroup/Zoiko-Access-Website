import Image from "next/image";
import { StatusDotPill } from "./shared";

export default function StandardsRegistryTested() {
  return (
    <section className="w-full bg-white py-[16px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="flex flex-col items-center rounded-[32px] border-[1.6px] border-dashed border-[#CDD5E6] bg-[#FAFBFD] px-[24px] py-[44px] text-center">
          <span className="flex h-[72px] w-[72px] items-center justify-center rounded-[24px] bg-white shadow-[0px_10px_24px_0px_rgba(22,33,62,0.06)]">
            <Image
              src="/healthcare-api-interoperability-principles/icons/registry-icon.svg"
              alt=""
              width={34}
              height={34}
              unoptimized
              className="h-[34px] w-[34px]"
            />
          </span>
          <h3 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[22px] font-semibold text-[#16213E]">
            Standards registry
          </h3>
          <p className="mt-[8px] max-w-[620px] text-[15px] leading-[24px] text-[#4C5672]">
            No endorsed standards are published yet. FHIR, HL7, DICOM or any
            version will be listed only when explicitly documented and approved.
          </p>
          <div className="mt-[14px]">
            <StatusDotPill label="Registry empty" />
          </div>
        </div>
      </div>
    </section>
  );
}
