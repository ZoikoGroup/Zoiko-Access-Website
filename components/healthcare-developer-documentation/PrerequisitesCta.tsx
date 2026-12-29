import { ArrowRight, Lock } from "lucide-react";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { POPPINS } from "./shared";

export default function PrerequisitesCta() {
  return (
    <section
      aria-labelledby="prerequisites-cta-title"
      className="-mt-[6px] flex flex-col gap-[28px] rounded-[20px] bg-[#0F1222] px-[24px] py-[36px] sm:px-[40px] xl:flex-row xl:items-center xl:justify-between"
      style={{
        backgroundImage:
          "radial-gradient(170px 170px at 91% 32%, rgba(109, 74, 255, 0.5), transparent)",
      }}
    >
      <div>
        <h2
          id="prerequisites-cta-title"
          className={`${POPPINS} text-[27px] font-bold leading-[1.3] tracking-[-0.01em] text-white sm:text-[32px]`}
        >
          Start with the prerequisites.
        </h2>
        <p className="mt-[4px] text-[15px] leading-[25px] text-[#B4BACF]">
          Review implementation prerequisites before any scoped integration
          discussion.
        </p>
        <p className="mt-[12px] flex items-start gap-[9px] text-[13.5px] leading-[21px] text-[#8B90A6]">
          <Lock className="mt-[3px] h-[14px] w-[14px] shrink-0" strokeWidth={1.8} aria-hidden="true" />
          Developer or partner contact is not open yet. No private information
          is collected here.
        </p>
      </div>
      <SmoothHashLink
        href="#integration-prerequisites"
        className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-[12px] self-start rounded-[10px] bg-[#6D4AFF] px-[22px] py-[10px] text-[15px] font-semibold text-white transition-colors hover:bg-[#5B3BE8] xl:self-auto"
      >
        Review implementation prerequisites
        <ArrowRight className="h-[15px] w-[15px]" strokeWidth={2.2} aria-hidden="true" />
      </SmoothHashLink>
    </section>
  );
}
