import Link from "next/link";
import { ArrowRight, ArrowUp, MessageSquare, TriangleAlert } from "lucide-react";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { CONTAINER, POPPINS } from "./shared";

const STATES = [
  {
    title: "Informational",
    color: "#A7ABC4",
    text: "Public guidance only; no live service assumed.",
  },
  {
    title: "Discovery",
    color: "#4267D5",
    text: "Only approved discovery resources when verified; no booking inferred.",
  },
  {
    title: "Authorized action",
    color: "#7657E8",
    text: "Only an independently verified destination; this page never executes the action.",
  },
  {
    title: "Unknown / degraded",
    color: "#DB5340",
    text: "Affected actions withheld; public guidance stays readable.",
  },
];

const UPCOMING = ["Frequently asked questions", "Guided help pathway"];

const ROW = `${POPPINS} flex min-h-[90px] items-center justify-between gap-[16px] rounded-[28px] border border-[#E6E8F2] bg-white px-[22px] py-[20px] text-[16px] font-semibold leading-[26px]`;

export default function AvailabilitySection() {
  return (
    <section aria-labelledby="availability-title" className="w-full bg-white pb-[14px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 gap-[22px] lg:grid-cols-[725fr_593fr]">
          <div className="rounded-[32px] bg-[#16245A] px-[22px] py-[32px] text-white sm:px-[32px]">
            <h2
              id="availability-title"
              className={`${POPPINS} text-[27px] font-bold leading-[1.45] tracking-[-0.015em] sm:text-[31px]`}
            >
              What is available to you?
            </h2>
            <p className="mt-[8px] text-[15.5px] leading-[25px] text-[#C5CCE6]">
              These topics provide general information. Actual services and
              support depend on verified local availability, permissions and
              responsible organizations.
            </p>
            <ul className="mt-[20px] grid grid-cols-1 gap-[10px] sm:grid-cols-2">
              {STATES.map((state) => (
                <li
                  key={state.title}
                  className="rounded-[18px] border border-white/10 bg-white/[0.06] px-[16px] py-[15px]"
                >
                  <h3
                    className={`${POPPINS} flex items-center gap-[8px] text-[15px] font-semibold leading-[25px]`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-[9px] w-[9px] shrink-0 rounded-full"
                      style={{ backgroundColor: state.color }}
                    />
                    {state.title}
                  </h3>
                  <p className="mt-[3px] text-[13.5px] leading-[25px] text-[#C5CCE6]">
                    {state.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <ul className="grid auto-rows-fr gap-[10px]">
            <li>
              <Link
                href="/help-center"
                className={`${ROW} h-full text-[#16245A] transition-colors hover:border-[#B9A8F6]`}
              >
                Back to Help Center
                <ArrowRight
                  className="h-[15px] w-[15px] shrink-0 text-[#7657E8]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Link>
            </li>
            {UPCOMING.map((label) => (
              <li key={label} className={`${ROW} text-[#767D94]`}>
                {label}
                <span className="shrink-0 rounded-full bg-[#F1F0ED] px-[10px] py-[3px] text-[12px] font-semibold leading-[19px] text-[#5B6275]">
                  Not yet published
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-[22px] grid grid-cols-1 gap-[14px] md:grid-cols-2">
          <div className="flex items-start gap-[15px] rounded-[26px] bg-[#FFF0EC] px-[24px] py-[21px] text-[#7E2A1E]">
            <TriangleAlert
              className="mt-[2px] h-[25px] w-[25px] shrink-0 text-[#DB5340]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <div>
              <h3 className={`${POPPINS} text-[16px] font-semibold leading-[27px]`}>Safety</h3>
              <p className="mt-[3px] text-[15.5px] leading-[25px]">
                This is not an emergency or medical-advice service. If someone is
                in immediate danger, contact local emergency services.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-[15px] rounded-[26px] bg-[#EEF2F7] px-[24px] py-[21px] text-[#3D4666]">
            <MessageSquare
              className="mt-[3px] h-[23px] w-[23px] shrink-0"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <div>
              <h3 className={`${POPPINS} text-[16px] font-semibold leading-[27px]`}>Support</h3>
              <p className="mt-[3px] text-[15.5px] leading-[25px]">
                Contact support is not available from this page.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-[50px] flex justify-center">
          <SmoothHashLink
            href="#help-topics"
            className="inline-flex h-[44px] items-center gap-[5px] rounded-full border border-[#E6E8F2] bg-white px-[19px] text-[13.5px] font-semibold text-[#16245A] transition-colors hover:border-[#B9A8F6]"
          >
            <ArrowUp className="h-[13px] w-[13px]" strokeWidth={2.4} aria-hidden="true" />
            Back to top
          </SmoothHashLink>
        </div>
      </div>
    </section>
  );
}
