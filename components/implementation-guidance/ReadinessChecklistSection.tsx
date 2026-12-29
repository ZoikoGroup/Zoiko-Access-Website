"use client";

import Image from "next/image";
import { BLUEPRINT_BG, MARKER_UNDERLINE, SectionCodeBadge } from "./shared";

const CHECKS = [
  {
    key: "Purpose",
    val: "Is the intended outcome documented by the accountable sponsor?",
  },
  {
    key: "Scope",
    val: (
      <>
        Are participant organizations, service, market, allowed data and
        exclusions
        <br className="hidden xl:block" /> known?
      </>
    ),
  },
  {
    key: "Authority",
    val: (
      <>
        Are source and receiver decisions, permissions and clinical
        responsibilities
        <br className="hidden xl:block" /> defined?
      </>
    ),
  },
  {
    key: "Contract",
    val: (
      <span className="xl:whitespace-nowrap">
        Is there a versioned interface, mapping, identity and exception
        specification?
      </span>
    ),
  },
  {
    key: (
      <>
        Privacy &amp;
        <br />
        security
      </>
    ),
    val: (
      <>
        Are applicable agreements, access, data protections and review
        <br className="hidden xl:block" /> responsibilities identified?
      </>
    ),
  },
  {
    key: "Testing",
    val: (
      <>
        Can synthetic test cases demonstrate positive and negative outcomes with
        <br className="hidden xl:block" /> named reviewers?
      </>
    ),
  },
  {
    key: "Release",
    val: "Are separate go/no-go decisions, monitoring and rollback defined?",
  },
  {
    key: "Operation",
    val: "Are changes, incidents, support, expiry and exit accounted for?",
  },
];

export default function ReadinessChecklistSection() {
  return (
    <section
      id="readiness"
      className="w-full py-[50px] scroll-mt-[80px]"
      style={BLUEPRINT_BG}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[672px_1fr] gap-[20px] lg:gap-[24px] items-end">
          <div>
            <SectionCodeBadge code="A15" label="Readiness checklist" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              Prepare for a <br className="hidden sm:inline" />
              <span className="lg:whitespace-nowrap">
                <span style={MARKER_UNDERLINE}>scoped implementation</span>{" "}
                review
              </span>
            </h2>
          </div>
          <p className="max-w-none lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            Use these questions to organize your team’s discussion. Reviewing
            the list does
            <br className="hidden lg:block" /> not establish approval,
            certification, project status or access.
          </p>
        </div>

        <div className="mt-[34px] grid grid-cols-1 lg:grid-cols-[790fr_526fr] gap-[24px] items-start">
          <ol className="rounded-[14px] border border-[#CFDAF5] bg-white px-[22px] sm:px-[26px] py-[10px] divide-y divide-[#E6ECF9]">
            {CHECKS.map((item, idx) => (
              <li
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-[20px_96px_1fr] gap-[10px] sm:gap-[16px] items-start py-[16px]"
              >
                <span
                  aria-hidden="true"
                  className="hidden sm:block mt-[3px] h-[18px] w-[18px] rounded-[4px] border-[1.6px] border-[#0B2A6F] bg-white"
                />
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold uppercase leading-[18px] text-[#0B2A6F] pt-[2px]">
                  {item.key}
                </span>
                <span className="text-[14.5px] leading-[23px] text-[#0E1A3D]">
                  {item.val}
                </span>
              </li>
            ))}
          </ol>

          <aside className="flex flex-col gap-[14px] rounded-[14px] border border-[#CFDAF5] bg-white p-[26px]">
            <h3 className="font-[family-name:var(--font-poppins)] text-[20px] font-semibold text-[#0E1A3D]">
              Print and discuss
            </h3>
            <p className="text-[14.5px] leading-[23.2px] text-[#44506B]">
              A static list for your internal review. Nothing is stored, scored
              or
              <br className="hidden xl:block" /> submitted, and there is no
              readiness badge.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-[48px] w-fit items-center gap-[10px] rounded-[10px] border-[1.6px] border-[#1D4ED8] bg-[#1D4ED8] px-[22px] text-[15px] font-semibold text-white shadow-[5px_5px_0px_0px_rgba(11,42,111,1)] transition-transform hover:-translate-y-[1px]"
            >
              <Image
                src="/implementation-guidance/icons/ver-info.svg"
                alt=""
                width={20}
                height={20}
                unoptimized
                className="h-[20px] w-[20px]"
              />
              <span>Print checklist</span>
            </button>
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-[13.5px] font-medium text-[#6B7690]">
              {"//"} print includes scope note; review date not verified
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
