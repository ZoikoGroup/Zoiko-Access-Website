import Image from "next/image";
import { fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

const CARDS = [
  {
    title: "Multiple entry points",
    description:
      "Identify approved entry information with responsible facility and service context.",
    note: "Not a universal provider directory.",
    icon: "/patient-access/icon-challenge-entry.svg",
    noteIcon: "/patient-access/icon-challenge-entry-note.svg",
    variant: "light",
  },
  {
    title: "Unclear appointment state",
    description:
      "Distinguish requests, source offers, confirmation and communicated outcomes.",
    note: "No inferred availability.",
    icon: "/patient-access/icon-challenge-state.svg",
    noteIcon: "/patient-access/icon-challenge-state-note.svg",
    variant: "lavender",
  },
  {
    title: "Disconnected changes",
    description:
      "Carry source-reported decisions and provenance through approved follow-up.",
    note: "No update based on intent alone.",
    icon: "/patient-access/icon-challenge-changes.svg",
    noteIcon: "/patient-access/icon-challenge-changes-note.svg",
    variant: "dark",
  },
] as const;

export default function AccessChallenges() {
  return (
    <section id="access-challenges" className="scroll-mt-24">
      <NumberedSectionHeader
        number="02"
        eyebrow="Access challenges"
        title="Clarify the access journey."
        lead="Healthcare institutions often manage different entry points and independent schedules. The design should make responsibility and evidence clearer rather than take control of their inventory."
      />

      <div className="mt-8 grid grid-cols-1 gap-[18px] md:grid-cols-2">
        {/* Top-Left Photo Card */}
        <div className="relative min-h-[280px] overflow-hidden rounded-[22px] bg-[#2C2BFA] md:min-h-[300px]">
          <Image
            src="/patient-access/challenges-entry-points.webp"
            alt="Different entry points, independent schedules"
            fill
            sizes="(min-width: 1024px) 464px, 100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,43,87,0)_30%,rgba(26,43,87,0.92)_100%)]"
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full flex-col justify-end p-[26px]">
            <h3
              className={`${fontPoppins} text-[18px] font-bold leading-[23.4px] tracking-[-0.02em] text-white`}
            >
              Different entry points, independent schedules
            </h3>
            <p
              className={`${fontPoppins} pt-2 text-[13.5px] font-normal leading-[21.6px] text-[#E6ECFF]`}
            >
              Each facility keeps its own inventory and rules.
            </p>
          </div>
        </div>

        {/* Remaining 3 Cards */}
        {CARDS.map((card) => {
          const isDark = card.variant === "dark";
          const isLavender = card.variant === "lavender";
          return (
            <div
              key={card.title}
              className={`flex flex-col justify-between rounded-[22px] border p-6 ${
                isDark
                  ? "border-[#243B73] bg-[#243B73] text-white"
                  : isLavender
                    ? "border-[#E1D9FD] bg-[linear-gradient(160deg,#F5F2FF_0%,#ECE6FE_100%)]"
                    : "border-[#E3E8F1] bg-white"
              }`}
            >
              <div>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-[14px] ${
                    isDark ? "bg-white/[0.14]" : "bg-[#EEEAFE]"
                  }`}
                >
                  <Image
                    src={card.icon}
                    alt=""
                    width={22}
                    height={22}
                    aria-hidden="true"
                  />
                </div>
                <h3
                  className={`${fontPoppins} pt-4 text-[18px] font-bold leading-[23.4px] tracking-[-0.02em] ${
                    isDark ? "text-white" : "text-[#243B73]"
                  }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`${fontPoppins} pt-2 text-[13.5px] font-normal leading-[21.6px] ${
                    isDark ? "text-[#DCE3FA]" : "text-[#5B6678]"
                  }`}
                >
                  {card.description}
                </p>
              </div>

              <div
                className={`mt-6 flex items-center gap-2 border-t pt-3.5 ${
                  isDark ? "border-white/15" : "border-[#E3E8F1]"
                }`}
              >
                <Image
                  src={card.noteIcon}
                  alt=""
                  width={15}
                  height={15}
                  aria-hidden="true"
                />
                <span
                  className={`${fontPoppins} text-[12.5px] font-normal leading-[20px] ${
                    isDark ? "text-[#C9D4FF]" : "text-[#273444]"
                  }`}
                >
                  {card.note}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
