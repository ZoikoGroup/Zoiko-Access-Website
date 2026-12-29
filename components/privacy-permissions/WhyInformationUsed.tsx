import Image from "next/image";
import { GLASS_CARD, GRADIENT_TEXT_LIGHT, PillEyebrow } from "./shared";

const PURPOSES = [
  {
    icon: "/privacy-permissions/icons/purp-1.svg",
    title: "Service administration",
    body: "Operate a separately authorized service and its necessary support.",
  },
  {
    icon: "/privacy-permissions/icons/purp-2.svg",
    title: "Coordination",
    body: "Support an approved information exchange or next step within a defined scope.",
  },
  {
    icon: "/privacy-permissions/icons/purp-3.svg",
    title: "Communications",
    body: "Provide necessary service messages, and separate optional communications where allowed.",
  },
  {
    icon: "/privacy-permissions/icons/purp-4.svg",
    title: "Applicable legal obligations",
    body: "Meet specific requirements set by the responsible organization under applicable rules.",
  },
];

const CHOICES = [
  {
    term: "Optional communication preferences",
    desc: "Managed through an approved preference service, if available. No marketing opt-in here.",
  },
  {
    term: "Consent where applicable",
    desc: "Specific agreement and scope through the responsible organization. No public consent checkboxes.",
  },
  {
    term: "Delegation",
    desc: "Verified authority for another person to act within scope, through a separate approved service.",
  },
  {
    term: "Clinical obligations",
    desc: "Provider responsibilities under applicable arrangements — ask the responsible provider.",
  },
  {
    term: "Signing in",
    desc: "Identity verification for an approved account. Authentication is not resource authorization.",
  },
];

export default function WhyInformationUsed() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[704px_1fr] gap-[20px] lg:gap-[60px] items-end">
          <div>
            <PillEyebrow>Purposes &amp; choices</PillEyebrow>
            <h2 className="mt-[16px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#16245A]">
              Why information{" "}
              <span style={GRADIENT_TEXT_LIGHT}>may be used</span>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[17.5px] leading-[28px] text-[#5B6678] lg:pb-[6px]">
            Each actual purpose and applicable basis need validation by the
            responsible organization.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 lg:grid-cols-2 gap-[24px] items-stretch">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
            {PURPOSES.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-[24px] border border-[#ECE7FB] bg-white p-[22px]"
              >
                <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[14px] bg-[#EEE9FD]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="h-[22px] w-[22px]"
                  />
                </div>
                <h3 className="mt-[12px] font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[24px] text-[#16245A]">
                  {item.title}
                </h3>
                <p className="mt-[4px] text-[14px] leading-[25.6px] text-[#273444]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div
            className="flex flex-col rounded-[28px] border p-[24px] sm:p-[28px]"
            style={GLASS_CARD}
          >
            <h3 className="font-[family-name:var(--font-poppins)] text-[20px] sm:text-[22px] font-semibold leading-[30px] text-[#16245A]">
              A choice is not the same as a permission
            </h3>
            <dl className="mt-[14px] flex flex-col">
              {CHOICES.map((row) => (
                <div
                  key={row.term}
                  className="grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-[6px] sm:gap-[14px] border-t border-[#7657E8]/15 py-[14px]"
                >
                  <dt className="text-[14.5px] font-semibold leading-[23.2px] text-[#16245A]">
                    {row.term}
                  </dt>
                  <dd className="text-[14px] leading-[22.4px] text-[#273444]">
                    {row.desc}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-[14px] text-[13px] leading-[20.8px] text-[#5B6678]">
              Service notices, consent, delegation, marketing and sign-in stay
              independent — no bundled controls or default opt-ins.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
