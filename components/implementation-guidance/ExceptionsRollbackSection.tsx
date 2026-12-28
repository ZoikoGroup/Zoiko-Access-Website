import Image from "next/image";
import { MARKER_UNDERLINE, SectionCodeBadge } from "./shared";

const EXCEPTIONS = [
  {
    title: "Invalid request or scope",
    body: "Stop the affected action; show the permitted next step; review authorization with the owner.",
  },
  {
    title: "Repeated or duplicate event",
    body: "Approved correlation/idempotency; no duplicate next action; reconcile.",
  },
  {
    title: "Transient transport failure",
    body: "Bounded approved retry; no false delivery or completion claim.",
  },
  {
    title: "Source unavailable / timeout",
    body: "Unknown until the source confirms; manual route only if approved.",
  },
  {
    title: "Ambiguous identity / conflict",
    body: "Stop automatic processing; escalate to the responsible source or receiver.",
  },
  {
    title: "Corrected or withdrawn information",
    body: "Preserve lineage, send approved correction and re-review affected decisions.",
  },
  {
    title: "Release defect",
    body: "Suspend affected scope, assess responsibilities, follow approved rollback and communicate.",
  },
  {
    title: "Rollback",
    body: "Restore authorized configuration if safe — it doesn’t erase records, reverse care or remove audit duties.",
  },
  {
    title: "Exit or scope expiry",
    body: "Revoke access where applicable, stop transfer, preserve evidence and reconcile obligations.",
  },
];

export default function ExceptionsRollbackSection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[640px_1fr] gap-[20px] lg:gap-[60px] items-end">
          <div>
            <SectionCodeBadge code="A14" label="Exceptions & rollback" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              Keep uncertainty visible and <br className="hidden sm:inline" />
              <span style={MARKER_UNDERLINE}>recover with owners</span>
            </h2>
          </div>
          <p className="max-w-[560px] lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            Failures are reconciled with the accountable organization — never
            assumed complete.
          </p>
        </div>

        <ul className="mt-[34px] grid grid-cols-1 md:grid-cols-2 gap-[10px]">
          {EXCEPTIONS.map((item) => (
            <li
              key={item.title}
              className="grid grid-cols-[28px_1fr] gap-x-[14px] gap-y-[4px] rounded-[12px] border border-[#CFDAF5] bg-white px-[18px] py-[16px]"
            >
              <span
                aria-hidden="true"
                className="row-span-2 flex h-[28px] w-[28px] items-center justify-center rounded-[8px] bg-[#FFF0EA] font-[family-name:var(--font-jetbrains-mono)] text-[14px] font-bold text-[#B2461C]"
              >
                !
              </span>
              <h3 className="font-[family-name:var(--font-poppins)] text-[15px] font-semibold leading-[23px] text-[#0E1A3D]">
                {item.title}
              </h3>
              <p className="text-[14px] leading-[22.4px] text-[#44506B]">
                {item.body}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-[18px] flex items-start gap-[12px] rounded-[14px] border border-[#F5CFC5] bg-[#FFF0EC] px-[22px] py-[18px]">
          <Image
            src="/implementation-guidance/icons/gate-info.svg"
            alt=""
            width={22}
            height={22}
            unoptimized
            className="mt-[2px] h-[22px] w-[22px] shrink-0"
          />
          <div>
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold text-[#7E2A1D]">
              SAFETY
            </p>
            <p className="text-[14.5px] leading-[23.2px] text-[#7E2A1D]">
              Clinical escalation and care decisions remain with the responsible
              provider. Don’t submit medical questions or seek urgent care
              through this guide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
