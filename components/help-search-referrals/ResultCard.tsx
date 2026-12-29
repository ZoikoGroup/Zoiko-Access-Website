import { Calendar, Globe, Info, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import type { HelpResult } from "./results";
import { POPPINS } from "./shared";

const UNASSIGNED: { icon: LucideIcon; text: string }[] = [
  { icon: Globe, text: "Country scope: not yet assigned" },
  { icon: Calendar, text: "Review date: not yet assigned" },
  { icon: ShieldCheck, text: "Owner: not yet assigned" },
];

export default function ResultCard({ result }: { result: HelpResult }) {
  const details = [{ icon: Users, text: result.audiences.join(", ") }, ...UNASSIGNED];
  const isCore = result.intent === "Core intent";

  return (
    <li className="flex flex-col gap-[14px] rounded-[26px] border border-[#E6E8F2] bg-white px-[20px] py-[20px] shadow-[0_10px_20px_-10px_rgba(22,36,90,0.25)] sm:flex-row sm:gap-[18px] sm:px-[24px]">
      <span
        className={`flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[19px] bg-gradient-to-br font-mono text-[13px] font-semibold text-white ${
          isCore ? "from-[#7657E8] to-[#263674]" : "from-[#4267D5] to-[#16245A]"
        }`}
      >
        {result.code}
      </span>
      <div className="min-w-0">
        <p className="text-[13px] font-semibold leading-[20px] text-[#6440D6]">
          {[result.type, result.topic, result.intent].join("  ·  ")}
        </p>
        <h3
          className={`${POPPINS} mt-[3px] text-[19px] font-semibold leading-[1.45] tracking-[-0.01em] text-[#16245A] sm:text-[20.5px]`}
        >
          {result.title}
        </h3>
        <p className="mt-[5px] text-[15px] leading-[25px] text-[#4A5270]">{result.description}</p>
        <ul className="mt-[12px] flex flex-wrap gap-[8px]">
          {details.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-[7px] rounded-full bg-[#F6F9FC] px-[10px] py-[5px] text-[13px] leading-[20px] text-[#4A5270]"
            >
              <Icon className="h-[12px] w-[12px] shrink-0" strokeWidth={2} aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
        <p className="mt-[11px] flex items-start gap-[7px] text-[13px] leading-[20px] text-[#667085]">
          <Info className="mt-[4px] h-[13px] w-[13px] shrink-0 text-[#B7791F]" strokeWidth={2} aria-hidden="true" />
          Article not yet published — specimen card, no destination link.
        </p>
      </div>
    </li>
  );
}
