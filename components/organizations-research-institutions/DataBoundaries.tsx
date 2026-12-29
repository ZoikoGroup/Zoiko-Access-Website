import Image from "next/image";
import { fontPoppins } from "@/components/find-care/fonts";
import { Eyebrow } from "./shared";

const ITEMS = [
  {
    num: "1",
    title: "Source stewardship",
    desc: (
      <>
        Source systems retain accountability; no claim of universal custody
        transfer
        <br className="hidden xl:inline" /> or zero copies.
      </>
    ),
  },
  {
    num: "2",
    title: "Purpose scope",
    desc: "Only specifically authorized study purposes; no secondary use without review.",
  },
  {
    num: "3",
    title: "Minimum necessary",
    desc: "Justified fields, population, time and recipient. Minimization is not authorization.",
  },
  {
    num: "4",
    title: "Controlled access",
    desc: (
      <>
        A separate authorized service with least privilege, scope, expiry and
        evidence
        <br className="hidden xl:inline" /> — no public portal.
      </>
    ),
  },
  {
    num: "!",
    title: "Deny / review",
    desc: (
      <>
        Stop if required authority, study scope, rights or source decision is
        missing;
        <br className="hidden xl:inline" /> route to the accountable owner.
      </>
    ),
    warn: true,
  },
];

export default function DataBoundaries() {
  return (
    <section id="data-boundaries" className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="mb-[40px]">
          <div className="mb-[16px]">
            <Eyebrow>Research data boundaries</Eyebrow>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[56px] items-end">
            <h2
              className={`${fontPoppins} text-[30px] sm:text-[36px] font-semibold leading-[43.2px] tracking-[-0.02em] text-[#16245A] xl:whitespace-nowrap`}
            >
              Data access narrows to approved
              <br className="hidden xl:inline" /> scope
            </h2>
            <p className="text-[17px] font-normal leading-[27.2px] text-[#5B6678] xl:whitespace-nowrap">
              This diagram illustrates how requirements constrain data access.
              It is not a
              <br className="hidden xl:inline" /> searchable pool or accessible
              dataset.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-8 lg:gap-[40px] items-start">
          {/* Left Diagram Card */}
          <div className="bg-white border border-[#E3E8F2] rounded-[24px] p-[22px] sm:p-[26px] shadow-[0px_10px_30px_0px_rgba(36,59,115,0.08)]">
            <Image
              src="/organizations-research-institutions/icons/boundaries-diagram.svg"
              alt="Data access narrows from source institutions through purpose-bound scope and minimum necessary to a decision gate"
              width={629}
              height={492}
              className="w-full h-auto"
            />
          </div>

          {/* Right 5-Item Numbered List + Notice */}
          <div className="flex flex-col gap-[12px]">
            {ITEMS.map((item) => (
              <div
                key={item.title}
                className={`rounded-[16px] px-[18px] py-[16px] border flex items-start gap-[14px] ${
                  item.warn
                    ? "bg-[#FFF7F5] border-[#F0B8AB]"
                    : "bg-white border-[#E3E8F2]"
                }`}
              >
                <span
                  className={`${fontPoppins} w-[36px] h-[36px] rounded-[10px] text-[14px] font-semibold flex items-center justify-center shrink-0 mt-[2px] ${
                    item.warn
                      ? "bg-[#FDECE8] text-[#C2412D]"
                      : "bg-[#EEE9FD] text-[#7657E8]"
                  }`}
                >
                  {item.num}
                </span>
                <div className="min-w-0">
                  <h3
                    className={`${fontPoppins} text-[16px] font-semibold leading-[25.6px] text-[#16245A] mb-0.5`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[14px] font-normal leading-[22.4px] text-[#5B6678]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

            <div className="mt-[10px] bg-white border-l-[4px] border-l-[#7657E8] rounded-r-[12px] px-[18px] py-[16px] flex items-start gap-[12px] shadow-[0px_6px_20px_-8px_rgba(36,59,115,0.08)]">
              <Image
                src="/organizations-research-institutions/icons/bound-lock.svg"
                alt=""
                width={22}
                height={22}
                className="w-[22px] h-[22px] shrink-0 mt-[1px]"
              />
              <p className="text-[14.5px] font-normal leading-[23.2px] text-[#273444]">
                No raw records, real counts, identifiers, maps or dataset
                previews are shown
                <br className="hidden xl:inline" /> on this page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
