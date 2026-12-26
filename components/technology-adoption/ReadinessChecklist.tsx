"use client";

import { useState } from "react";
import Image from "next/image";
import { fontPoppins } from "./fonts";
import { SheetHeader, blueprintGridStyle } from "./ui";

const OWNER_ROLES = [
  {
    id: "institution-sponsor",
    title: "Institution sponsor",
    description:
      "Named sponsor and approved program scope, goals and decision process.",
  },
  {
    id: "clinical-owner",
    title: "Clinical owner",
    description:
      "Clinical safety review, workflow responsibilities and decision authority.",
  },
  {
    id: "it-owner",
    title: "IT owner",
    description:
      "Source systems, interfaces, integration scope and validation evidence.",
  },
  {
    id: "legal",
    title: "Legal",
    description: "Contracts, data roles, jurisdiction and approval requirements.",
  },
  {
    id: "privacy",
    title: "Privacy",
    description:
      "Approved purpose, lawful basis, minimization, retention and delegation.",
  },
  {
    id: "security",
    title: "Security",
    description:
      "Control evidence, risk review, incident response and approval.",
  },
  {
    id: "operations",
    title: "Operations",
    description:
      "Support scope, runbook, escalation, monitoring and rollback owner.",
  },
  {
    id: "patient-access",
    title: "Patient access",
    description:
      "Patient-facing communication, availability truth, accessibility and permissions.",
  },
] as const;

export default function ReadinessChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  function toggleRole(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section
      id="readiness"
      style={blueprintGridStyle}
      className={`scroll-mt-28 border-t border-[#E3E8F1] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="07"
          badge="READINESS"
          title="Are the responsible institutional owners identified?"
          lead="Use these questions for your own evaluation. This optional private self-check is not an assessment, approval, onboarding application or capability activation."
          imageSrc="/technology-adoption/circle-readiness.webp"
          imageAlt="Institutional readiness owners"
          imageSide="left"
        />

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {OWNER_ROLES.map((role) => {
            const isChecked = Boolean(checked[role.id]);
            return (
              <label
                key={role.id}
                className="relative flex cursor-pointer flex-col justify-between border border-[#E3E8F1] bg-white p-[18px] transition-colors hover:border-[#243B73]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="pr-2 text-[15px] font-bold leading-[24.75px] text-[#243B73]">
                      {role.title}
                    </h3>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleRole(role.id)}
                      className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#7657E8]"
                    />
                  </div>
                  <p className="mt-2 text-[13px] leading-[21.45px] text-[#5B6678]">
                    {role.description}
                  </p>
                </div>
              </label>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[13px] leading-[21.45px] text-[#5B6678]">
            Ticks stay in this tab only — no score, storage, cookies or
            submission.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setChecked({})}
              className="cursor-pointer rounded-[4px] border border-[#243B73] bg-white px-6 py-4 text-[14px] font-semibold leading-none text-[#243B73] transition-colors hover:bg-[#F5F7FC]"
            >
              Clear selections
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] border border-[#243B73] bg-white px-6 py-4 text-[14px] font-semibold leading-none text-[#243B73] transition-colors hover:bg-[#F5F7FC]"
            >
              <Image
                src="/technology-adoption/icon-print.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4"
              />
              <span>Print questions</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
