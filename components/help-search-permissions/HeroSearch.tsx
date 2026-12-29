"use client";

import Image from "next/image";
import { FormEvent } from "react";
import { HERO_ROLE_ORBS, SUGGESTED_SEARCHES } from "./data";
import { fontInter, fontPoppins } from "./fonts";

interface HeroSearchProps {
  inputValue: string;
  onInputChange: (value: string) => void;
  onSearchSubmit: () => void;
  onResetPermissions: () => void;
}

export function HeroSearch({
  inputValue,
  onInputChange,
  onSearchSubmit,
  onResetPermissions,
}: HeroSearchProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearchSubmit();
  }

  return (
    <section
      className={`${fontInter} relative w-full overflow-hidden pt-[28px] pb-[32px]`}
      aria-labelledby="help-search-heading"
    >
      <Image
        src="/help-search-permissions/hero-bg.webp"
        alt=""
        fill
        priority
        className="pointer-events-none object-cover object-center"
        sizes="100vw"
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <div className="relative min-h-[580px] pt-[6px] lg:min-h-[675px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[20px] -top-[14px] hidden h-[680px] xl:block"
          >
            <Image
              src="/help-search-permissions/hero-connectors.svg"
              alt=""
              width={1300}
              height={680}
              priority
              className="mx-auto h-full w-full max-w-[1300px] object-contain"
            />
          </div>

          {HERO_ROLE_ORBS.map((orb) => (
            <div
              key={orb.id}
              aria-hidden="true"
              className={`pointer-events-none absolute hidden flex-col items-center gap-2 xl:flex ${orb.positionClass}`}
            >
              <div
                className="relative overflow-hidden rounded-full border-[4.8px] border-white shadow-[0px_18px_40px_0px_rgba(36,59,115,0.22)]"
                style={{
                  width: orb.size,
                  height: orb.size,
                  backgroundImage: orb.gradient,
                }}
              >
                <Image
                  src={orb.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes={`${orb.size}px`}
                />
              </div>
              <span className="rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold leading-none text-[#16245a] drop-shadow-[0px_8px_9px_rgba(36,59,115,0.12)]">
                {orb.label}
              </span>
            </div>
          ))}

          <div className="relative z-10 mx-auto flex w-full max-w-[760px] flex-col items-center pt-6 sm:pt-12 xl:pt-[97.44px]">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#16245a] px-[14px] py-[7px]">
              <Image
                src="/help-search-permissions/icon-hero-badge.svg"
                alt=""
                width={15}
                height={22}
                className="h-[22px] w-[15px] shrink-0"
              />
              <span className="text-[13px] font-semibold leading-none text-white">
                Help Center search · Permissions
              </span>
            </div>

            <div className="mt-4 text-center">
              <h1
                id="help-search-heading"
                className={`${fontPoppins} text-[48px] font-bold leading-none tracking-[-0.05em] text-[#16245a] sm:text-[64px] lg:text-[84px]`}
              >
                Help search
              </h1>
              <p
                className={`${fontPoppins} mt-3 text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#7657e8] sm:text-[24px] sm:leading-[24px]`}
              >
                Who can do what — explained, never changed.
              </p>
            </div>

            <p className="mt-4 max-w-[696px] text-center text-[16px] leading-[1.6] text-[#36405e] sm:text-[18px] sm:leading-[28.8px]">
              Find reviewed public guidance about using Zoiko Access. This
              search cannot check or change your account permissions or another
              person’s access.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-[26px] w-full max-w-[680px]"
              role="search"
              aria-label="Search public help topics"
            >
              <label
                htmlFor="help-search-input"
                className="block pl-1 text-center text-[14px] font-semibold text-[#16245a]"
              >
                Search public help topics
              </label>

              <div className="mt-2 flex items-center gap-[10px] rounded-full border border-[#d6dceb] bg-white py-[7px] pl-[18px] pr-[7px] shadow-[0px_26px_30px_rgba(36,59,115,0.18)] sm:pl-[22px]">
                <Image
                  src="/help-search-permissions/icon-hero-search.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px] shrink-0"
                />
                <input
                  id="help-search-input"
                  type="search"
                  value={inputValue}
                  onChange={(e) => onInputChange(e.target.value)}
                  placeholder="Search public help topics (e.g. permissions, delegation, role)"
                  className="h-[46px] min-w-0 flex-1 bg-transparent text-[16px] text-[#16245a] placeholder:text-[#8a92ac] focus:outline-none sm:h-[54px] sm:text-[17px]"
                />
                <button
                  type="submit"
                  className="min-h-[46px] shrink-0 cursor-pointer rounded-full bg-[#7657e8] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#6444db] sm:min-h-[54px] sm:px-[30px] sm:text-[16px]"
                >
                  Search
                </button>
              </div>

              <p className="mt-[10px] px-1 text-center text-[13px] leading-[20.8px] text-[#6a7390]/85">
                Use general topic words only. Do not enter names, account IDs,
                passwords, verification codes or health details.
              </p>
            </form>

            <nav
              aria-label="Suggested searches"
              className="mt-[14px] flex flex-wrap items-center justify-center gap-x-2 gap-y-2.5 max-w-[660px]"
            >
              <span className="mr-1 text-[13px] font-semibold text-[#6a7390]">
                Suggested searches
              </span>

              {SUGGESTED_SEARCHES.map((item) =>
                item.published ? (
                  <button
                    key={item.label}
                    type="button"
                    onClick={onResetPermissions}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#16245a] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#1e3175]"
                  >
                    <span>{item.label}</span>
                  </button>
                ) : (
                  <span
                    key={item.label}
                    aria-disabled="true"
                    title="Topic not yet published"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-dashed border-[#c7cee0] bg-white/70 px-4 text-[14px] font-semibold text-[#8a92ac]"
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
      </div>
    </section>
  );
}
