"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  Check,
  CircleQuestionMark,
  CodeXml,
  FileText,
  FlaskConical,
  Lock,
  Tag,
  Zap,
} from "lucide-react";
import SmoothHashLink from "@/components/shared/SmoothHashLink";

const NAV_ITEMS = [
  { id: "topics", label: "Topics", icon: BookOpen },
  { id: "technical-references", label: "Technical references", icon: FileText },
  { id: "integration-prerequisites", label: "Prerequisites", icon: Check },
  { id: "contract-requirements", label: "Contract requirements", icon: CodeXml },
  { id: "authorization-security", label: "Authorization & security", icon: Lock },
  { id: "data-events-errors", label: "Data, events & errors", icon: Zap },
  { id: "testing-release", label: "Testing & release", icon: FlaskConical },
  { id: "versions-changes", label: "Versions & changes", icon: Tag },
  { id: "developer-faq", label: "FAQ", icon: CircleQuestionMark },
];

export default function OnThisPageNav() {
  const [activeId, setActiveId] = useState(NAV_ITEMS[0].id);

  useEffect(() => {
    // A thin band below the sticky header: whichever section crosses it is current.
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActiveId(current.target.id);
      },
      { rootMargin: "-25% 0px -74% 0px" }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[137px] hidden w-[250px] shrink-0 self-start overflow-hidden rounded-t-[10px] bg-white pb-[18px] lg:block"
    >
      <p className="bg-[#C7B8FF] px-[12px] text-[11px] font-semibold uppercase leading-[20px] tracking-[0.14em] text-[#2B1D7A]">
        On this page
      </p>
      <ul className="mt-[10px] flex flex-col gap-[2px]">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeId === id;
          return (
            <li key={id}>
              <SmoothHashLink
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={`flex h-[38px] items-center gap-[11px] rounded-[8px] px-[13px] text-[14.5px] transition-colors ${
                  isActive
                    ? "bg-[#F2EFFF] font-semibold text-[#4F2FD6]"
                    : "text-[#4A5068] hover:bg-[#F8F6FF] hover:text-[#0F1222]"
                }`}
              >
                <Icon
                  className={`h-[15px] w-[15px] shrink-0 ${isActive ? "" : "text-[#8B90A6]"}`}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                {label}
              </SmoothHashLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
