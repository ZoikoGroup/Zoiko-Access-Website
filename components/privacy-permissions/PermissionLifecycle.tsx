import Image from "next/image";
import { GRADIENT_TEXT_LIGHT, PillEyebrow } from "./shared";

const STEPS = [
  {
    icon: "/privacy-permissions/icons/life-1.svg",
    title: "Grant",
    body: "A defined authority and scope are recorded by an authorized service.",
    note: "Verified identity, resource, purpose and effective date.",
    isRevoke: false,
  },
  {
    icon: "/privacy-permissions/icons/life-2.svg",
    title: "Review",
    body: "Reassess when circumstances or scope change.",
    note: "Current source decision and evidence.",
    isRevoke: false,
  },
  {
    icon: "/privacy-permissions/icons/life-3.svg",
    title: "Limit",
    body: "Narrow permissible actions, resources or duration.",
    note: "Explicit source-owned amended scope.",
    isRevoke: false,
  },
  {
    icon: "/privacy-permissions/icons/life-4.svg",
    title: "Expire",
    body: "A time-bound permission ends when its validity ends.",
    note: "Validity rule and current source state.",
    isRevoke: false,
  },
  {
    icon: "/privacy-permissions/icons/life-5.svg",
    title: "Revoke",
    body: "A granted permission may be withdrawn through an approved route.",
    note: "Past disclosure is not automatically undone.",
    isRevoke: true,
  },
];

export default function PermissionLifecycle() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[704px_1fr] gap-[20px] lg:gap-[60px] items-end">
          <div>
            <PillEyebrow>Lifecycle</PillEyebrow>
            <h2 className="mt-[16px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#16245A]">
              Permissions can{" "}
              <span style={GRADIENT_TEXT_LIGHT}>change or end</span>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[17.5px] leading-[28px] text-[#5B6678] lg:pb-[6px]">
            A conceptual lifecycle. No permission is granted, changed or removed
            by this page.
          </p>
        </div>

        <div className="relative mt-[44px] pt-[20px]">
          <Image
            src="/privacy-permissions/icons/life-line.svg"
            alt=""
            width={1340}
            height={60}
            unoptimized
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute left-0 top-[50px] w-full h-[60px] object-contain"
          />

          <ol className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[28px] lg:gap-[16px]">
            {STEPS.map((step) => (
              <li
                key={step.title}
                className="flex flex-col items-center text-center"
              >
                <div
                  className="flex h-[84px] w-[84px] items-center justify-center rounded-full"
                  style={{
                    background: step.isRevoke
                      ? "linear-gradient(135deg, rgba(232, 115, 91, 1) 0%, rgba(232, 108, 180, 1) 100%)"
                      : "linear-gradient(135deg, rgba(118, 87, 232, 1) 0%, rgba(66, 103, 213, 1) 100%)",
                    boxShadow: step.isRevoke
                      ? "0px 16px 30px 0px rgba(232, 115, 91, 0.3), 0px 0px 0px 10px rgba(232, 115, 91, 0.12)"
                      : "0px 16px 30px 0px rgba(118, 87, 232, 0.3), 0px 0px 0px 10px rgba(118, 87, 232, 0.12)",
                  }}
                >
                  <Image
                    src={step.icon}
                    alt=""
                    width={30}
                    height={30}
                    unoptimized
                    className="h-[30px] w-[30px]"
                  />
                </div>
                <h3 className="mt-[28px] font-[family-name:var(--font-poppins)] text-[19px] font-semibold leading-[29px] text-[#16245A]">
                  {step.title}
                </h3>
                <p className="mt-[6px] text-[14px] leading-[22.4px] text-[#273444]">
                  {step.body}
                </p>
                <p className="mt-[8px] text-[12.5px] leading-[20px] text-[#5B6678]">
                  {step.note}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-[28px] flex flex-col lg:flex-row lg:items-center gap-[14px] lg:gap-[20px] rounded-[26px] border border-[#F3C2B6] bg-[#FFF1EE] px-[24px] sm:px-[28px] py-[24px]">
          <p className="lg:w-[288px] shrink-0 whitespace-nowrap font-[family-name:var(--font-poppins)] text-[24px] sm:text-[26px] font-bold leading-[38.4px] text-[#C2412D]">
            Revocation ≠ Deletion
          </p>
          <div className="min-w-0 flex-1">
            <p className="pb-[4px] text-[12px] font-bold uppercase tracking-[0.06em] leading-[19.2px] text-[#7E2A1D]">
              Revocation is not deletion
            </p>
            <p className="text-[16px] leading-[25.6px] text-[#7E2A1D]">
              Ending future access doesn’t automatically erase prior
              information, revoke other valid bases or reverse clinical
              decisions.
              <br className="hidden xl:inline" /> Suspended, conflicting,
              expired or unverified permissions are never treated as active.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
