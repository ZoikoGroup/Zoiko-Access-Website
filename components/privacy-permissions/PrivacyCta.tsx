import Link from "next/link";

export default function PrivacyCta() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div
          className="rounded-[40px] px-[28px] py-[40px] sm:px-[48px] lg:p-[64px]"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 30% 62% at 88% 8%, rgba(232, 108, 180, 0.55) 0%, rgba(232, 108, 180, 0) 70%), radial-gradient(ellipse 36% 72% at 0% 100%, rgba(47, 166, 232, 0.45) 0%, rgba(47, 166, 232, 0) 68%), linear-gradient(120deg, rgba(22, 36, 90, 1) 0%, rgba(53, 80, 184, 1) 58%, rgba(118, 87, 232, 1) 100%)",
          }}
        >
          <h2 className="font-[family-name:var(--font-poppins)] text-[34px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.05] tracking-[-0.03em] text-white">
            Start with understanding.
          </h2>
          <p className="mt-[14px] max-w-[620px] text-[16px] lg:text-[17px] leading-[27.2px] text-[#D6DDF2]">
            Review how permissions work, then find the applicable privacy notice
            or verified responsible channel where available.
          </p>

          <div className="mt-[26px] flex flex-wrap items-center gap-[12px]">
            <a
              href="#permissions"
              className="inline-flex h-[52px] items-center gap-[8px] rounded-full bg-white px-[24px] text-[15.5px] font-semibold text-[#16245A] shadow-[0px_14px_30px_0px_rgba(118,87,232,0.35)] transition-opacity hover:opacity-95"
            >
              Understand permissions
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#notice-help"
              className="inline-flex h-[52px] items-center rounded-full border border-white/40 bg-white/[0.12] px-[24px] text-[15.5px] font-semibold text-white transition-colors hover:bg-white/[0.18]"
            >
              Find the applicable privacy notice
            </a>
          </div>

          <div className="mt-[30px] flex flex-wrap items-center gap-[10px] border-t border-white/20 pt-[24px]">
            <span className="text-[13px] leading-[20.8px] text-[#C9D2EA]">
              Related:
            </span>
            <Link
              href="/for-caregivers"
              className="inline-flex h-[36px] items-center rounded-full bg-white/[0.12] px-[16px] text-[14px] leading-[22.4px] text-white transition-colors hover:bg-white/[0.2]"
            >
              Understanding caregiver support
            </Link>
            <Link
              href="/help-center"
              className="inline-flex h-[36px] items-center rounded-full bg-white/[0.12] px-[16px] text-[14px] leading-[22.4px] text-white transition-colors hover:bg-white/[0.2]"
            >
              General support information
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
