import Image from "next/image";
import Link from "next/link";
import { SERVE_CARDS } from "./data";

const TITLE_LINES: Record<string, string[]> = {
  "Hospital & clinic networks": ["Hospital & clinic networks"],
  "Operations & care coordination teams": [
    "Operations & care coordination",
    "teams",
  ],
  "Technology, privacy & governance teams": [
    "Technology, privacy &",
    "governance teams",
  ],
};

const DESC_LINES: Record<string, string[]> = {
  "Hospital & clinic networks": [
    "Understand how multiple sites could",
    "coordinate authorized service information",
    "and handoffs while retaining local control.",
  ],
  "Operations & care coordination teams": [
    "See how requests, acknowledgment,",
    "decisions and next actions differ.",
  ],
  "Technology, privacy & governance teams": [
    "Review the role of source systems,",
    "permissions, evidence and approval.",
  ],
};

export default function WhoItServesSection() {
  return (
    <section className="w-full bg-[#F6F9FC] py-[72px] md:py-[88px]">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="max-w-[680px] mb-11">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Who it serves
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            Built around the teams
            <br />
            responsible for each step.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678] xl:whitespace-nowrap">
            Different institutions have different obligations. Explore the
            coordination approach
            <br className="hidden lg:inline" /> that may be relevant to your
            team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVE_CARDS.map((card) => {
            const tLines = TITLE_LINES[card.title] ?? [card.title];
            const dLines = DESC_LINES[card.title] ?? [card.description];
            return (
              <div
                key={card.title}
                className="group bg-white border border-[#E3E8F1] rounded-[16px] overflow-hidden flex flex-col hover:border-[#C8D3F2] shadow-[0px_8px_24px_-16px_rgba(36,59,115,0.1)] hover:shadow-[0px_14px_30px_-14px_rgba(36,59,115,0.16)] transition-all"
              >
                <div className="relative h-[190px] w-full overflow-hidden bg-[#EEF2F7]">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>

                <div className="p-[24px] flex flex-col flex-1">
                  <div className="flex items-start gap-2.5 mb-2.5">
                    <Image
                      src={card.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="w-[20px] h-[20px] mt-[2px] shrink-0"
                    />
                    <h3 className="text-[18px] font-semibold leading-[24.3px] tracking-[-0.02em] text-[#243B73]">
                      {tLines.map((line, i) => (
                        <span key={line}>
                          {line}
                          {i < tLines.length - 1 && (
                            <br className="hidden lg:inline" />
                          )}
                          {i < tLines.length - 1 && " "}
                        </span>
                      ))}
                    </h3>
                  </div>

                  <p className="text-[14px] font-normal leading-[22.4px] text-[#5B6678] mb-5 flex-1">
                    {dLines.map((line, i) => (
                      <span key={line}>
                        {line}
                        {i < dLines.length - 1 && (
                          <br className="hidden lg:inline" />
                        )}
                        {i < dLines.length - 1 && " "}
                      </span>
                    ))}
                  </p>

                  <Link
                    href={card.href}
                    className="inline-flex self-start items-center gap-2 bg-[#4267D5] hover:bg-[#3658be] transition-colors text-white text-[13px] font-semibold leading-[13px] px-[16px] py-[11px] rounded-[8px]"
                  >
                    {card.cta}
                    <Image
                      src="/institutional-coordination/icons/arrow-right-sm.svg"
                      alt=""
                      width={14}
                      height={14}
                      className="w-[14px] h-[14px]"
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
