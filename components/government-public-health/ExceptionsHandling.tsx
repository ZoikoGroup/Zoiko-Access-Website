import { fontPoppins } from "./fonts";
import { SectionBannerHeader } from "./ui";

const EXCEPTIONS = [
  {
    title: "Missing mandate",
    detail: "No activation; educational overview only.",
    owner: "Accountable review: Sponsor / legal",
  },
  {
    title: "Authority disputed or expired",
    detail: "Stop affected exchange; suppress positive claims.",
    owner: "Accountable review: Authority / legal",
  },
  {
    title: "Excessive data request",
    detail: "Reject out-of-scope request; no release.",
    owner: "Accountable review: Data steward",
  },
  {
    title: "Identity or representation mismatch",
    detail: "Do not merge or infer entitlement.",
    owner: "Accountable review: Source / steward",
  },
  {
    title: "Receipt but no clinical acceptance",
    detail: "Do not claim handoff complete.",
    owner: "Accountable review: Clinical providers",
  },
  {
    title: "Audit unavailable or integrity conflict",
    detail: "Contain affected exchange; reconcile under approved procedure.",
    owner: "Accountable review: Security / operator",
  },
  {
    title: "Program registry stale or conflict",
    detail: "Unknown; remove positive status and action links.",
    owner: "Accountable review: Program publication owner",
  },
  {
    title: "Provider or partner withdrawal",
    detail: "Suppress affected coverage; approved continuity review.",
    owner: "Accountable review: Program owner / provider",
  },
  {
    title: "Service outage",
    detail: "No false completion; approved continuity channels only.",
    owner: "Accountable review: Operator",
  },
  {
    title: "Evidence document withdrawn",
    detail: "Remove link, status and unsupported claim.",
    owner: "Accountable review: Document owner / content",
  },
  {
    title: "Inquiry route unavailable",
    detail: "Hide business CTA; show educational alternatives.",
    owner: "Accountable review: Partnerships / support",
  },
  {
    title: "Immediate care need",
    detail:
      "Direct to appropriate local emergency or clinical services; no triage.",
    owner: "Accountable review: Clinical services separately",
  },
] as const;

export default function ExceptionsHandling() {
  return (
    <section
      id="exceptions"
      className={`scroll-mt-24 bg-white py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SectionBannerHeader
          code="A13"
          eyebrow="Exceptions"
          title="When evidence or scope is uncertain."
          lead="Public copy explains the proposed response; no patient, incident or operational reporting interface is provided."
          imageSrc="/government-public-health/arch-exceptions.webp"
          imageAlt="Exception handling review"
        />

        <div className="mt-12 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {EXCEPTIONS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-[18px] border border-t-4 border-[#E3E8F1] bg-white p-[18px]"
            >
              <div>
                <h3 className="text-[15px] font-bold leading-[24.75px] text-[#243B73]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[22.27px] text-[#5B6678]">
                  {item.detail}
                </p>
              </div>
              <p className="mt-3 text-[12px] font-semibold leading-[19.8px] text-[#4267D5]">
                {item.owner}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
