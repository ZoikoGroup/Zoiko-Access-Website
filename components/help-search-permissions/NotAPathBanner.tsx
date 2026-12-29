import Image from "next/image";
import { BOUNDARY_STRIP_ITEMS } from "./data";
import { fontInter, fontPoppins } from "./fonts";

export function NotAPathBanner() {
  return (
    <section
      className={`${fontInter} w-full bg-[#16245a]`}
      aria-label="What opening a result is not"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[240px_repeat(4,minmax(0,1fr))]">
          <div className="flex items-center py-[18px] sm:col-span-2 lg:col-span-1 lg:min-h-[92px] lg:pr-[18px] lg:py-[22px]">
            <p className="text-[13px] font-medium leading-[1.45] text-[#aeb8da]">
              Public search has no path to anyone’s permissions. Opening a help
              article is
            </p>
          </div>

          {BOUNDARY_STRIP_ITEMS.map((label) => (
            <div
              key={label}
              className="flex items-center gap-[10px] border-t border-white/12 py-4 sm:px-[18px] lg:min-h-[92px] lg:border-l lg:border-t-0 lg:py-[22px]"
            >
              <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#ff8a73]/18">
                <Image
                  src="/help-search-permissions/icon-strip-cross.svg"
                  alt=""
                  width={15}
                  height={22}
                  className="h-[22px] w-[15px]"
                />
              </span>
              <span
                className={`${fontPoppins} whitespace-nowrap text-[15px] font-semibold text-white`}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
