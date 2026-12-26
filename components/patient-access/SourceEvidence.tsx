import Image from "next/image";
import { fontMono, fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

type EvidenceEvent = {
  code: string;
  title: string;
  description: string;
};

const EVIDENCE_EVENTS: EvidenceEvent[] = [
  {
    code: "request.routed",
    title: "Request routed",
    description: "Transport/gateway event; no appointment mutation or acceptance.",
  },
  {
    code: "source.received",
    title: "Source receipt",
    description: "Scheduler-authorized receipt; no confirmation.",
  },
  {
    code: "offer / withdrawn",
    title: "Offer",
    description: "Authoritative site, time scope and validity; distinct from confirmation.",
  },
  {
    code: "confirmed / changed",
    title: "Source decision",
    description: "Respect effective version and scope; no update inferred from request.",
  },
  {
    code: "timestamp / version",
    title: "Sequence",
    description: "Source-issued; reconcile conflict and unknown.",
  },
  {
    code: "idempotency",
    title: "Duplicates",
    description: "Contract defines unique keys, replay and duplicate behavior.",
  },
  {
    code: "audit / security",
    title: "Review",
    description: "Purpose, permissions, integrity, logs and rollback before any claim.",
  },
  {
    code: "stale capacity",
    title: "Suppress",
    description: "Never represent cached capacity as current.",
  },
];

export default function SourceEvidence() {
  return (
    <section
      id="source-evidence"
      className={`scroll-mt-24 overflow-hidden rounded-[32px] bg-[#1A2B57] p-7 sm:p-10 ${fontPoppins}`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 80% 0%, rgba(58,52,150,1) 0%, rgba(58,52,150,0) 60%)",
      }}
    >
      <NumberedSectionHeader
        number="10"
        eyebrow="Source evidence"
        title="Coordinate with the source; do not take over its schedule."
        lead="Each approved scheduling integration must define the participating service, the permitted information exchange and the source that can establish an appointment outcome. No specific vendor connection or local capability is claimed here."
        dark
      />

      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-[20px] border border-white/15 bg-white/5 p-5">
          <p className={`text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A8BDF5] ${fontMono}`}>
            SOURCE SCHEDULER
          </p>
          <p className="mt-2 text-[15px] font-bold text-white">
            Inventory · decisions · records
          </p>
          <p className="mt-1.5 text-[13px] leading-[1.55] text-[#CBD6F4]">
            Keeps its own data and scheduling authority.
          </p>
        </div>

        <div
          className="rounded-[20px] border border-[#C7B8FF]/35 p-5"
          style={{
            background:
              "linear-gradient(135deg, rgba(139,92,246,0.28) 0%, rgba(66,103,213,0.24) 100%)",
          }}
        >
          <p className={`text-[11px] font-semibold uppercase tracking-[0.08em] text-[#DDD6FE] ${fontMono}`}>
            SCOPED COORDINATION
          </p>
          <p className="mt-2 text-[15px] font-bold text-white">
            Permitted exchange and relay
          </p>
          <p className="mt-1.5 text-[13px] leading-[1.55] text-[#E6E8FA]">
            Within approved purpose, partner and route permissions.
          </p>
        </div>

        <div className="rounded-[20px] border border-white/15 bg-white/5 p-5">
          <p className={`text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A8BDF5] ${fontMono}`}>
            AUTHORIZED CONSUMER
          </p>
          <p className="mt-2 text-[15px] font-bold text-white">
            Source-reported meaning
          </p>
          <p className="mt-1.5 text-[13px] leading-[1.55] text-[#CBD6F4]">
            Interprets only what the source evidences.
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-[16px] border border-dashed border-[#C7B8FF]/50 bg-white/5 px-4 py-3.5">
        <Image
          src="/patient-access/icon-evidence-banner.svg"
          alt=""
          width={20}
          height={20}
          className="mt-0.5 h-5 w-5 shrink-0"
        />
        <p className="text-[13px] leading-[1.55] text-[#E2E8FA]">
          <span className="font-semibold text-white">Evidence: </span>
          source, site, event meaning, scope, time/version, accountable owner.
          Conceptual only.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {EVIDENCE_EVENTS.map((ev) => (
          <div
            key={ev.code}
            className="rounded-[14px] border border-white/10 bg-white/5 p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <code className={`text-[12.5px] font-semibold text-[#F3C76B] ${fontMono}`}>
                {ev.code}
              </code>
              <span className="text-[13px] font-semibold text-white">
                {ev.title}
              </span>
            </div>
            <p className="mt-2 text-[13px] leading-[1.55] text-[#CBD6F4]">
              {ev.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
