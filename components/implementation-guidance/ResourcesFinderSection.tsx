"use client";

import Image from "next/image";
import { useState } from "react";
import { MARKER_UNDERLINE, SectionCodeBadge } from "./shared";

const OPTIONS = [
  "Global",
  "United States",
  "United Kingdom",
  "European Union",
  "Canada",
  "Australia",
  "Other region",
];

const RESOURCES = [
  {
    name: "Guidance",
    desc: "Public educational guide; not proof of an active connection.",
    status: "Published",
    published: true,
  },
  {
    name: "Developer documentation",
    desc: "No verified documentation for this context.",
    status: "Not verified",
    published: false,
  },
  {
    name: "Test environment",
    desc: "No verified test access route for this context.",
    status: "Not verified",
    published: false,
  },
  {
    name: "Production",
    desc: "No verified production capability for this context.",
    status: "Not verified",
    published: false,
  },
  {
    name: "Qualification",
    desc: "No verified certification outcome here.",
    status: "Not verified",
    published: false,
  },
  {
    name: "Institutional enquiry",
    desc: "No verified staffed intake route for this context.",
    status: "Not open",
    published: false,
  },
  {
    name: "Technical support",
    desc: "No verified dedicated technical support route.",
    status: "Not verified",
    published: false,
  },
];

export default function ResourcesFinderSection() {
  const [region, setRegion] = useState("Global");

  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[608px_1fr] gap-[20px] lg:gap-[40px] items-end">
          <div>
            <SectionCodeBadge code="A16" label="Resources" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              Check which <br className="hidden sm:inline" />
              <span style={MARKER_UNDERLINE}>resources are verified</span>
            </h2>
          </div>
          <p className="max-w-none lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            A country or region choice only supplies informational context.
            Eligibility and
            <br className="hidden lg:block" /> access depend on the approved
            organization, integration, evidence and scope.
          </p>
        </div>

        <div className="mt-[34px] grid grid-cols-1 lg:grid-cols-[526fr_790fr] gap-[24px] items-start">
          <div className="rounded-[14px] border border-[#CFDAF5] bg-white p-[26px]">
            <h3 className="font-[family-name:var(--font-poppins)] text-[20px] font-semibold text-[#0E1A3D]">
              Context
            </h3>
            <p className="mt-[8px] text-[14px] leading-[22.4px] text-[#44506B]">
              Optional. Coarse country or region only.
            </p>

            <label
              htmlFor="ig-context-region"
              className="mt-[16px] block text-[14.5px] font-semibold text-[#0E1A3D]"
            >
              Country or region (optional)
            </label>

            <div className="mt-[8px] flex gap-[10px]">
              <div className="relative flex-1">
                <select
                  id="ig-context-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="h-[50px] w-full appearance-none rounded-[10px] border border-[#CFDAF5] bg-white pl-[16px] pr-[38px] text-[15px] text-[#0E1A3D] outline-none focus:border-[#1D4ED8]"
                >
                  {OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <Image
                  src="/implementation-guidance/icons/caret.svg"
                  alt=""
                  width={10}
                  height={6}
                  unoptimized
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2 h-[6px] w-[10px]"
                />
              </div>
              <button
                type="button"
                onClick={() => setRegion("Global")}
                className="h-[50px] rounded-[10px] border border-[#1D4ED8] bg-white px-[18px] text-[14.5px] font-semibold text-[#1D4ED8] hover:bg-[#E8EFFE] transition-colors"
              >
                Reset
              </button>
            </div>

            <div
              role="status"
              aria-live="polite"
              className="mt-[14px] rounded-[10px] bg-[#E8EFFE] px-[16px] py-[14px] font-[family-name:var(--font-jetbrains-mono)] text-[13px] font-medium text-[#0B2A6F]"
            >
              &gt; {region === "Global" ? "global default" : region} — general
              education only
            </div>
          </div>

          <ul className="flex flex-col gap-[8px]">
            {RESOURCES.map((res) => (
              <li
                key={res.name}
                className="grid grid-cols-1 sm:grid-cols-[200px_1fr_auto] gap-[10px] sm:gap-[16px] items-center rounded-[12px] border border-[#CFDAF5] bg-white px-[18px] py-[14px]"
              >
                <span className="font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#0E1A3D]">
                  {res.name}
                </span>
                <span className="text-[13.5px] leading-[21.6px] text-[#44506B]">
                  {res.desc}
                </span>
                <span
                  className={`inline-flex w-fit whitespace-nowrap rounded-[6px] px-[10px] py-[4px] font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold uppercase tracking-[0.02em] ${
                    res.published
                      ? "bg-[#E7F6EF] text-[#0E5E43]"
                      : "bg-[#F3F5F9] text-[#5B6678]"
                  }`}
                >
                  {res.status}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-[18px] flex flex-col sm:flex-row sm:items-center gap-[8px] sm:gap-[16px] rounded-[12px] border border-dashed border-[#1D4ED8] bg-white px-[20px] py-[16px]">
          <span className="shrink-0 font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold text-[#1D4ED8]">
            INDEPENDENT GATES
          </span>
          <p className="text-[14px] leading-[22.4px] text-[#0B2A6F]">
            Published guidance doesn’t imply docs, test credentials, production
            release, qualification or staffed contact.
          </p>
        </div>

        <div className="mt-[28px] flex flex-col lg:flex-row lg:items-center gap-[20px] lg:gap-[24px] rounded-[16px] bg-[#0E1A3D] px-[24px] sm:px-[34px] py-[28px] sm:py-[30px]">
          <span className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[14px] bg-white/[0.08]">
            <Image
              src="/implementation-guidance/icons/ver-warn.svg"
              alt=""
              width={30}
              height={30}
              unoptimized
              className="h-[30px] w-[30px]"
            />
          </span>
          <div className="flex-1 min-w-0">
            <h3 className="font-[family-name:var(--font-poppins)] text-[22px] sm:text-[26px] font-semibold leading-[32px] text-white">
              Discuss a scoped implementation
            </h3>
            <p className="mt-[6px] text-[14.5px] leading-[23.2px] text-[#C9D3EE]">
              A staffed institutional enquiry route will appear only when the
              receiving process, scope and applicable privacy notice have been
              verified. Until then, review the readiness checklist.
            </p>
          </div>
          <a
            href="#readiness"
            className="inline-flex h-[52px] shrink-0 items-center justify-center rounded-[10px] border-[1.6px] border-white/50 px-[24px] text-[15px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-white/10"
          >
            Review readiness
          </a>
        </div>

        <p className="mt-[12px] font-[family-name:var(--font-jetbrains-mono)] text-[12.5px] font-medium text-[#6B7690]">
          {"//"} no patient records, credentials, logs, code uploads, clinical
          payloads or contact fields are collected on this guide.
        </p>
      </div>
    </section>
  );
}
