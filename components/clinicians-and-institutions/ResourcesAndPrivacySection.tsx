import Image from "next/image";
import Link from "next/link";
import { fontInter, fontPoppins } from "./fonts";

export function ResourcesAndPrivacySection() {
  return (
    <section
      id="resources-and-privacy"
      className={`${fontInter} w-full scroll-mt-24 bg-white py-14 lg:py-[72px]`}
      aria-labelledby="verified-resources-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.06fr_1fr]">
          {/* Left Verified Resources Card */}
          <div className="flex flex-col justify-between rounded-[26px] border-[0.8px] border-[#e5e8f1] bg-white p-7 shadow-[0_14px_28px_rgba(22,36,90,0.07)] sm:p-[30px]">
            <div>
              <h2
                id="verified-resources-heading"
                className={`${fontPoppins} text-[24px] font-bold leading-snug tracking-[-0.5px] text-[#16245a] sm:text-[26px]`}
              >
                Explore verified resources
              </h2>

              <div className="mt-5 flex items-start gap-3 rounded-[16px] border border-dashed border-[#cfd6ea] bg-[#fafbfe] px-4 py-4">
                <Image
                  src="/clinicians-and-institutions/icon-resources-empty.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="mt-0.5 h-[22px] w-[22px] shrink-0"
                />
                <p className="text-[14.5px] leading-[1.6] text-[#4a5470]">
                  No verified institutional or developer resource is available
                  for this scope yet. Verified resources will be listed here
                  with their organization and scope.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/help-center"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#16245a] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#23357a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16245a]"
              >
                <span>Back to Help Center</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Right Privacy, Permissions and Safety Card */}
          <div
            className="flex flex-col justify-center rounded-[26px] p-7 sm:p-[30px]"
            style={{
              backgroundImage:
                "linear-gradient(153.54288517933136deg, rgb(239, 234, 255) 3.6706%, rgb(230, 237, 255) 96.329%)",
            }}
          >
            <h2
              className={`${fontPoppins} text-[24px] font-bold leading-snug tracking-[-0.5px] text-[#16245a] sm:text-[26px]`}
            >
              Privacy, permissions and safety
            </h2>

            <ul className="mt-5 flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Image
                  src="/clinicians-and-institutions/icon-privacy-lock.svg"
                  alt=""
                  width={18}
                  height={22}
                  className="mt-0.5 h-[22px] w-[18px] shrink-0"
                />
                <p className="text-[14.5px] leading-[1.6] text-[#36405e]">
                  Do not enter patient information, referral identifiers,
                  credentials or other sensitive data on this page.
                </p>
              </li>

              <li className="flex items-start gap-3">
                <Image
                  src="/clinicians-and-institutions/icon-privacy-role.svg"
                  alt=""
                  width={18}
                  height={22}
                  className="mt-0.5 h-[22px] w-[18px] shrink-0"
                />
                <p className="text-[14.5px] leading-[1.6] text-[#36405e]">
                  A role or relationship does not by itself establish access to
                  anyone’s information.
                </p>
              </li>

              <li className="flex items-start gap-3">
                <Image
                  src="/clinicians-and-institutions/icon-privacy-warning.svg"
                  alt=""
                  width={18}
                  height={22}
                  className="mt-0.5 h-[22px] w-[18px] shrink-0"
                />
                <p className="text-[14.5px] leading-[1.6] text-[#8a4a3a]">
                  This page is not medical advice or urgent support. For an
                  emergency, contact local emergency services.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
