"use client";

import Image from "next/image";
import { useState } from "react";
import {
  DARK_CARD_GRADIENT,
  EyebrowPill,
  SECTION_ACCENT_GRADIENT,
} from "./shared";

const EXAMPLES = [
  {
    id: "retry",
    icon: "/healthcare-api-interoperability-principles/icons/fail-1.svg",
    label: "Retry",
    eyebrow: "Example: A temporary transport failure",
    body: "Retry within approved limits. A retry never creates a duplicate action and never reports delivery or completion it can’t confirm.",
  },
  {
    id: "reconcile",
    icon: "/healthcare-api-interoperability-principles/icons/fail-2.svg",
    label: "Reconcile",
    eyebrow: "Example: Conflicting or incomplete state",
    body: "Compare source and receiver records against the authoritative source before updating status or taking follow-on action.",
  },
  {
    id: "invalidate",
    icon: "/healthcare-api-interoperability-principles/icons/fail-3.svg",
    label: "Invalidate",
    eyebrow: "Example: Expired or revoked authorization",
    body: "Remove stale positive claims and stop affected exchanges while preserving required audit evidence and approved educational content.",
  },
  {
    id: "re-review",
    icon: "/healthcare-api-interoperability-principles/icons/fail-4.svg",
    label: "Re-review",
    eyebrow: "Example: Schema, mapping or version change",
    body: "Return the change to accountable clinical, privacy, security and technical owners before resuming controlled operation.",
  },
  {
    id: "escalate",
    icon: "/healthcare-api-interoperability-principles/icons/fail-5.svg",
    label: "Escalate",
    eyebrow: "Example: Unresolved operational defect",
    body: "Route the issue to the named responsible organization and operational owner following the agreed escalation path.",
  },
];

export default function UncertaintyFailureHandling() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = EXAMPLES[activeIdx];

  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="max-w-[780px]">
          <EyebrowPill label="Failure handling" />
          <h2 className="mt-[18px] font-[family-name:var(--font-poppins)] text-[36px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.04em] text-[#16213E]">
            When things <span style={SECTION_ACCENT_GRADIENT}>go wrong</span>
          </h2>
          <p className="mt-[14px] text-[16.5px] leading-[26.4px] text-[#4C5672]">
            Select an example to see the expected response. These are
            illustrations — no request
            <br /> is sent.
          </p>
        </div>

        <div className="mt-[34px] grid grid-cols-1 lg:grid-cols-[592fr_724fr] gap-[24px] items-stretch">
          <div className="flex flex-col gap-[10px]" role="tablist">
            {EXAMPLES.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex h-[66px] w-full items-center gap-[14px] rounded-[20px] border px-[18px] text-left transition-colors ${
                    active
                      ? "border-[#16213E] bg-[#16213E] text-white"
                      : "border-[#E1E5EE] bg-white text-[#16213E] shadow-[0px_10px_20px_0px_rgba(0,0,0,0.1)] hover:border-[#CDD5E6]"
                  }`}
                >
                  <span
                    className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[12px] ${
                      active ? "bg-white/[0.14]" : "bg-[#F1EFFF]"
                    }`}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="h-[22px] w-[22px]"
                    />
                  </span>
                  <span className="text-[15.5px] font-semibold">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="flex min-h-[300px] lg:min-h-[368px] flex-col justify-center gap-[12px] rounded-[32px] p-[28px] sm:p-[34px]"
            style={{ backgroundImage: DARK_CARD_GRADIENT }}
          >
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#D97FF0]">
              {current.eyebrow}
            </span>
            <h3 className="font-[family-name:var(--font-poppins)] text-[28px] font-semibold leading-[36px] text-white">
              {current.label}
            </h3>
            <p className="text-[16px] leading-[25.6px] text-[#C9CFEA]">
              {current.body}
            </p>
            <p className="mt-[6px] border-t border-white/[0.12] pt-[12px] text-[13px] leading-[20.8px] text-[#9AA2C6]">
              Illustration only — no backend transaction or request.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
