import Image from "next/image";
import { fontPoppins } from "./fonts";
import { SheetHeader } from "./ui";

const PRINCIPLES = [
  {
    title: "Source authority",
    description:
      "The originating source retains authority over records it owns; the receiving service owns its decisions.",
    icon: "/technology-adoption/icon-principle-authority.svg",
  },
  {
    title: "Purpose-limited context",
    description:
      "Share only approved task context required for the permitted purpose.",
    icon: "/technology-adoption/icon-principle-purpose.svg",
  },
  {
    title: "Authorized exchange",
    description:
      "Verifiable actor, tenant, purpose, scope and permissions for each exchange.",
    icon: "/technology-adoption/icon-principle-exchange.svg",
  },
  {
    title: "Provenance",
    description:
      "Show which authorized source reported each event and what it establishes.",
    icon: "/technology-adoption/icon-principle-provenance.svg",
  },
  {
    title: "Versioned contracts",
    description:
      "Typed event semantics and changes; tested compatibility, migrations and recovery.",
    icon: "/technology-adoption/icon-principle-contracts.svg",
  },
  {
    title: "Explicit status",
    description:
      "Dispatch, receipt, clinical decision and scheduling stay independent.",
    icon: "/technology-adoption/icon-principle-status.svg",
  },
] as const;

export default function InteropPrinciples() {
  return (
    <section
      id="principles"
      className={`scroll-mt-28 bg-[#F6F9FC] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="04"
          badge="PRINCIPLES"
          title="Evaluate six interoperability principles."
          lead="Design principles for potential approved integrations, not a claim of validated standards or live connector support."
          imageSrc="/technology-adoption/circle-principles.webp"
          imageAlt="Evaluating interoperability design principles"
          imageSide="right"
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-[76px_minmax(0,1fr)] items-start gap-4 border border-[#E3E8F1] bg-white p-[18px]"
            >
              <div className="flex h-[84px] w-[76px] items-center justify-center bg-[linear-gradient(160deg,#4267D5_0%,#7657E8_100%)]">
                <Image
                  src={item.icon}
                  alt=""
                  width={26}
                  height={26}
                  className="h-[26px] w-[26px]"
                />
              </div>
              <div>
                <h3 className="text-[16px] font-bold leading-[26.4px] tracking-[-0.02em] text-[#243B73]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[22.27px] text-[#5B6678]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3.5 border border-dashed border-[#A86A12] bg-[#FFF5E2] px-5 py-4">
          <span className="text-[14px] font-bold leading-[23.1px] text-[#A86A12]">
            Public registry default:
          </span>
          <span className="text-[14px] leading-[23.1px] text-[#273444]">
            No exchange standard or connector is verified for public listing in
            this context.
          </span>
        </div>

        <div className="mt-4 flex items-start gap-2.5 pt-1">
          <Image
            src="/technology-adoption/icon-note-principles.svg"
            alt=""
            width={16}
            height={16}
            className="mt-1 h-4 w-4 shrink-0"
          />
          <p className="text-[13px] leading-[21.45px] text-[#5B6678]">
            A verified entry would need label, version, capability, scope,
            validation evidence, review date, owner and expiry.
          </p>
        </div>
      </div>
    </section>
  );
}
