import Image from "next/image";
import { PERMISSION_CALLOUTS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function PermissionsSafetyBanner() {
  return (
    <section
      id="permissions-and-safety"
      className={`${fontInter} w-full scroll-mt-20 bg-white pb-16 lg:pb-[100px]`}
      aria-labelledby="permissions-safety-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div
          className="grid grid-cols-1 items-center gap-6 rounded-[28px] border-[0.8px] border-[#dcd6f7] p-6 sm:p-10 lg:grid-cols-[88px_1fr] lg:gap-[30px]"
          style={{
            backgroundImage:
              "linear-gradient(150.71deg, rgb(243, 239, 254) 8.49%, rgb(231, 237, 255) 91.51%)",
          }}
        >
          <span className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-[26px] bg-white drop-shadow-[0_20px_20px_rgba(118,87,232,0.18)]">
            <Image
              src="/payers-labs-pharmacies/icon-banner-shield.svg"
              alt=""
              width={42}
              height={42}
              className="h-[42px] w-[42px]"
            />
          </span>

          <div className="flex flex-col">
            <h2
              id="permissions-safety-heading"
              className={`${fontPoppins} text-[26px] font-bold leading-tight tracking-[-0.5px] text-[#16245a] sm:text-[32px] sm:tracking-[-0.64px]`}
            >
              Your information and permissions
            </h2>

            <p className="mt-2 text-[15.5px] leading-[24.8px] text-[#4a5470]">
              You do not need to sign in to read this page.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              {PERMISSION_CALLOUTS.map((item) => {
                const isAlert = item.variant === "alert";
                return (
                  <div
                    key={item.text}
                    className={`flex items-start gap-[10px] rounded-[14px] p-[14px] ${
                      isAlert ? "bg-[#fff1ee]" : "bg-white/75"
                    }`}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={18}
                      height={22}
                      className="h-[22px] w-[18px] shrink-0"
                    />
                    <p
                      className={`text-[14px] leading-[22.4px] ${
                        isAlert ? "text-[#7e2a1d]" : "text-[#36405e]"
                      }`}
                    >
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
