"use client";

import { useState } from "react";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { fontPoppins } from "./fonts";

const SIDEBAR_ITEMS = [
  { number: "01", label: "Direct answer", href: "#direct-answer" },
  { number: "02", label: "Access challenges", href: "#access-challenges" },
  { number: "03", label: "Five-step journey", href: "#coordination-model" },
  {
    number: "04",
    label: "Scheduling situations",
    href: "#scheduling-situations",
  },
  { number: "05", label: "What status means", href: "#status-contract" },
  { number: "06", label: "Example outcomes", href: "#example-outcomes" },
  {
    number: "07",
    label: "Changes & cancellations",
    href: "#changes-cancellations",
  },
  { number: "08", label: "Exceptions", href: "#exceptions" },
  { number: "09", label: "Roles & privacy", href: "#roles-privacy" },
  { number: "10", label: "Source evidence", href: "#source-evidence" },
  { number: "11", label: "Value by role", href: "#value-by-role" },
  { number: "12", label: "Readiness", href: "#readiness" },
  { number: "13", label: "Local context", href: "#local-context" },
  { number: "14", label: "FAQ", href: "#faq" },
  { number: "15", label: "Related", href: "#related" },
] as const;

export default function OnThisPageSidebar() {
  const [active, setActive] = useState<string>("01");

  return (
    <aside
      aria-label="On this page"
      className="hidden lg:sticky lg:top-[88px] lg:block lg:self-start"
    >
      <p
        className={`${fontPoppins} text-[11px] font-semibold uppercase leading-[17.6px] tracking-[0.16em] text-[#5B6678]`}
      >
        On this page
      </p>

      <ol className="mt-3 border-l-[1.6px] border-[#E3E8F1]">
        {SIDEBAR_ITEMS.map((item) => {
          const isActive = active === item.number;
          return (
            <li key={item.number}>
              <SmoothHashLink
                href={item.href}
                onClick={() => setActive(item.number)}
                className={`${fontPoppins} -ml-[1.6px] flex items-center gap-2.5 border-l-[2px] py-2 pl-3.5 text-[13px] leading-[17.55px] transition-colors ${
                  isActive
                    ? "border-[#7657E8] font-semibold text-[#243B73]"
                    : "border-transparent text-[#5B6678] hover:text-[#243B73]"
                }`}
              >
                <span className="w-5 shrink-0 text-[11.5px] font-semibold text-[#7657E8]">
                  {item.number}
                </span>
                <span>{item.label}</span>
              </SmoothHashLink>
            </li>
          );
        })}
      </ol>

      <div className="mt-5 rounded-[14px] border border-[#E3E8F1] bg-[#F6F9FC] p-4">
        <p
          className={`${fontPoppins} pb-1 text-[13px] font-bold leading-[20.8px] text-[#243B73]`}
        >
          Information only
        </p>
        <p
          className={`${fontPoppins} text-[12.5px] font-normal leading-[20px] text-[#5B6678]`}
        >
          This page cannot show availability or make, change or cancel
          appointments.
        </p>
      </div>
    </aside>
  );
}
