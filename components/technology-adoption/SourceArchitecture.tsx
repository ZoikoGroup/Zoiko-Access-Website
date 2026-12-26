import Image from "next/image";
import { fontPoppins } from "./fonts";
import { SheetHeader } from "./ui";

const LAYER_STACK = [
  {
    title: "Source EHR or service",
    subtitle: "Authoritative record and source facts",
    variant: "white" as const,
  },
  {
    title: "Approved coordination layer",
    subtitle: "Scoped exchange / event representation",
    variant: "gradient" as const,
  },
  {
    title: "Receiving team / system",
    subtitle: "Review and decide under own authority",
    variant: "white" as const,
  },
  {
    title: "Separate source scheduler",
    subtitle: "Appointment confirmation",
    variant: "amberDashed" as const,
  },
];

const RESPONSIBILITY_ROWS = [
  {
    role: "Source institution",
    detail:
      "Owns source record, identity matching rules, permitted outward context and clinical decisions within scope.",
  },
  {
    role: "Coordination layer",
    detail:
      "Intended to relay allowed task context and represent verified evidence. Processing, storage and retention require explicit contract and review.",
  },
  {
    role: "Receiving source",
    detail:
      "Owns operational recognition, clinical review, acceptance/decline and assigned activity.",
  },
  {
    role: "Scheduler",
    detail:
      "Independent authority for appointment confirmation, changes or cancellation.",
  },
  {
    role: "Public page",
    detail:
      "Static education and approved capability projection; no connection to clinical records or endpoints.",
  },
] as const;

export default function SourceArchitecture() {
  return (
    <section
      id="architecture"
      className={`scroll-mt-28 bg-[#F6F9FC] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="02"
          badge="ARCHITECTURE"
          title="Keep the clinical record and clinical decisions with their responsible sources."
          lead="In an approved integration, the coordination layer may relay permitted context for a defined task. It does not replace the source of record or make clinical decisions."
          imageSrc="/technology-adoption/circle-architecture.webp"
          imageAlt="Architecture and source ownership review"
          imageSide="right"
        />

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          {/* Left 4-card architectural stack */}
          <div className="space-y-3">
            {LAYER_STACK.map((layer) => {
              if (layer.variant === "gradient") {
                return (
                  <div
                    key={layer.title}
                    className="bg-[linear-gradient(90deg,#4267D5_0%,#7657E8_100%)] px-6 py-5 shadow-[0_10px_0_-2px_#E6EBF7]"
                  >
                    <p className="text-[15.5px] font-bold leading-[25.58px] text-white">
                      {layer.title}
                    </p>
                    <p className="mt-0.5 text-[13.5px] leading-[22.27px] text-[#EEF0FF]">
                      {layer.subtitle}
                    </p>
                  </div>
                );
              }

              if (layer.variant === "amberDashed") {
                return (
                  <div
                    key={layer.title}
                    className="border border-dashed border-[#243B73] bg-[#FFF5E2] px-6 py-5 shadow-[0_10px_0_-2px_#E6EBF7]"
                  >
                    <p className="text-[15.5px] font-bold leading-[25.58px] text-[#243B73]">
                      {layer.title}
                    </p>
                    <p className="mt-0.5 text-[13.5px] leading-[22.27px] text-[#5B6678]">
                      {layer.subtitle}
                    </p>
                  </div>
                );
              }

              return (
                <div
                  key={layer.title}
                  className="border border-[#243B73] bg-white px-6 py-5 shadow-[0_10px_0_-2px_#E6EBF7]"
                >
                  <p className="text-[15.5px] font-bold leading-[25.58px] text-[#243B73]">
                    {layer.title}
                  </p>
                  <p className="mt-0.5 text-[13.5px] leading-[22.27px] text-[#5B6678]">
                    {layer.subtitle}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right 5-row ownership matrix */}
          <div className="border-t border-[#243B73]">
            {RESPONSIBILITY_ROWS.map((row) => (
              <div
                key={row.role}
                className="grid grid-cols-1 gap-2 border-b border-[#E3E8F1] py-3.5 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-3.5"
              >
                <p className="text-[13.5px] font-bold leading-[22.27px] text-[#243B73]">
                  {row.role}
                </p>
                <p className="text-[13.5px] leading-[22.27px] text-[#5B6678]">
                  {row.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom footnote */}
        <div className="mt-6 flex items-start gap-2.5 pt-2">
          <Image
            src="/technology-adoption/icon-note-arch.svg"
            alt=""
            width={16}
            height={16}
            className="mt-1 h-4 w-4 shrink-0"
          />
          <p className="text-[13px] leading-[21.45px] text-[#5B6678]">
            Illustrative model, not a deployed connector map. No named EHR
            vendor, protocol, connector, global record, zero-storage assertion
            or certification is claimed.
          </p>
        </div>
      </div>
    </section>
  );
}
