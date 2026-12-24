import Image from "next/image";
import Link from "next/link";
import type { WorkflowDetail } from "./data";

interface Props {
  workflow: WorkflowDetail;
  altBg?: boolean;
  reverse?: boolean;
}

export default function WorkflowDetailSection({
  workflow,
  altBg = false,
  reverse = false,
}: Props) {
  return (
    <section
      id={workflow.id}
      className={`w-full py-[72px] md:py-[88px] ${
        altBg ? "bg-[#F6F9FC]" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-6">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start ${
            reverse ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* Text & Steps Column */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-3">
              <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
              <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
                Workflow example
              </span>
            </div>

            {/* Title with Icon */}
            <div className="flex items-center gap-3.5 mb-3.5">
              <span className="w-[44px] h-[44px] rounded-[12px] bg-[#E8EEFC] flex items-center justify-center shrink-0">
                <Image
                  src={workflow.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px]"
                />
              </span>
              <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73]">
                {workflow.title}
              </h2>
            </div>

            <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678] mb-7 max-w-[680px]">
              {workflow.subtitle}
            </p>

            {/* 6 Steps Single Vertical Stack (matching Figma) */}
            <div className="flex flex-col gap-3 mb-5">
              {workflow.steps.map((step) => (
                <div
                  key={step.title}
                  className="bg-white border border-[#E3E8F1] rounded-[12px] px-[18px] py-[16px] flex items-start gap-3 shadow-[0px_4px_14px_-10px_rgba(36,59,115,0.08)]"
                >
                  <span className="w-[26px] h-[26px] rounded-full bg-[#EEEAFE] shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-[14.5px] font-bold leading-[23.2px] text-[#243B73]">
                      {step.title}
                    </h3>
                    <p className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678]">
                      {step.description}
                    </p>
                    <span className="mt-1 text-[12px] font-medium leading-[19.2px] text-[#4267D5]">
                      {step.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Boundary Note (plain inline matching Figma) */}
            <div className="flex items-start gap-2 pt-1">
              <Image
                src="/healthcare-coordination-workflows/icons/detail-note-icon.svg"
                alt=""
                width={15}
                height={15}
                className="w-[15px] h-[15px] mt-[3px] shrink-0 opacity-70"
              />
              <p className="text-[13px] leading-[20.8px] text-[#5B6678]">
                <strong className="font-bold text-[#243B73]">Boundary.</strong>{" "}
                {workflow.boundary}
              </p>
            </div>
          </div>

          {/* Right/Left Separate Photo + Synthetic Example Card (matching Figma) */}
          <div className="lg:col-span-5 flex flex-col lg:self-center">
            {/* Separate Rounded Image */}
            <div className="relative h-[220px] w-full rounded-[16px] overflow-hidden bg-[#EEF2F7] mb-5 shadow-[0px_14px_30px_-14px_rgba(36,59,115,0.16)]">
              <Image
                src={workflow.image}
                alt={workflow.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>

            {/* Separate White Synthetic Card (exact Figma header/body/footer bands) */}
            <div className="bg-white border border-[#E3E8F1] rounded-[16px] overflow-hidden shadow-[0px_14px_34px_-18px_rgba(36,59,115,0.14)]">
              {/* Header Band (#F6F9FC) */}
              <div className="bg-[#F6F9FC] border-b border-[#E3E8F1] px-[20px] py-[16px] flex items-center justify-between gap-[12px]">
                <h3 className="text-[14px] font-bold leading-[22.4px] text-[#243B73] max-w-[263px]">
                  {workflow.cardTitle}
                </h3>
                <span className="inline-flex items-center gap-1.5 bg-[#FFF6E5] border border-[#F3DDB0] text-[#B7791F] text-[12px] font-semibold px-[10px] py-[3px] rounded-full shrink-0">
                  <Image
                    src="/healthcare-coordination-workflows/icons/detail-badge-icon.svg"
                    alt=""
                    width={13}
                    height={13}
                    className="w-[13px] h-[13px]"
                  />
                  Illustrative
                </span>
              </div>

              {/* Definition List Body */}
              <div className="px-[20px] pt-[6px] pb-[10px] divide-y divide-[#E3E8F1]">
                {workflow.rows.map((row) => (
                  <div
                    key={row.label}
                    className="py-[11px] grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-3 items-start"
                  >
                    <span className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678] max-w-[150px]">
                      {row.label}
                    </span>
                    <span className="text-[13.5px] font-medium leading-[21.6px] text-[#273444] max-w-[216px]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Footer Band (#F6F9FC) */}
              <div className="bg-[#F6F9FC] border-t border-[#E3E8F1] px-[20px] py-[12px] flex items-start gap-2 text-[12px] leading-[19.2px] text-[#5B6678]">
                <Image
                  src="/healthcare-coordination-workflows/icons/detail-chip-icon.svg"
                  alt=""
                  width={14}
                  height={14}
                  className="w-[14px] h-[14px] mt-[2px] shrink-0"
                />
                <span>
                  Synthetic example — no patient identifier, live record or
                  <br className="hidden xl:inline" /> action control.
                </span>
              </div>
            </div>

            {/* Anchor Links BELOW the white card (stacked as in Figma) */}
            <div className="mt-4 flex flex-col items-start gap-2.5 px-1">
              {workflow.extraLink && (
                <Link
                  href={workflow.extraLink.href}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold leading-[21.6px] text-[#4267D5] hover:underline"
                >
                  <Image
                    src="/healthcare-coordination-workflows/icons/detail-check.svg"
                    alt=""
                    width={15}
                    height={15}
                    className="w-[15px] h-[15px]"
                  />
                  {workflow.extraLink.label}
                </Link>
              )}
              <Link
                href="#workflow-explorer"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold leading-[21.6px] text-[#4267D5] hover:underline"
              >
                <Image
                  src="/healthcare-coordination-workflows/icons/detail-check.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="w-[15px] h-[15px]"
                />
                Back to workflow examples
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
