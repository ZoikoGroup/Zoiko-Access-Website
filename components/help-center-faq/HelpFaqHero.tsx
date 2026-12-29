import Image from "next/image";
import Link from "next/link";
import { ArrowRight, TriangleAlert } from "lucide-react";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { ASSETS, CONTAINER, Eyebrow, POPPINS } from "./shared";

export default function HelpFaqHero() {
  return (
    <section
      aria-labelledby="help-faq-title"
      className={`${CONTAINER} grid grid-cols-1 items-start gap-[44px] pt-[36px] xl:grid-cols-[minmax(0,1fr)_585px] xl:gap-0`}
    >
      <div className="xl:pt-[6px]">
        <Eyebrow>Help Center</Eyebrow>
        <h1
          id="help-faq-title"
          className={`${POPPINS} mt-[14px] text-[42px] font-bold leading-[1.04] tracking-[-0.05em] text-[#16245A] sm:text-[64px]`}
        >
          Help Center{" "}
          <span className="block max-w-[560px] bg-gradient-to-r from-[#7657E8] to-[#4267D5] bg-clip-text pb-[14px] text-transparent">
            frequently asked questions
          </span>
        </h1>
        <p className="mt-[22px] max-w-[680px] text-[17px] leading-[29px] text-[#3D4666] sm:text-[18.5px]">
          Find clear answers about using public help, finding reviewed
          information and understanding what Zoiko Access can and cannot do.
        </p>

        <div className="mt-[22px] flex max-w-[600px] items-start gap-[13px] rounded-[16px] border border-[#F9D5CB] bg-[#FFF0EC] px-[17px] py-[14px] text-[14.5px] leading-[23px] text-[#7E2A1E]">
          <TriangleAlert
            className="mt-[1px] h-[21px] w-[21px] shrink-0 text-[#DB5340]"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <p>
            Public help is educational. It is not medical advice, a clinical
            assessment or an emergency service.
          </p>
        </div>

        <div className="mt-[26px] flex flex-wrap gap-[12px]">
          <SmoothHashLink
            href="#browse-questions"
            className="inline-flex min-h-[52px] items-center gap-[11px] rounded-full bg-[#16245A] px-[24px] text-[15px] font-semibold text-white transition-colors hover:bg-[#223477]"
          >
            Browse help questions
            <ArrowRight className="h-[15px] w-[15px]" strokeWidth={2.2} aria-hidden="true" />
          </SmoothHashLink>
          <Link
            href="/help-center"
            className="inline-flex min-h-[52px] items-center rounded-full border border-[#E6E8F2] bg-white px-[24px] text-[15px] font-semibold text-[#16245A] transition-colors hover:border-[#B9A8F6]"
          >
            Back to Help Center
          </Link>
        </div>
      </div>

      {/*
        The portrait was cut from the design export, so its left side still
        contains the two callouts. From md up the real callouts sit exactly on
        top of them; below md the photo is cropped to the clean right side.
      */}
      <div className="relative mx-auto w-full max-w-[420px] md:h-[559px] md:w-[585px] md:max-w-none">
        <div className="relative aspect-[280/330] overflow-hidden rounded-[36px] md:absolute md:right-0 md:top-0 md:aspect-auto md:h-[559px] md:w-[421px]">
          <Image
            src={`${ASSETS}/hero-advisor-portrait.webp`}
            alt="Smiling woman with curly hair in a navy blazer, standing in a bright office"
            width={421}
            height={559}
            preload
            className="absolute right-0 top-0 h-auto w-[152%] max-w-none md:w-full"
          />
        </div>
        <div className="mt-[12px] rounded-[22px] bg-white px-[18px] py-[15px] text-[#16245A] shadow-[0_14px_30px_-10px_rgba(22,36,90,0.3)] md:absolute md:left-0 md:top-[39px] md:mt-0 md:h-[106px] md:w-[301px] md:rounded-bl-[4px]">
          <p className={`${POPPINS} text-[15px] font-semibold leading-[26px]`}>
            Is this medical advice?
          </p>
          <p className="text-[14px] leading-[23px] text-[#3D4666]">
            No — public help explains navigation, not care.
          </p>
        </div>
        <div className="mt-[12px] rounded-[22px] bg-[#16245A] px-[18px] py-[15px] text-white shadow-[0_14px_30px_-10px_rgba(22,36,90,0.4)] md:absolute md:left-[36px] md:top-[416px] md:mt-0 md:h-[106px] md:w-[258px] md:rounded-br-[4px]">
          <p className={`${POPPINS} text-[15px] font-semibold leading-[26px]`}>
            Do I need to sign in?
          </p>
          <p className="max-w-[210px] text-[14px] leading-[23px] text-[#C5CCE6]">
            Not to read approved public help.
          </p>
        </div>
      </div>
    </section>
  );
}
