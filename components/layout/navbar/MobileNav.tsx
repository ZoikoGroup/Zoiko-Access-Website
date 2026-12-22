"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown, Globe, MapPin } from "lucide-react";
import {
  CARE_LOCATIONS,
  SITE_LANGUAGES,
  useSitePreferences,
} from "../SitePreferencesContext";
import { MENU } from "./data";

type Props = {
  onNavigate?: () => void;
};

export default function MobileNav({ onNavigate }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const [openPref, setOpenPref] = useState<"location" | "language" | null>(
    null
  );
  const { location, setLocation, language, setLanguage } = useSitePreferences();

  return (
    <div
      id="mobile-nav"
      className="max-h-[80vh] overflow-y-auto border-t border-[#E8EAEE] bg-white px-4 pb-6 pt-4 sm:px-6 lg:hidden"
    >
      <ul className="flex flex-col">
        {MENU.map((item, index) => {
          const isOpen = open === index;
          return (
            <li key={item.label} className="border-b border-[#E8EAEE]">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`mobile-panel-${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex w-full items-center justify-between py-3.5 text-left text-[15px] font-medium text-[#1F2937]"
              >
                {item.label}
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen ? (
                <ul id={`mobile-panel-${index}`} className="pb-3 pl-1">
                  {item.columns.flat().map((link) => {
                    const Icon = link.icon;
                    return (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          onClick={onNavigate}
                          className="flex items-center gap-3 py-2.5 text-[14px] text-[#3F3F46]"
                        >
                          <Icon
                            className="h-4 w-4 text-[#6D4AD8]"
                            aria-hidden="true"
                          />
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>

      <div className="mt-5 flex flex-col gap-3">
        <div>
          <button
            type="button"
            aria-expanded={openPref === "location"}
            onClick={() =>
              setOpenPref((prev) => (prev === "location" ? null : "location"))
            }
            className="inline-flex w-full cursor-pointer items-center justify-between py-1.5 text-[14px] font-medium text-[#1F2937]"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#6D4AD8]" aria-hidden="true" />
              {location || "Choose location"}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                openPref === "location" ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
          {openPref === "location" ? (
            <ul className="mt-1 rounded-lg border border-[#E8EAEE] bg-[#F9FAFB] py-1">
              {CARE_LOCATIONS.map((item) => {
                const selected = location === item;
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => {
                        setLocation(item);
                        setOpenPref(null);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-[13px] ${
                        selected
                          ? "font-semibold text-[#6D4AD8]"
                          : "text-[#3F3F46]"
                      }`}
                    >
                      <span>{item}</span>
                      {selected ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>

        <div>
          <button
            type="button"
            aria-expanded={openPref === "language"}
            onClick={() =>
              setOpenPref((prev) => (prev === "language" ? null : "language"))
            }
            className="inline-flex w-full cursor-pointer items-center justify-between py-1.5 text-[14px] font-medium text-[#1F2937]"
          >
            <span className="inline-flex items-center gap-2">
              <Globe className="h-4 w-4 text-[#6D4AD8]" aria-hidden="true" />
              {language}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                openPref === "language" ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
          {openPref === "language" ? (
            <ul className="mt-1 rounded-lg border border-[#E8EAEE] bg-[#F9FAFB] py-1">
              {SITE_LANGUAGES.map((item) => {
                const selected = language === item.label;
                return (
                  <li key={item.code}>
                    <button
                      type="button"
                      onClick={() => {
                        setLanguage(item.label);
                        setOpenPref(null);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-[13px] ${
                        selected
                          ? "font-semibold text-[#6D4AD8]"
                          : "text-[#3F3F46]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {selected ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>

        <div className="mt-1 flex flex-wrap gap-3">
          <Link
            href="/login"
            onClick={onNavigate}
            className="inline-flex items-center rounded-lg border border-[#2F5BD3] px-6 py-3 text-[14px] font-semibold text-[#2F5BD3]"
          >
            Login
          </Link>
          <Link
            href="/how-it-works"
            onClick={onNavigate}
            className="inline-flex items-center gap-2 rounded-lg bg-[#4267D5] px-6 py-3 text-[14px] font-semibold text-white"
          >
            How it works
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
