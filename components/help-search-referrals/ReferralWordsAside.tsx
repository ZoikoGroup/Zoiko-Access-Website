import Image from "next/image";
import { Lock } from "lucide-react";
import { ASSETS, POPPINS } from "./shared";

const STEPS = [
  { title: "Requested", text: "A request exists. It is not confirmation." },
  { title: "Reviewed", text: "The responsible service may review it. Timing is not promised." },
  {
    title: "Confirmed",
    text: "Only the responsible service can confirm actual status.",
    highlight: true,
  },
  { title: "Appointment", text: "A separate step. A referral does not establish one." },
];

export default function ReferralWordsAside() {
  return (
    <aside aria-label="About referral words and search">
      <section
        aria-labelledby="referral-words-title"
        className="overflow-hidden rounded-[30px] bg-[#16245A] text-white"
      >
        <Image
          src={`${ASSETS}/referral-words-laptop.webp`}
          alt="Hands typing on a laptop with a stethoscope beside it"
          width={412}
          height={180}
          className="h-[180px] w-full object-cover"
        />
        <div className="px-[22px] pb-[20px] pt-[20px]">
          <h2
            id="referral-words-title"
            className={`${POPPINS} text-[20px] font-semibold leading-[32px]`}
          >
            Referral words, in order
          </h2>
          <p className="mt-[4px] text-[14.5px] leading-[23px] text-[#C5CCE6]">
            An illustrative concept map — not a live status and not your
            referral.
          </p>
          <ol className="mt-[14px]">
            {STEPS.map((step, index) => (
              <li key={step.title} className="relative flex gap-[12px] pb-[12px] last:pb-0">
                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-[14.5px] top-[30px] w-px bg-white/25"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full border text-[13px] font-semibold ${
                    step.highlight
                      ? "border-[#7CE8BE] bg-[#7CE8BE] text-[#16245A]"
                      : "border-white/25 bg-white/10"
                  }`}
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className={`${POPPINS} text-[15px] font-semibold leading-[25px]`}>
                    {step.title}
                  </h3>
                  <p className="text-[13.5px] leading-[25px] text-[#C5CCE6]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-[14px] border-t border-white/15 pt-[14px] text-[13px] leading-[20px] text-[#AEB7D6]">
            Related intents: RF-01, RF-03, RF-06.
          </p>
        </div>
      </section>

      <div className="mt-[16px] flex items-start gap-[14px] rounded-[24px] border border-[#E6E8F2] bg-[#F6F9FC] px-[22px] py-[19px]">
        <Lock className="mt-[3px] h-[19px] w-[19px] shrink-0 text-[#7657E8]" strokeWidth={1.9} aria-hidden="true" />
        <div>
          <h2 className={`${POPPINS} text-[15px] font-semibold leading-[25px] text-[#16245A]`}>
            Search stays general
          </h2>
          <p className="text-[14.5px] leading-[23px] text-[#4A5270]">
            Search accepts approved topic words only. Your typed words are not
            shown in headings.
          </p>
        </div>
      </div>
    </aside>
  );
}
