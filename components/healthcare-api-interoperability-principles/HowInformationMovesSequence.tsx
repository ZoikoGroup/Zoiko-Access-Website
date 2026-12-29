import Image from "next/image";
import {
  DARK_CARD_GRADIENT,
  EyebrowPill,
  SECTION_ACCENT_GRADIENT,
} from "./shared";

const STEPS = [
  {
    code: "Step 01",
    title: "Purpose",
    body: "An approved purpose defines why information may move and what it may be used for.",
  },
  {
    code: "Step 02",
    title: "Authorization",
    body: "The actor, organization, purpose, data and location are checked before anything is sent.",
  },
  {
    code: "Step 03",
    title: "Send",
    body: "The source sends only permitted information, recording the dispatch.",
  },
  {
    code: "Step 04",
    title: "Receive",
    body: "The recipient confirms technical receipt.",
    callout:
      "Transport receipt is not evidence of human review or clinical action.",
  },
  {
    code: "Step 05",
    title: "Review",
    body: "A responsible professional or organization reviews the information within their role.",
  },
  {
    code: "Step 06",
    title: "Act",
    body: "Any next action is taken and confirmed by the responsible party.",
    active: true,
  },
];

export default function HowInformationMovesSequence() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="max-w-[780px]">
          <EyebrowPill label="Exchange" />
          <h2 className="mt-[18px] font-[family-name:var(--font-poppins)] text-[36px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.04em] text-[#16213E]">
            From purpose{" "}
            <span style={SECTION_ACCENT_GRADIENT}>to action</span>
          </h2>
          <p className="mt-[14px] text-[16.5px] leading-[26.4px] text-[#4C5672]">
            Six separate steps. Each one needs its own evidence — and none
            implies the next.
          </p>
        </div>

        <div className="mt-[34px] grid grid-cols-1 lg:grid-cols-2 gap-[32px] lg:gap-[56px] items-start">
          <div
            className="relative flex h-[420px] sm:h-[520px] w-full flex-col items-center justify-center overflow-hidden rounded-[40px] lg:sticky lg:top-[100px]"
            style={{ backgroundImage: DARK_CARD_GRADIENT }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 30% 20%, rgba(15, 163, 127, 0.45) 0%, rgba(15, 163, 127, 0) 60%), radial-gradient(circle at 80% 90%, rgba(67, 56, 202, 0.6) 0%, rgba(67, 56, 202, 0) 60%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[452px] sm:w-[452px] rounded-[180px] border border-dashed border-white/25"
            />
            <div className="relative z-10 flex flex-col items-center text-center">
              <p className="font-[family-name:var(--font-poppins)] text-[92px] sm:text-[110px] font-bold leading-none tracking-[-0.05em] text-[#D9D9D9]">
                06
              </p>
              <span className="mt-[10px] flex h-[96px] w-[96px] items-center justify-center rounded-[30px] bg-white/[0.12]">
                <Image
                  src="/healthcare-api-interoperability-principles/icons/step-act.svg"
                  alt=""
                  width={46}
                  height={46}
                  unoptimized
                  className="h-[46px] w-[46px]"
                />
              </span>
              <h3 className="mt-[16px] font-[family-name:var(--font-poppins)] text-[30px] font-semibold text-white">
                Act
              </h3>
            </div>

            <div className="absolute bottom-[26px] z-10 flex items-center gap-[8px]">
              {[0, 1, 2, 3, 4].map((dot) => (
                <span
                  key={dot}
                  className="h-[8px] w-[8px] rounded-full bg-white/30"
                />
              ))}
              <span className="h-[8px] w-[26px] rounded-[4px] bg-[#D97FF0]" />
            </div>
          </div>

          <ol className="flex flex-col gap-[18px]">
            {STEPS.map((step) => (
              <li
                key={step.code}
                className={`flex min-h-[200px] flex-col justify-center rounded-[30px] border bg-white p-[28px] sm:p-[32px] shadow-[0px_10px_20px_0px_rgba(0,0,0,0.1)] ${
                  step.active ? "border-[#9FE3CF]" : "border-[#E6EAF2]"
                }`}
              >
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0B7F63]">
                  {step.code}
                </span>
                <h3 className="mt-[8px] font-[family-name:var(--font-poppins)] text-[24px] font-semibold leading-[30px] text-[#16213E]">
                  {step.title}
                </h3>
                <p className="mt-[8px] text-[15.5px] leading-[25px] text-[#4C5672]">
                  {step.body}
                </p>
                {step.callout && (
                  <p className="mt-[12px] rounded-[12px] bg-[#FFF6E6] px-[12px] py-[10px] text-[13.5px] leading-[21.6px] text-[#8A5A0C]">
                    {step.callout}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
