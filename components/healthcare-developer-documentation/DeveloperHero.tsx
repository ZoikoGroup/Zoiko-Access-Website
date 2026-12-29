import Image from "next/image";
import { ArrowRight, TriangleAlert } from "lucide-react";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { ASSETS, MONO, POPPINS } from "./shared";

const STATUS = [
  { key: "api_reference", value: "not published" },
  { key: "sdk_package", value: "not published" },
  { key: "environment_access", value: "not verified" },
];

export default function DeveloperHero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#0F1222]">
      <Image
        src={`${ASSETS}/hero-topographic-bg.webp`}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(420px 230px at 82% 0%, rgba(109, 74, 255, 0.42), transparent 75%), radial-gradient(360px 240px at 0% 100%, rgba(40, 140, 190, 0.32), transparent 75%)",
        }}
      />

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-[48px] px-5 py-[56px] sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-[50px] lg:pb-[91px] lg:pt-[70px] xl:grid-cols-[620px_580px] xl:justify-between">
        <div>
          <p
            className={`${MONO} inline-flex rounded-[8px] border border-[#6D4AFF]/40 bg-[#6D4AFF]/20 px-[12px] py-[5px] text-[12.5px] font-medium leading-[19px] text-[#CFC4FF]`}
          >
            docs · educational revision
          </p>
          <h1
            className={`${POPPINS} mt-[18px] text-[42px] font-bold leading-[1.02] tracking-[-0.04em] text-white sm:text-[60px] lg:text-[56px] xl:text-[71px]`}
          >
            Developer documentation
          </h1>
          <p className="mt-[24px] text-[17px] leading-[29.5px] text-[#B4BACF] sm:text-[18.5px]">
            Explore the requirements for responsible healthcare system
            integration. Find reviewed technical documentation when it is
            published, and understand the approvals needed before testing or
            connecting systems.
          </p>

          <div className="mt-[28px] flex flex-wrap gap-[12px]">
            <SmoothHashLink
              href="#topics"
              className="inline-flex min-h-[50px] items-center gap-[12px] rounded-[10px] bg-white px-[22px] text-[15px] font-semibold text-[#0F1222] transition-colors hover:bg-[#ECE8FF]"
            >
              Browse developer documentation
              <ArrowRight className="h-[15px] w-[15px]" strokeWidth={2.2} aria-hidden="true" />
            </SmoothHashLink>
            <SmoothHashLink
              href="#integration-prerequisites"
              className="inline-flex min-h-[50px] items-center rounded-[10px] border border-white/20 px-[22px] text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Review integration prerequisites
            </SmoothHashLink>
          </div>

          <div className="mt-[22px] flex items-start gap-[14px] rounded-[14px] border border-white/10 bg-white/[0.06] px-[19px] py-[16px]">
            <TriangleAlert
              className="mt-[1px] h-[21px] w-[21px] shrink-0 text-[#FFB066]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <div className="text-[14.5px] leading-[23.5px]">
              <p className="font-semibold text-white">Documentation is not access</p>
              <p className="text-[#B4BACF]">
                Reading this guidance does not grant API credentials, sandbox
                access, production authorization or clinical permissions.
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#0A0D1A] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
          <div className="flex h-[40px] items-center gap-[7px] px-[14px]">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                aria-hidden="true"
                className="h-[11px] w-[11px] rounded-full bg-[#3A3D55]"
              />
            ))}
            <span className={`${MONO} ml-[10px] text-[12px] text-[#8B90A6]`}>status.md</span>
          </div>
          <div className="relative h-[200px] w-full sm:h-[230px]">
            <Image
              src={`${ASSETS}/hero-code-screen.webp`}
              alt="Laptop screen showing source code"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 580px, 100vw"
              className="object-cover"
            />
          </div>
          <div className={`${MONO} p-[18px] pt-[16px]`}>
            <dl className="flex flex-col gap-[8px]">
              {STATUS.map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-[12px] rounded-[8px] bg-white/[0.035] px-[10px] py-[7px] text-[13px] leading-[20px]"
                >
                  <dt className="text-[#B4BACF]">{row.key}</dt>
                  <dd className="text-right text-[#FFB066]">{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-[12px] px-[2px] text-[12px] leading-[16.5px] text-[#8B90A6]">
              No release-specific API reference, SDK package or environment
              access is verified for publication here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
