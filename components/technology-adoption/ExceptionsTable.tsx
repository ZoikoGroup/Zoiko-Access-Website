import Image from "next/image";
import { fontPoppins } from "./fonts";
import { SheetHeader } from "./ui";

const EXCEPTION_ROWS = [
  {
    exception: "Unauthorized request",
    response: "Deny under policy; record permitted audit evidence; no dispatch.",
    owner: "Security / service owner",
  },
  {
    exception: "Mapping mismatch",
    response: "Hold unresolved; never guess identity or destination.",
    owner: "IT / source owner",
  },
  {
    exception: "Stale evidence",
    response: "Label unconfirmed; reconcile with source.",
    owner: "Source operations",
  },
  {
    exception: "Duplicate / replay",
    response: "Validate scoped idempotency and version.",
    owner: "Integration owner",
  },
  {
    exception: "Revocation",
    response: "Enforce withdrawal; handle in-flight requests per policy.",
    owner: "Security / authorized source",
  },
  {
    exception: "Outage",
    response: "Fail closed; approved contingency; no availability claim.",
    owner: "Operations / IT",
  },
  {
    exception: "Wrong tenant",
    response: "Deny and contain cross-tenant access attempt; investigate.",
    owner: "Security / tenant owner",
  },
  {
    exception: "Conflicting / late event",
    response: "Reconcile scope and correction; no automatic promotion.",
    owner: "Source / IT",
  },
  {
    exception: "Unverified dependency",
    response: "Suppress capability or contact; keep safe education.",
    owner: "Product / governance",
  },
  {
    exception: "Release incident",
    response: "Disable affected capability, preserve evidence, reconcile state.",
    owner: "Release / clinical / Security",
  },
  {
    exception: "Expired contract / approval",
    response: "Stop unsupported claims and new scoped activity.",
    owner: "Legal / Operations",
  },
] as const;

export default function ExceptionsTable() {
  return (
    <section
      id="exceptions"
      className={`scroll-mt-28 bg-[#F6F9FC] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="10"
          badge="EXCEPTIONS"
          title="Evaluate what should happen when a connection cannot be trusted."
          lead="Proposed response principles for an approved integration. The public page does not execute any retry, revocation, rollback or operational action."
          imageSrc="/technology-adoption/circle-exceptions.webp"
          imageAlt="Exception and fail-closed controls"
          imageSide="right"
        />

        <div className="mt-12 overflow-x-auto border border-[#243B73] bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-[#243B73] text-white">
                <th className="w-[24.5%] border-b border-[#E3E8F1] px-[18px] py-3.5 text-[11.5px] font-semibold uppercase leading-[18.98px] tracking-[0.12em]">
                  Exception
                </th>
                <th className="w-[52%] border-b border-[#E3E8F1] px-[18px] py-3.5 text-[11.5px] font-semibold uppercase leading-[18.98px] tracking-[0.12em]">
                  Required conceptual response
                </th>
                <th className="w-[23.5%] border-b border-[#E3E8F1] px-[18px] py-3.5 text-[11.5px] font-semibold uppercase leading-[18.98px] tracking-[0.12em]">
                  Accountable owner
                </th>
              </tr>
            </thead>
            <tbody>
              {EXCEPTION_ROWS.map((row, index) => (
                <tr
                  key={row.exception}
                  className={index % 2 === 1 ? "bg-[#FAFBFE]" : "bg-white"}
                >
                  <td className="border-b border-[#E3E8F1] px-[18px] py-3.5 text-[14px] font-semibold leading-[23.1px] text-[#243B73]">
                    {row.exception}
                  </td>
                  <td className="border-b border-[#E3E8F1] px-[18px] py-3.5 text-[14px] leading-[23.1px] text-[#273444]">
                    {row.response}
                  </td>
                  <td className="border-b border-[#E3E8F1] px-[18px] py-3.5 text-[13px] font-medium leading-[21.45px] text-[#7657E8]">
                    {row.owner}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex items-start gap-3 border border-[#243B73] bg-white px-5 py-4 shadow-[6px_6px_0_0_#DCD3FC]">
          <Image
            src="/technology-adoption/icon-rollback-limit.svg"
            alt=""
            width={20}
            height={20}
            className="mt-0.5 h-5 w-5 shrink-0"
          />
          <p className="text-[14px] leading-[23.1px] text-[#273444]">
            <span className="font-bold text-[#243B73]">Rollback limit. </span>
            Rollback means approved technical containment and recovery — not
            automatic reversal of clinical decisions, delivered messages or
            source records.
          </p>
        </div>
      </div>
    </section>
  );
}
