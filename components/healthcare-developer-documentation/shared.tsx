import Image from "next/image";
import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export const ASSETS = "/healthcare-developer-documentation";
export const POPPINS = "font-[family-name:var(--font-poppins)]";
export const MONO = "font-[family-name:var(--font-jetbrains-mono)]";
export const CARD =
  "rounded-[16px] border border-[#ECEDF3] bg-white shadow-[0_8px_16px_-6px_rgba(15,18,34,0.16)]";

interface DocSectionProps {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** The first section sits at the top of the column, without a divider. */
  first?: boolean;
  children: ReactNode;
}

export function DocSection({
  id,
  title,
  description,
  image,
  imageAlt,
  first = false,
  children,
}: DocSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-[72px] pb-[50px] lg:scroll-mt-[117px] ${
        first ? "" : "border-t border-[#EFEDF5] pt-[50px]"
      }`}
    >
      <div className="mb-[28px] flex flex-col gap-[24px] md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 max-w-[664px]">
          <p className={`${MONO} text-[12px] font-semibold leading-[20px] text-[#6D4AFF]`}>
            <span aria-hidden="true" className="mr-[8px] text-[#B7A6FF]">
              #
            </span>
            {id}
          </p>
          <h2
            id={`${id}-title`}
            className={`${POPPINS} mt-[8px] text-[30px] font-bold leading-[1.15] tracking-[-0.035em] text-[#0F1222] sm:text-[40px]`}
          >
            {title}
          </h2>
          <p className="mt-[8px] text-[16.5px] leading-[27px] text-[#4A5068]">
            {description}
          </p>
        </div>

        <div className="relative h-[190px] w-full max-w-[340px] shrink-0 overflow-hidden rounded-[18px] shadow-[0_16px_32px_-10px_rgba(15,18,34,0.28)] md:w-[260px] xl:w-[340px]">
          <Image
            src={`${ASSETS}/${image}`}
            alt={imageAlt}
            fill
            sizes="340px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-[#0F1222]/65"
          />
          <span
            aria-hidden="true"
            className={`${MONO} absolute bottom-[12px] left-[14px] rounded-[6px] bg-[#6D4AFF]/90 px-[9px] py-[3px] text-[11.5px] font-semibold leading-[17px] text-white`}
          >
            # {id}
          </span>
        </div>
      </div>
      {children}
    </section>
  );
}

export function IconTile({ icon: Icon, size = 40 }: { icon: LucideIcon; size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-[10px] bg-[#F2EFFF] text-[#6D4AFF]"
      style={{ width: size, height: size }}
    >
      <Icon className="h-[20px] w-[20px]" strokeWidth={1.7} aria-hidden="true" />
    </span>
  );
}

export interface ConceptCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function ConceptGrid({ items }: { items: ConceptCard[] }) {
  return (
    <ul className="grid grid-cols-1 gap-[13px] sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className={`${CARD} p-[20px] pb-[18px]`}>
          <IconTile icon={item.icon} />
          <h3
            className={`${POPPINS} mt-[10px] text-[16.5px] font-semibold leading-[26px] text-[#0F1222]`}
          >
            {item.title}
          </h3>
          <p className="mt-[3px] text-[14px] leading-[25.5px] text-[#4A5068]">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  );
}

const CALLOUT_TONES = {
  info: { box: "bg-[#F2EFFF] text-[#3B2A9B]", icon: "text-[#6D4AFF]" },
  warning: { box: "bg-[#FFF7EA] text-[#6B4A12]", icon: "text-[#C77F12]" },
  danger: { box: "bg-[#FFF1EE] text-[#7E2A1E]", icon: "text-[#D6402B]" },
  dark: { box: "bg-[#0F1222] text-[#C3C8DA]", icon: "text-[#FFB066]" },
};

interface CalloutProps {
  tone: keyof typeof CALLOUT_TONES;
  icon: LucideIcon;
  label?: string;
  children: ReactNode;
}

export function Callout({ tone, icon: Icon, label, children }: CalloutProps) {
  const styles = CALLOUT_TONES[tone];
  return (
    <div
      className={`mt-[15px] flex items-start gap-[13px] rounded-[14px] px-[19px] py-[16px] text-[14.5px] leading-[23px] ${styles.box}`}
    >
      <Icon
        className={`mt-[1px] h-[20px] w-[20px] shrink-0 ${styles.icon}`}
        strokeWidth={1.8}
        aria-hidden="true"
      />
      <div>
        {label ? (
          <p
            className={`${MONO} text-[12px] font-semibold uppercase leading-[18px] tracking-[0.06em] ${
              tone === "dark" ? "text-[#FFB066]" : ""
            }`}
          >
            {label}
          </p>
        ) : null}
        <p>{children}</p>
      </div>
    </div>
  );
}

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col gap-[22px] rounded-[18px] border border-[#ECEDF3] bg-[#FBFBFD] p-[28px] shadow-[0_8px_16px_-6px_rgba(15,18,34,0.12)] md:flex-row md:items-center">
      <span className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[16px] border border-[#ECEDF3] bg-white text-[#8B90A6]">
        <Icon className="h-[28px] w-[28px]" strokeWidth={1.7} aria-hidden="true" />
      </span>
      <div className="flex-1">
        <h3
          className={`${POPPINS} text-[20px] font-semibold leading-[30px] tracking-[-0.01em] text-[#0F1222]`}
        >
          {title}
        </h3>
        <p className="mt-[8px] text-[14.5px] leading-[23px] text-[#4A5068]">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="mt-[22px] inline-flex items-center gap-[8px] text-[14.5px] font-semibold leading-[24px] text-[#4F2FD6] hover:underline"
    >
      {children}
      <ArrowRight className="h-[15px] w-[15px]" strokeWidth={2.2} aria-hidden="true" />
    </Link>
  );
}
