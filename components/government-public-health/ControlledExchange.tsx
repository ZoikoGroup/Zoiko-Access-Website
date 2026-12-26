import Image from "next/image";
import { fontPoppins } from "./fonts";
import { SectionBannerHeader } from "./ui";

const OUTCOMES = [
  {
    title: "DENIED",
    subtitle: "No exchange",
    bg: "bg-[#FDECEB]",
    text: "text-[#B93A34]",
  },
  {
    title: "UNRESOLVED",
    subtitle: "Review / stop",
    bg: "bg-[#FFF5E2]",
    text: "text-[#A86A12]",
  },
  {
    title: "PERMITTED",
    subtitle: "Scoped release",
    bg: "bg-[#E7F6EF]",
    text: "text-[#1F7A5A]",
  },
] as const;

const RULES = [
  {
    title: "Decision",
    body: "No release when authority, purpose, role, source or scope is absent, stale, conflicting or denied.",
  },
  {
    title: "Audit",
    body: "Attributable evidence of decision/outcome; audit itself never authorizes release. No patient log from this page.",
  },
  {
    title: "Receipt",
    body: "Transport delivery ≠ operational receipt ≠ clinical acceptance; source-owned evidence required.",
  },
  {
    title: "Correction",
    body: "Reconcile with the authoritative source. Never silently merge identities or overwrite clinical action.",
  },
  {
    title: "Revoke / suspend",
    body: "Suppress affected claims and stop affected service per approved procedure; no implied automatic reversal.",
  },
] as const;

export default function ControlledExchange() {
  return (
    <section
      id="controlled-exchange"
      className={`scroll-mt-24 bg-[linear-gradient(180deg,#F7F5FF_0%,#FFFFFF_100%)] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SectionBannerHeader
          code="A07"
          eyebrow="Controlled exchange"
          title="A controlled exchange needs a decision and an audit trail."
          lead="This conceptual model illustrates requirements only. It does not represent a live interface."
          imageSrc="/government-public-health/arch-exchange.webp"
          imageAlt="Controlled data exchange model"
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,681px)_minmax(0,1fr)]">
          {/* Left flow diagram */}
          <div className="flex flex-col items-stretch">
            <div className="flex items-center gap-3 rounded-[16px] border border-[#E3E8F1] bg-white px-5 py-4">
              <Image
                src="/government-public-health/icon-flow-source.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
              <p className="text-[14px] leading-[23.1px] text-[#273444]">
                <span className="font-bold">Source institution </span>— source
                of record
              </p>
            </div>

            <div className="mx-auto h-4 w-[2px] bg-[#CBD3E2]" aria-hidden="true" />

            <div className="flex items-center gap-3 rounded-[16px] border border-[#E3E8F1] bg-white px-5 py-4">
              <Image
                src="/government-public-health/icon-flow-request.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
              <p className="text-[14px] leading-[23.1px] text-[#273444]">
                <span className="font-bold">Scoped request </span>— purpose,
                minimum fields, recipient
              </p>
            </div>

            <div className="mx-auto h-4 w-[2px] bg-[#CBD3E2]" aria-hidden="true" />

            <div className="flex items-center gap-3 rounded-[16px] bg-[linear-gradient(135deg,#4267D5_0%,#7657E8_100%)] px-5 py-4 text-white">
              <Image
                src="/government-public-health/icon-flow-decision.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
              <p className="text-[14px] leading-[23.1px] text-white">
                <span className="font-bold">Decision checkpoint </span>— verify
                lawful authority, scope, entitlement and freshness
              </p>
            </div>

            <div className="mx-auto h-4 w-[2px] bg-[#CBD3E2]" aria-hidden="true" />

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {OUTCOMES.map((item) => (
                <div
                  key={item.title}
                  className={`rounded-[14px] p-3.5 text-center ${item.bg}`}
                >
                  <p className={`text-[13px] font-semibold leading-[21.45px] ${item.text}`}>
                    {item.title}
                  </p>
                  <p className={`mt-1 text-[12px] font-medium leading-[19.8px] ${item.text}`}>
                    {item.subtitle}
                  </p>
                </div>
              ))}
            </div>

            <div className="mx-auto h-4 w-[2px] bg-[#CBD3E2]" aria-hidden="true" />

            <div className="flex items-center gap-3 rounded-[16px] border border-[#DDD4FD] bg-[#EEEAFE] px-5 py-4">
              <Image
                src="/government-public-health/icon-flow-audit.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
              <p className="text-[14px] leading-[23.1px] text-[#273444]">
                <span className="font-bold">Audit checkpoint </span>— record
                permitted, denied or failed event as applicable
              </p>
            </div>

            <div className="mx-auto h-4 w-[2px] bg-[#CBD3E2]" aria-hidden="true" />

            <div className="flex items-center gap-3 rounded-[16px] border border-[#E3E8F1] bg-white px-5 py-4">
              <Image
                src="/government-public-health/icon-flow-receiving.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
              <p className="text-[14px] leading-[23.1px] text-[#273444]">
                <span className="font-bold">Receiving institution </span>—
                permitted use only; reconcile receipt and status
              </p>
            </div>
          </div>

          {/* Right control rules card */}
          <div className="overflow-hidden rounded-[22px] border border-[#E3E8F1] bg-white">
            {RULES.map((rule, index) => (
              <div
                key={rule.title}
                className={`grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-[130px_minmax(0,1fr)] sm:gap-3.5 ${
                  index < RULES.length - 1 ? "border-b border-[#E3E8F1]" : ""
                }`}
              >
                <p className="text-[13.5px] font-bold leading-[22.27px] text-[#243B73]">
                  {rule.title}
                </p>
                <p className="text-[13.5px] leading-[22.27px] text-[#5B6678]">
                  {rule.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
