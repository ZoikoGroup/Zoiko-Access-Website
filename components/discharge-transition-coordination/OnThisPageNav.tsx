"use client";

import { useState } from "react";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { fontPoppins } from "./fonts";

const NAV_ITEMS = [
  { code: "T02", label: "Meaning", href: "#meaning" },
  { code: "T03", label: "Realities", href: "#realities" },
  { code: "T04", label: "Stages", href: "#stages" },
  { code: "T04b", label: "Decisions", href: "#decisions" },
  { code: "T05", label: "Roles", href: "#roles" },
  { code: "T06", label: "Statuses", href: "#statuses" },
  { code: "T07", label: "Example", href: "#example" },
  { code: "T08", label: "Scenarios", href: "#scenarios" },
  { code: "T09", label: "Exceptions", href: "#exceptions" },
  { code: "T10", label: "Follow-through", href: "#follow-through" },
  { code: "T11", label: "Privacy", href: "#privacy" },
  { code: "T12", label: "Systems", href: "#systems" },
  { code: "T13", label: "Readiness", href: "#readiness" },
  { code: "T14", label: "Context", href: "#context" },
  { code: "T15", label: "FAQ", href: "#faq" },
  { code: "T16", label: "Related", href: "#related" },
] as const;

export default function OnThisPageNav() {
  const [activeCode, setActiveCode] = useState<string>("T02");

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[68px] z-30 w-full border-b border-[#E3E8F1] bg-[rgba(251,251,254,0.94)] backdrop-blur-[10px]"
    >
      <div className="mx-auto max-w-[1292px] overflow-x-auto px-4 sm:px-6 lg:px-8">
        <ul className="flex min-w-max items-stretch">
          {NAV_ITEMS.map((item) => {
            const isActive = activeCode === item.code;
            return (
              <li key={item.code} className="shrink-0">
                <SmoothHashLink
                  href={item.href}
                  onClick={() => setActiveCode(item.code)}
                  className={`${fontPoppins} flex items-center gap-1.5 border-t-[2.4px] px-3 py-3.5 text-[12.5px] leading-[20.63px] transition-colors ${
                    isActive
                      ? "border-[#7657E8] bg-white/60 text-[#243B73]"
                      : "border-transparent text-[#5B6678] hover:text-[#243B73]"
                  }`}
                >
                  <span className="font-semibold text-[#7657E8]">
                    {item.code}
                  </span>
                  <span className="font-normal">{item.label}</span>
                </SmoothHashLink>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
