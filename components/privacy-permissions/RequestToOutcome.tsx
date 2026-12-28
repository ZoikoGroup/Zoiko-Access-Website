import Image from "next/image";
import { DARK_RADIAL_SECTION, GRADIENT_TEXT_DARK, PillEyebrow } from "./shared";

const SEQUENCE_ITEMS = [
  {
    title: "Sent",
    body: "Transport or dispatch evidence only; not delivery or approval.",
    conflict: false,
  },
  {
    title: "Received",
    body: "Receiving source acknowledgment; not permission or clinical decision.",
    conflict: false,
  },
  {
    title: "Verified",
    body: "Required checks completed in defined scope; not automatically actioned.",
    conflict: false,
  },
  {
    title: "Authorized / declined",
    body: "An explicit responsible decision; not assumed from receipt.",
    conflict: false,
  },
  {
    title: "Actioned",
    body: "Specific source-confirmed action evidence; no automatic clinical outcome.",
    conflict: false,
  },
  {
    title: "Unknown / conflict",
    body: "No positive claim; reconcile with the authoritative source.",
    conflict: true,
  },
];

export default function RequestToOutcome() {
  return (
    <section className="w-full py-[50px]" style={DARK_RADIAL_SECTION}>
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[704px_1fr] gap-[20px] lg:gap-[60px] items-end">
          <div>
            <PillEyebrow dark>Requests &amp; decisions</PillEyebrow>
            <h2 className="mt-[16px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
              A request is{" "}
              <span style={GRADIENT_TEXT_DARK}>not an approval</span>
            </h2>
          </div>
          <p className="max-w-[576px] lg:justify-self-end text-[16px] lg:text-[17.5px] leading-[28px] text-[#B7C1DE] lg:pb-[6px]">
            A conceptual sequence showing how an authorized service should
            <br className="hidden xl:inline" /> separate requests from
            decisions. No actual request can be created
            <br className="hidden xl:inline" /> here.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-[28px] items-start">
          <div className="rounded-[28px] border border-[#C9BDFB]/20 bg-white/[0.04] p-[18px] sm:p-[24px]">
            <Image
              src="/privacy-permissions/icons/req-diagram.svg"
              alt="Conceptual flow showing Verified actor, Scoped request, Policy and entitlement decision branching to Denied, Unresolved, or Permitted leading to Responsible source decision and Recorded outcome"
              width={738}
              height={646}
              unoptimized
              className="w-full h-auto"
            />
          </div>

          <ul className="flex flex-col gap-[10px]">
            {SEQUENCE_ITEMS.map((item) => (
              <li
                key={item.title}
                className="relative rounded-[18px] border border-[#C9BDFB]/[0.18] bg-white/[0.05] pr-[16px] py-[14px] pl-[38.8px]"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-[16px] top-[21px] h-[10px] w-[10px] rounded-[5px] ${
                    item.conflict ? "bg-[#FFB4A6]" : "bg-[#C9BDFB]"
                  }`}
                  style={{
                    boxShadow: item.conflict
                      ? "0px 0px 12px 0px rgba(232, 115, 91, 1)"
                      : "0px 0px 12px 0px rgba(118, 87, 232, 1)",
                  }}
                />
                <h3 className="font-[family-name:var(--font-poppins)] text-[15px] font-semibold leading-[22.5px] text-white">
                  {item.title}
                </h3>
                <p
                  className={`mt-[4px] text-[13.5px] leading-[21px] tracking-[-0.005em] text-[#C9D2EA] ${
                    item.title === "Verified" ? "xl:whitespace-nowrap" : ""
                  }`}
                >
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
