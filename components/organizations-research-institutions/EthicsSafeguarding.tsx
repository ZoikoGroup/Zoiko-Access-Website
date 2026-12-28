import Image from "next/image";
import { fontPoppins } from "@/components/find-care/fonts";
import { Eyebrow } from "./shared";

const SAFEGUARDS = [
  {
    icon: "/organizations-research-institutions/icons/eth-1.svg",
    title: "Ethics review",
    desc: "Appropriate independent review may be required, depending on the study and jurisdiction. Verify the determination and its scope.",
  },
  {
    icon: "/organizations-research-institutions/icons/eth-2.svg",
    title: "Participant rights",
    desc: "Identify applicable rights, information requirements, choices and avenues for questions with the responsible study organization.",
  },
  {
    icon: "/organizations-research-institutions/icons/eth-3.svg",
    title: "Withdrawal",
    desc: "Withdrawal procedures and their effect on prior use depend on approved study arrangements and applicable rules. This page can’t submit a withdrawal or promise retrospective deletion.",
  },
  {
    icon: "/organizations-research-institutions/icons/eth-4.svg",
    title: "Representation & vulnerability",
    desc: "Validate any representative authority and required additional protections through the responsible approved process. No assumption of capacity or permission.",
  },
  {
    icon: "/organizations-research-institutions/icons/eth-5.svg",
    title: "Safeguarding",
    desc: "Establish accountable procedures for potential harm or concerns, including local escalation by the responsible organization.",
  },
  {
    icon: "/organizations-research-institutions/icons/eth-6.svg",
    title: "Clinical separation",
    desc: "Clinical judgment and care decisions stay with authorized clinicians; research participation is not a treatment recommendation.",
  },
];

export default function EthicsSafeguarding() {
  return (
    <section id="ethics" className="w-full bg-[#F6F9FC] py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="mb-[40px]">
          <div className="mb-[16px]">
            <Eyebrow>Ethics &amp; safeguards</Eyebrow>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[56px] items-end">
            <h2
              className={`${fontPoppins} text-[30px] sm:text-[36px] font-semibold leading-[43.2px] tracking-[-0.02em] text-[#16245A] xl:whitespace-nowrap`}
            >
              Independent review and
              <br className="hidden xl:inline" /> participant protection
            </h2>
            <p className="text-[17px] font-normal leading-[27.2px] text-[#5B6678]">
              No study is approved, recruited or managed by this public page.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[520px_1fr] xl:grid-cols-[554px_1fr] gap-8 lg:gap-[36px] items-stretch">
          {/* Left Lab Figure */}
          <figure
            className="relative rounded-[24px] overflow-hidden min-h-[400px] lg:min-h-[620px]"
            style={{
              background:
                "linear-gradient(140deg, rgba(53, 80, 184, 1) 0%, rgba(22, 36, 90, 1) 100%)",
            }}
          >
            <Image
              src="/organizations-research-institutions/ri-ethics-lab.webp"
              alt="Researcher working carefully in a laboratory"
              fill
              sizes="(max-width: 1024px) 100vw, 554px"
              className="object-cover"
            />
            <figcaption className="absolute left-[18px] right-[18px] bottom-[18px] bg-[#0F1A44]/[0.82] backdrop-blur-[6px] rounded-[14px] px-[16px] py-[14px] text-[13.5px] font-normal leading-[21.6px] text-white">
              Research participation is never a treatment recommendation. Clinical
              decisions stay with authorized clinicians.
            </figcaption>
          </figure>

          {/* Right 6 Cards + Notice */}
          <div className="flex flex-col justify-between gap-[16px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
              {SAFEGUARDS.map((item) => (
                <article
                  key={item.title}
                  className="bg-white border border-[#E3E8F2] rounded-[18px] p-[20px] flex flex-col gap-[8px]"
                >
                  <div className="flex items-center gap-[10px]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={22}
                      className="w-[20px] h-[22px] shrink-0"
                    />
                    <h3
                      className={`${fontPoppins} text-[16.5px] font-semibold leading-[22.27px] text-[#16245A]`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[14px] font-normal leading-[22.4px] text-[#5B6678]">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>

            <div className="bg-[#FFF7F5] border border-[#F0B8AB] rounded-[16px] px-[20px] py-[18px] flex items-start gap-[12px]">
              <Image
                src="/organizations-research-institutions/icons/eth-notice.svg"
                alt=""
                width={22}
                height={22}
                className="w-[22px] h-[22px] shrink-0 mt-[2px]"
              />
              <div>
                <div className="text-[12px] font-bold leading-[19.2px] tracking-[0.12em] uppercase text-[#7E2A1D] mb-1">
                  Participant notice
                </div>
                <p className="text-[14px] font-normal leading-[22.4px] text-[#7E2A1D]">
                  If you have a question about a specific study or your rights,
                  use the responsible institution’s verified study or privacy
                  channel, where available. Do not enter personal or medical
                  information here. For urgent care, use local clinical or
                  emergency services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
