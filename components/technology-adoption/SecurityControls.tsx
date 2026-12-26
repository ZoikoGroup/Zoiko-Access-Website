"use client";

import { useState } from "react";
import Image from "next/image";
import { fontPoppins } from "./fonts";
import { SheetHeader } from "./ui";

const CONTROLS = [
  {
    title: "Least privilege",
    icon: "/technology-adoption/icon-control-privilege.svg",
    detail:
      "Default deny; role, task, purpose and resource scope; periodic review; access test evidence.",
    boundary: "Public boundary: no implemented assurance claim.",
  },
  {
    title: "Tenant isolation",
    icon: "/technology-adoption/icon-control-isolation.svg",
    detail:
      "Independent tenant identity, scoped authorization, isolation testing and cache separation.",
    boundary: "Public boundary: no tenant-private record.",
  },
  {
    title: "Audit trail",
    icon: "/technology-adoption/icon-control-audit.svg",
    detail:
      "Approved events, access and decision provenance; integrity, retention and access policy.",
    boundary: "Public boundary: no audit logs or identifiable events.",
  },
  {
    title: "Credential lifecycle",
    icon: "/technology-adoption/icon-control-credentials.svg",
    detail:
      "Approved issuer, storage, rotation, expiry and revocation; tested enforcement and incident response.",
    boundary:
      "Public boundary: no key field, token, secret or certificate upload.",
  },
  {
    title: "Data minimization",
    icon: "/technology-adoption/icon-control-minimization.svg",
    detail:
      "Defined purpose, approved attributes, exposure limits, retention/deletion and policy review.",
    boundary: "Public boundary: no personal or clinical data capture.",
  },
] as const;

export default function SecurityControls() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="controls"
      className={`scroll-mt-28 bg-[#F6F9FC] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="06"
          badge="CONTROLS"
          title="Review the controls proposed for institutional evaluation."
          lead="Each control requires institutional security review, implementation and evidence. Nothing on this page certifies security or an active connection."
          imageSrc="/technology-adoption/circle-controls.webp"
          imageAlt="Security controls evaluation"
          imageSide="right"
        />

        <div className="mt-12 space-y-2.5">
          {CONTROLS.map((ctrl, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={ctrl.title}
                className="border border-[#243B73] bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-3 px-5 py-4 text-left"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <Image
                      src={ctrl.icon}
                      alt=""
                      width={26}
                      height={26}
                      className="h-[26px] w-[26px] shrink-0"
                    />
                    <span className="text-[16px] font-bold leading-[26.4px] text-[#243B73]">
                      {ctrl.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <span className="bg-[#FFF5E2] px-2.5 py-1 text-[11px] font-bold uppercase leading-[18.98px] tracking-[0.04em] text-[#A86A12] sm:text-[11.5px]">
                      PROPOSED — PENDING REVIEW
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-6 text-center text-[22px] font-normal leading-none text-[#243B73]"
                    >
                      {isOpen ? "–" : "+"}
                    </span>
                  </div>
                </button>

                {isOpen ? (
                  <div className="px-5 pb-4.5 pt-0.5 sm:pl-[62px]">
                    <p className="text-[14px] leading-[23.1px] text-[#273444]">
                      {ctrl.detail}
                    </p>
                    <p className="mt-1.5 text-[11.67px] leading-[19.25px] text-[#5B6678]">
                      {ctrl.boundary}
                    </p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
