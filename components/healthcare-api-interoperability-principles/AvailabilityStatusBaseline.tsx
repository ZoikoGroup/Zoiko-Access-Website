import Image from "next/image";
import { EyebrowPill, SECTION_ACCENT_GRADIENT } from "./shared";

const PRINCIPLES = [
  {
    icon: "/healthcare-api-interoperability-principles/icons/princ-1.svg",
    bg: "bg-[#6A0FA3]",
    title: "Define purpose and scope",
    body: "Every exchange starts from an authorized purpose and scope.",
  },
  {
    icon: "/healthcare-api-interoperability-principles/icons/princ-2.svg",
    bg: "bg-[#2D8BE0]",
    title: "Identify source and recipient",
    body: "The responsible source and recipient are always known.",
  },
  {
    icon: "/healthcare-api-interoperability-principles/icons/princ-3.svg",
    bg: "bg-[#4338CA]",
    title: "Protect information",
    body: "Only permitted information moves, with appropriate protection.",
  },
  {
    icon: "/healthcare-api-interoperability-principles/icons/princ-4.svg",
    bg: "bg-[#7B4FD8]",
    title: "Preserve evidence",
    body: "Receipt, review and action are recorded separately.",
  },
];

export default function AvailabilityStatusBaseline() {
  return (
    <section
      id="principles"
      className="w-full bg-white py-[50px] scroll-mt-[80px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] items-center">
          <div>
            <EyebrowPill label="Principles" />

            <h2 className="mt-[18px] font-[family-name:var(--font-poppins)] text-[36px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.04em] text-[#16213E]">
              Integration{" "}
              <span style={SECTION_ACCENT_GRADIENT}>principles</span>
            </h2>

            <p className="mt-[14px] text-[16px] leading-[26px] text-[#4C5672]">
              Define the purpose and authorized scope of an exchange, identify
              the
              <br className="hidden lg:block" /> responsible source and
              recipient, protect information, and preserve evidence
              <br className="hidden lg:block" /> of receipt, review and action.
            </p>

            <ol className="mt-[26px] flex flex-col gap-[12px]">
              {PRINCIPLES.map((item) => (
                <li
                  key={item.title}
                  className="flex items-center gap-[16px] rounded-[24px] border border-[#E6EAF2] bg-white px-[20px] py-[18px] shadow-[0px_10px_24px_0px_rgba(22,33,62,0.04)]"
                >
                  <span
                    className={`flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[18px] ${item.bg}`}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="h-[22px] w-[22px]"
                    />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold leading-[24px] text-[#16213E]">
                      {item.title}
                    </h3>
                    <p className="mt-[2px] text-[14.5px] leading-[23.2px] text-[#4C5672]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-[20px] flex items-start gap-[12px] rounded-[20px] bg-[#F1EFFF] px-[22px] py-[18px]">
              <Image
                src="/healthcare-api-interoperability-principles/icons/info-note.svg"
                alt=""
                width={22}
                height={22}
                unoptimized
                className="mt-[2px] h-[22px] w-[22px] shrink-0"
              />
              <p className="text-[14.5px] leading-[23.2px] text-[#2E2780]">
                These principles are educational. They do not establish an
                available API, supported standard, test account or production
                approval.
              </p>
            </div>
          </div>

          <div
            className="relative h-[420px] sm:h-[520px] w-full overflow-hidden rounded-[36px]"
            style={{
              backgroundImage:
                "linear-gradient(150deg, rgba(79, 15, 163, 1) 0%, rgba(67, 56, 202, 1) 100%)",
            }}
          >
            <Image
              src="/healthcare-api-interoperability-principles/principles-photo.webp"
              alt="Engineers collaborating on a system design"
              fill
              sizes="(max-width: 1024px) 100vw, 650px"
              className="object-cover"
            />
            <div className="absolute bottom-[22px] left-[22px] right-[22px] rounded-[22px] bg-white/90 px-[18px] py-[18px] backdrop-blur-[10px]">
              <p className="text-[14px] leading-[22.4px] text-[#16213E]">
                Clinical and legal responsibility stays with authorized
                organizations and professionals — viewing this page grants no
                permission.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
