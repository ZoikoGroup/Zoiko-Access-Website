"use client";

import { useState } from "react";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { fontPoppins } from "./fonts";

const NAV_ITEMS = [
  { label: "Claims", href: "#claims" },
  { label: "Architecture", href: "#architecture" },
  { label: "Provenance", href: "#provenance" },
  { label: "Principles", href: "#principles" },
  { label: "Identity", href: "#identity" },
  { label: "Controls", href: "#controls" },
  { label: "Readiness", href: "#readiness" },
  { label: "Phases", href: "#phases" },
  { label: "Dependencies", href: "#dependencies" },
  { label: "Exceptions", href: "#exceptions" },
  { label: "Gates", href: "#gates" },
  { label: "Value", href: "#value" },
  { label: "FAQ", href: "#faq" },
  { label: "Related", href: "#related" },
] as const;

export default function OnThisPageNav() {
  const [active, setActive] = useState<string>("#claims");

  return (
    <nav
      aria-label="On this page"
      className={`sticky top-[68px] z-20 w-full border-b border-[#243B73] bg-white ${fontPoppins}`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center overflow-x-auto px-4 sm:px-6 lg:px-[50px]">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.href;
          return (
            <SmoothHashLink
              key={item.href}
              href={item.href}
              onClick={() => setActive(item.href)}
              className={`shrink-0 border-b-2 px-3 py-3.5 text-[12.5px] leading-[20.63px] transition-colors ${
                isActive
                  ? "border-[#7657E8] font-semibold text-[#243B73]"
                  : "border-transparent font-normal text-[#5B6678] hover:text-[#243B73]"
              }`}
            >
              {item.label}
            </SmoothHashLink>
          );
        })}
      </div>
    </nav>
  );
}
