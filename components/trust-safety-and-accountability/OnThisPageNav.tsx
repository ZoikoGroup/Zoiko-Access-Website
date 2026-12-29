"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "principles", label: "Principles" },
  { id: "responsibility", label: "Responsibility" },
  { id: "handoff-states", label: "Handoff states" },
  { id: "privacy", label: "Privacy" },
  { id: "security", label: "Security" },
  { id: "accessibility", label: "Accessibility" },
  { id: "availability", label: "Availability" },
  { id: "evidence", label: "Evidence" },
  { id: "help", label: "Help" },
  { id: "legal", label: "Legal" },
  { id: "faq", label: "FAQ" },
];

export default function OnThisPageNav() {
  const [activeId, setActiveId] = useState("principles");

  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-120px 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="On this page"
      className="hidden lg:block sticky top-[100px] self-start w-[240px] shrink-0"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A0A6BA]">
        On this page
      </p>
      <ol className="mt-[12px] border-l-[1.6px] border-[#E8E5DC]">
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`-ml-[1.6px] block border-l-[1.6px] py-[8px] pl-[16px] text-[14.5px] leading-[23.2px] transition-colors ${
                  isActive
                    ? "border-[#14A889] font-semibold text-[#14183A]"
                    : "border-transparent font-medium text-[#6A7088] hover:text-[#14183A]"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
