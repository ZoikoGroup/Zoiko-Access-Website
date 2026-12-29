"use client";

import Image from "next/image";
import { FormEvent } from "react";
import { ACCESSIBILITY_SUGGESTED_SEARCHES } from "./data";
import { fontInter, fontPoppins } from "./fonts";

interface AccessibilityHeroProps {
  inputValue: string;
  onInputChange: (value: string) => void;
  onSearchSubmit: () => void;
  onResetAccessibility: () => void;
  pauseMotion: boolean;
}

export function AccessibilityHero({
  inputValue,
  onInputChange,
  onSearchSubmit,
  onResetAccessibility,
  pauseMotion,
}: AccessibilityHeroProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearchSubmit();
  }

  return (
    <section
      className={`${fontInter} w-full bg-[#936afc]`}
      aria-labelledby="accessibility-hero-heading"
    >
      <div className="grid min-h-[640px] w-full grid-cols-1 lg:min-h-[720px] lg:grid-cols-[52fr_48fr] xl:min-h-[845.8px]">
        <div className="relative flex flex-col justify-center overflow-hidden px-4 py-12 sm:px-8 lg:pb-[56px] lg:pl-[50px] lg:pr-[56px] lg:pt-[30px]">
          <Image
            src="/help-search-accessibility/hero-left-bg.webp"
            alt=""
            fill
            priority
            className="pointer-events-none object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 52vw"
          />

          <div className="relative z-10 max-w-[693px]">
            <div className="inline-flex items-center gap-[10px] rounded-full bg-white px-[14px] py-2">
              <Image
                src="/help-search-accessibility/icon-hero-badge.svg"
                alt=""
                width={18}
                height={22}
                className="h-[22px] w-[18px] shrink-0"
              />
              <span className="text-[12px] font-bold uppercase tracking-[0.78px] text-[#22114d] sm:text-[13px]">
                HELP CENTER SEARCH · ACCESSIBILITY
              </span>
            </div>

            <h1
              id="accessibility-hero-heading"
              className={`${fontPoppins} mt-[22px] text-[56px] font-bold leading-[1.04] tracking-[-0.075em] text-white sm:text-[74px] lg:text-[96px] lg:leading-[105.6px]`}
            >
              <span>Help </span>
              <span className="text-[#ab94ff]">search</span>
            </h1>

            <p className="mt-[22px] max-w-[600px] text-[17px] leading-[1.55] text-white sm:text-[19px] sm:leading-[29.45px]">
              Find reviewed public guidance about using Zoiko Access. Find ways
              to use public help, navigate with assistive technology and locate
              verified alternatives. This search does not create a support
              request.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-[28px] max-w-[640px]"
              role="search"
              aria-label="Search public help topics"
            >
              <label
                htmlFor="accessibility-search-input"
                className="block pl-1 text-[14px] font-semibold text-white"
              >
                Search public help topics
              </label>

              <div className="mt-2 flex items-center gap-[10px] rounded-[14px] border-[2.4px] border-white bg-white py-[6px] pl-[18px] pr-[6px] shadow-[6px_6px_0px_#120f3d]">
                <Image
                  src="/help-search-accessibility/icon-hero-search.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px] shrink-0"
                />
                <input
                  id="accessibility-search-input"
                  type="search"
                  value={inputValue}
                  onChange={(e) => onInputChange(e.target.value)}
                  placeholder="Search public help topics (e.g. accessibility, keyboard)"
                  className="h-[46px] min-w-0 flex-1 bg-transparent text-[16px] text-black placeholder:text-[#6a6590] focus:outline-none sm:h-[54px] sm:text-[17px]"
                />
                <button
                  type="submit"
                  className={`min-h-[46px] shrink-0 cursor-pointer rounded-[10px] bg-[#313131] px-5 text-[15px] font-semibold text-white hover:bg-[#1e1e1e] sm:min-h-[54px] sm:px-[30px] sm:text-[16px] ${
                    pauseMotion ? "" : "transition-colors"
                  }`}
                >
                  Search
                </button>
              </div>

              <p className="mt-[10px] pl-1 text-[13px] leading-[20.8px] text-white">
                Use general topic words only. Do not enter names, disability
                details, symptoms, account IDs, medical information or contact
                details.
              </p>
            </form>

            <nav
              aria-label="Suggested searches"
              className="mt-4 flex max-w-[600px] flex-wrap items-center gap-2 pt-2"
            >
              <span className="mr-1.5 text-[13px] font-semibold text-white">
                Suggested searches
              </span>

              {ACCESSIBILITY_SUGGESTED_SEARCHES.map((item) =>
                item.published ? (
                  <button
                    key={item.label}
                    type="button"
                    onClick={onResetAccessibility}
                    className={`inline-flex min-h-[40px] cursor-pointer items-center rounded-full bg-white px-4 text-[14px] font-semibold text-[#936afc] hover:bg-[#f3effe] ${
                      pauseMotion ? "" : "transition-colors"
                    }`}
                  >
                    {item.label}
                  </button>
                ) : (
                  <span
                    key={item.label}
                    aria-disabled="true"
                    title="Topic not yet published"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-dashed border-[#120f3d]/40 px-4 text-[14px] font-semibold text-white"
                  >
                    <span>{item.label}</span>
                    <span className="text-[11.5px] font-medium">
                      · not yet published
                    </span>
                  </span>
                ),
              )}
            </nav>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative min-h-[440px] overflow-hidden lg:min-h-[845.8px]"
          style={{
            backgroundImage:
              "linear-gradient(146.5deg, rgb(118, 87, 232) 7.7%, rgb(18, 15, 61) 92.3%)",
          }}
        >
          <Image
            src="/help-search-accessibility/hero-right-keyboard.webp"
            alt=""
            fill
            priority
            className="pointer-events-none object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 48vw"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(203deg, rgba(18, 15, 61, 0) 41.7%, rgba(18, 15, 61, 0.55) 91.5%)",
            }}
          />

          <div className="absolute right-[7.5%] top-[6%] flex size-[96px] items-center justify-center rounded-full border-[1.6px] border-white/60 bg-white/14 backdrop-blur-[10px] sm:size-[120px]">
            <span
              className={`${fontPoppins} text-[32px] font-bold text-white sm:text-[40px]`}
            >
              A
            </span>
            <span
              className={`${fontPoppins} pl-1 text-[18px] font-bold text-white/80 sm:text-[22px]`}
            >
              a
            </span>
          </div>

          <div className="absolute left-[8%] top-[14%] flex h-[70px] min-w-[120px] flex-col justify-center rounded-[18px] bg-white px-5 shadow-[0px_8px_0px_0px_#cfcbe6,0px_26px_40px_0px_rgba(18,15,61,0.35)] sm:h-[78px] sm:w-[138px]">
            <span className="text-[18px] font-bold leading-tight text-[#120f3d] sm:text-[20px]">
              Tab
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.66px] text-[#6a6590]">
              next
            </span>
          </div>

          <div className="absolute right-[9.5%] top-[29.4%] flex h-[70px] min-w-[84px] flex-col justify-center rounded-[18px] bg-[#936afc] px-5 shadow-[0px_8px_0px_0px_#cfcbe6,0px_26px_40px_0px_rgba(18,15,61,0.35)] sm:h-[78px] sm:w-[91px]">
            <span className="text-[18px] font-bold leading-tight text-[#120f3d] sm:text-[20px]">
              Enter
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.66px] text-[#6a6590]">
              open
            </span>
          </div>

          <div className="absolute left-[8%] top-[46%] rounded-[12px] bg-[#120f3d]/75 px-[14px] py-[10px]">
            <span className="text-[13px] font-semibold text-white">
              Visible focus
            </span>
          </div>

          <div className="absolute right-[13%] top-[60%] flex h-[70px] min-w-[84px] flex-col justify-center rounded-[18px] bg-[#120f3d] px-5 shadow-[0px_8px_0px_0px_#000,0px_26px_20px_0px_rgba(0,0,0,0.35)] sm:h-[78px] sm:w-[94px]">
            <span className="text-[18px] font-bold leading-tight text-white sm:text-[20px]">
              Ctrl +
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.66px] text-[#b7a6ff]">
              zoom
            </span>
          </div>

          <div className="absolute left-[16%] top-[72.4%] flex h-[70px] min-w-[180px] flex-col items-center justify-center rounded-[18px] bg-white px-5 shadow-[0px_8px_0px_0px_#cfcbe6,0px_26px_40px_0px_rgba(18,15,61,0.35)] sm:h-[78px] sm:min-w-[220px]">
            <div className="flex flex-col items-start">
              <span className="text-[18px] font-bold leading-tight text-[#120f3d] sm:text-[20px]">
                Space
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.66px] text-[#6a6590]">
                select
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
