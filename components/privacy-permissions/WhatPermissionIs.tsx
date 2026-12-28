import Image from "next/image";
import Link from "next/link";
import { GRADIENT_TEXT_LIGHT, PillEyebrow } from "./shared";

export default function WhatPermissionIs() {
  return (
    <section id="permissions" className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[704px_1fr] gap-5 lg:gap-[60px] items-end mb-[44px]">
          <div>
            <div className="mb-[16px]">
              <PillEyebrow>Direct answers</PillEyebrow>
            </div>
            <h2 className="font-[family-name:var(--font-poppins)] text-[32px] sm:text-[40px] lg:text-[44px] font-semibold leading-[1.1] lg:leading-[48.4px] tracking-[-0.025em] text-[#16245A]">
              What a permission is,
              <br />
              <span style={GRADIENT_TEXT_LIGHT}>and what it is not</span>
            </h2>
          </div>
          <p className="max-w-[576px] lg:justify-self-end text-[17.5px] font-normal leading-[28px] text-[#5B6678] lg:pb-[2px]">
            Three foundational answers — always visible, never hidden in an
            <br className="hidden lg:inline" /> accordion.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[13fr_10fr_10fr] lg:grid-rows-[288px_210px] gap-[18px]">
          {/* Left Dark Span-2 Card */}
          <article className="lg:row-span-2 lg:h-[516.4px] bg-[#16245A] border border-[#ECE7FB] rounded-[28px] overflow-hidden flex flex-col">
            <div
              className="relative h-[260px] w-full shrink-0"
              style={{
                background:
                  "linear-gradient(150deg, rgba(118, 87, 232, 1) 0%, rgba(36, 59, 115, 1) 100%)",
              }}
            >
              <Image
                src="/privacy-permissions/pp-what-caregiver.webp"
                alt="A caregiver supporting an older adult at home"
                fill
                sizes="(max-width: 1024px) 100vw, 514px"
                className="object-cover"
              />
            </div>
            <div className="p-[28px] flex flex-col">
              <h3 className="pt-[14px] font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-[30px] text-white">
                Does being family grant access?
              </h3>
              <p className="pt-[8px] max-w-[456.09px] text-[15px] font-normal leading-[24px] text-[#D6DDF2]">
                No. A caregiver or relative may need verified authority for a
                <br className="hidden xl:inline" /> specified purpose and action.
                The responsible organization
                <br className="hidden xl:inline" /> determines applicable scope.
              </p>
              <Link
                href="/for-caregivers"
                className="pt-[12px] inline-block w-fit text-[15px] font-semibold leading-[24px] text-[#C9BDFB] underline hover:text-white transition-colors"
              >
                Understand caregiver authority →
              </Link>
            </div>
          </article>

          {/* Top-Mid Card */}
          <article
            className="border border-[#ECE7FB] rounded-[28px] p-[28px] flex flex-col"
            style={{
              background:
                "linear-gradient(160deg, rgba(255, 255, 255, 1) 0%, rgba(246, 242, 255, 1) 100%)",
            }}
          >
            <span className="w-[48px] h-[48px] rounded-[16px] bg-[#EEE9FD] flex items-center justify-center shrink-0">
              <Image
                src="/privacy-permissions/icons/what-1.svg"
                alt=""
                width={22}
                height={22}
                unoptimized
                className="w-[22px] h-[22px]"
              />
            </span>
            <h3 className="pt-[14px] font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-[30px] text-[#16245A]">
              Who holds source medical
              <br className="hidden xl:inline" /> records?
            </h3>
            <p className="pt-[8px] text-[15px] font-normal leading-[24px] text-[#273444]">
              The provider or authorized institution may
              <br className="hidden xl:inline" /> remain responsible for its own
              source records.
              <br className="hidden xl:inline" /> This public page does not
              provide a universal
              <br className="hidden xl:inline" /> medical record or record
              access.
            </p>
          </article>

          {/* Top-Right Card */}
          <article
            className="border border-[#ECE7FB] rounded-[28px] p-[28px] flex flex-col"
            style={{
              background:
                "linear-gradient(160deg, rgba(255, 255, 255, 1) 0%, rgba(246, 242, 255, 1) 100%)",
            }}
          >
            <span className="w-[48px] h-[48px] rounded-[16px] bg-[#EEE9FD] flex items-center justify-center shrink-0">
              <Image
                src="/privacy-permissions/icons/what-2.svg"
                alt=""
                width={22}
                height={22}
                unoptimized
                className="w-[22px] h-[22px]"
              />
            </span>
            <h3 className="pt-[14px] font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-[30px] text-[#16245A]">
              What are my rights?
            </h3>
            <p className="pt-[8px] max-w-[337.56px] text-[15px] font-normal leading-[24px] text-[#273444]">
              Your applicable rights, verification process,
              <br className="hidden xl:inline" /> limits and request route
              depend on the
              <br className="hidden xl:inline" /> responsible organization and
              applicable rules.
              <br className="hidden xl:inline" /> Find the current applicable
              notice or verified
              <br className="hidden xl:inline" /> contact.
            </p>
          </article>

          {/* Bottom-Right Span-2 Card */}
          <article
            className="lg:col-span-2 border border-[#ECE7FB] rounded-[28px] p-[28px] flex flex-col"
            style={{
              background:
                "linear-gradient(120deg, rgba(238, 233, 253, 1) 0%, rgba(227, 237, 255, 1) 100%)",
            }}
          >
            <span className="w-[48px] h-[48px] rounded-[16px] bg-white flex items-center justify-center shrink-0">
              <Image
                src="/privacy-permissions/icons/what-3.svg"
                alt=""
                width={22}
                height={22}
                unoptimized
                className="w-[22px] h-[22px]"
              />
            </span>
            <h3 className="pt-[14px] font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-[30px] text-[#16245A]">
              A permission has five parts
            </h3>
            <p className="pt-[8px] max-w-[750.71px] text-[15px] font-normal leading-[24px] text-[#273444]">
              Who may act, the action, the information, the purpose and its
              validity — each verified separately by the
              <br className="hidden xl:inline" /> responsible organization.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
