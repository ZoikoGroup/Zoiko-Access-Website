import Image from "next/image";
import {
  BLUEPRINT_BG,
  BlueprintCorners,
  MARKER_UNDERLINE,
  SectionCodeBadge,
} from "./shared";

const ACTORS = [
  {
    icon: "/implementation-guidance/icons/sec-1.svg",
    title: "Sponsor",
    body: "Owns mandate and business purpose; no entitlement to clinical records.",
  },
  {
    icon: "/implementation-guidance/icons/sec-2.svg",
    title: "Source organization",
    body: "Owns the source record and approved disclosure; corrects and versions source data.",
  },
  {
    icon: "/implementation-guidance/icons/sec-3.svg",
    title: "Integrator",
    body: "Implements the agreed scoped contract and transmits permitted information; no clinical decision.",
  },
  {
    icon: "/implementation-guidance/icons/sec-4.svg",
    title: "Receiving organization",
    body: "Validates identity and meaning, acknowledges, accepts or declines and owns the next decision.",
  },
  {
    icon: "/implementation-guidance/icons/sec-5.svg",
    title: "Clinical professional",
    body: "Interprets and decides care within authorized role; transport does not establish review.",
  },
  {
    icon: "/implementation-guidance/icons/sec-6.svg",
    title: "Patient / representative",
    body: "Participates through a separately authorized route; relationship or role does not grant access.",
  },
];

export default function AuthoritySection() {
  return (
    <section className="w-full py-[50px]" style={BLUEPRINT_BG}>
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[640px_1fr] gap-[20px] lg:gap-[60px] items-end">
          <div>
            <SectionCodeBadge code="A11" label="Authority" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              Connect systems without <br className="hidden sm:inline" />
              <span style={MARKER_UNDERLINE}>
                moving clinical responsibility
              </span>
            </h2>
          </div>
          <p className="max-w-[560px] lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            The source stays authoritative; the receiver owns its next decision.
          </p>
        </div>

        <div className="relative mt-[34px] overflow-x-auto rounded-[14px] border border-[#CFDAF5] bg-white p-[20px] sm:p-[26px]">
          <BlueprintCorners />
          <Image
            src="/implementation-guidance/icons/authority-diagram.svg"
            alt="Conceptual diagram connecting Authoritative source, Approved interface, and Responsible receiver"
            width={1287}
            height={386}
            unoptimized
            className="w-full min-w-[680px] h-auto"
          />
        </div>

        <div className="mt-[20px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px]">
          {ACTORS.map((actor) => (
            <div
              key={actor.title}
              className="flex flex-col gap-[6px] rounded-[14px] border border-[#CFDAF5] bg-white p-[20px]"
            >
              <div className="flex items-center gap-[10px]">
                <Image
                  src={actor.icon}
                  alt=""
                  width={20}
                  height={22}
                  unoptimized
                  className="h-[22px] w-[20px] shrink-0"
                />
                <h3 className="font-[family-name:var(--font-poppins)] text-[15.5px] font-semibold text-[#0E1A3D]">
                  {actor.title}
                </h3>
              </div>
              <p className="text-[14px] leading-[25.6px] text-[#44506B]">
                {actor.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
