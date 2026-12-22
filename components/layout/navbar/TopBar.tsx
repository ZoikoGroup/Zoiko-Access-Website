"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown, Globe, MapPin } from "lucide-react";
import {
  CARE_LOCATIONS,
  SITE_LANGUAGES,
  useSitePreferences,
} from "../SitePreferencesContext";

export default function TopBar() {
  const { location, setLocation, language, setLanguage } = useSitePreferences();
  const [openMenu, setOpenMenu] = useState<"location" | "language" | null>(
    null
  );
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="hidden items-center gap-6 lg:flex">
      <div className="relative">
        <button
          type="button"
          aria-expanded={openMenu === "location"}
          aria-haspopup="listbox"
          onClick={() =>
            setOpenMenu((prev) => (prev === "location" ? null : "location"))
          }
          className="inline-flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[13px] font-medium text-[#1F2937] transition-colors hover:bg-[#F4F2FF]"
        >
          <MapPin className="h-4 w-4 text-[#6D4AD8]" aria-hidden="true" />
          <span>{location || "Choose location"}</span>
          <ChevronDown
            className={`h-3 w-3 transition-transform ${
              openMenu === "location" ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {openMenu === "location" ? (
          <ul
            role="listbox"
            aria-label="Care location"
            className="absolute right-0 top-full z-50 mt-2 w-60 rounded-xl border border-[#E3DEF8] bg-white py-1.5 shadow-lg"
          >
            {CARE_LOCATIONS.map((item) => {
              const selected = location === item;
              return (
                <li key={item} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      setLocation(item);
                      setOpenMenu(null);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between px-3.5 py-2 text-left text-[13px] transition-colors ${
                      selected
                        ? "bg-[#F4F2FF] font-semibold text-[#241C59]"
                        : "text-[#1F2937] hover:bg-[#F9FAFB]"
                    }`}
                  >
                    <span>{item}</span>
                    {selected ? (
                      <Check
                        className="h-3.5 w-3.5 text-[#6D4AD8]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>

      <div className="relative">
        <button
          type="button"
          aria-expanded={openMenu === "language"}
          aria-haspopup="listbox"
          onClick={() =>
            setOpenMenu((prev) => (prev === "language" ? null : "language"))
          }
          className="inline-flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-[13px] font-medium text-[#1F2937] transition-colors hover:bg-[#F4F2FF]"
        >
          <Globe className="h-4 w-4 text-[#6D4AD8]" aria-hidden="true" />
          <span>{language}</span>
          <ChevronDown
            className={`h-3 w-3 transition-transform ${
              openMenu === "language" ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {openMenu === "language" ? (
          <ul
            role="listbox"
            aria-label="Language"
            className="absolute right-0 top-full z-50 mt-2 w-44 rounded-xl border border-[#E3DEF8] bg-white py-1.5 shadow-lg"
          >
            {SITE_LANGUAGES.map((item) => {
              const selected = language === item.label;
              return (
                <li key={item.code} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      setLanguage(item.label);
                      setOpenMenu(null);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between px-3.5 py-2 text-left text-[13px] transition-colors ${
                      selected
                        ? "bg-[#F4F2FF] font-semibold text-[#241C59]"
                        : "text-[#1F2937] hover:bg-[#F9FAFB]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {selected ? (
                      <Check
                        className="h-3.5 w-3.5 text-[#6D4AD8]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>

      <Link
        href="/login"
        className="inline-flex items-center rounded-lg border border-[#2F5BD3] px-6 py-3 text-[13px] font-semibold text-[#2F5BD3] transition-colors hover:bg-[#F1F5FF]"
      >
        Login
      </Link>

      <Link
        href="/how-it-works"
        className="inline-flex items-center gap-2 rounded-lg bg-[#4267D5] px-6 py-3 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
      >
        How it works
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </div>
  );
}

export function Logo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label="Zoiko Access home"
      className="shrink-0"
    >
      <Image
        src="/logo.png"
        alt="Zoiko Access"
        width={100}
        height={46}
        priority
        className="h-auto w-[100px]"
      />
    </Link>
  );
}
