import Image from "next/image";
import { GRADIENT_TEXT_LIGHT, PillEyebrow } from "./shared";

const FAQS = [
  {
    q: "Can a caregiver see someone’s health information?",
    a: "Not automatically. A verified representative authority, approved purpose and specific scope may be required.",
    defaultOpen: true,
  },
  {
    q: "Does selecting a country mean I consented?",
    a: "No. Country preference provides informational context. It does not establish consent, identity, legal jurisdiction or entitlement.",
    defaultOpen: true,
  },
  {
    q: "Does Zoiko Access hold my medical records?",
    a: "This public page does not provide clinical records. A provider or other authorized institution may hold its own source records; actual handling depends on the service and applicable notice.",
    defaultOpen: false,
  },
  {
    q: "Can I ask for my information to be deleted?",
    a: "You may be able to request deletion through the responsible organization where applicable. Limits and retention duties may apply. This page does not submit or guarantee deletion.",
    defaultOpen: false,
  },
  {
    q: "Does “request sent” mean it was approved?",
    a: "No. Dispatch, receipt, verification, decision and action are distinct. Only the responsible source can confirm its decision.",
    defaultOpen: false,
  },
  {
    q: "Is signing in the same as permission?",
    a: "No. Authentication proves identity to a service; authorization independently determines permitted actions and resources.",
    defaultOpen: false,
  },
  {
    q: "Can I grant a caregiver permission here?",
    a: "No. This is informational guidance. Use a separately authorized service if available and verified.",
    defaultOpen: false,
  },
  {
    q: "Where can I read the privacy notice?",
    a: "Use the applicable published notice if verified for the responsible organization and service. If unavailable, this page explains that clearly.",
    defaultOpen: false,
  },
  {
    q: "Can I change cookie or marketing preferences here?",
    a: "No. Those controls, where available, are separate from care, delegation and privacy rights.",
    defaultOpen: false,
  },
  {
    q: "Can I submit a complaint or medical details here?",
    a: "No. Use an independently verified privacy or help channel for its stated purpose; do not enter sensitive information here.",
    defaultOpen: false,
  },
  {
    q: "What if I need urgent medical help?",
    a: "This page is not an emergency service. Use appropriate local emergency or clinical services.",
    defaultOpen: false,
  },
];

const SCENARIOS = [
  {
    exception: "No context selected",
    response: "Global education; explain optional selection.",
    owner: "Content",
  },
  {
    exception: "No notice profile",
    response: "No verified notice; no regional substitution.",
    owner: "Legal / content",
  },
  {
    exception: "Notice unavailable",
    response: "Source temporarily unavailable; education remains.",
    owner: "Web / Legal",
  },
  {
    exception: "Wrong controller or service",
    response: "Suppress links; no self-assigned legal applicability.",
    owner: "Privacy / Legal",
  },
  {
    exception: "Multiple scopes",
    response: "List distinct approved scopes; no automatic eligibility.",
    owner: "Privacy / Legal",
  },
  {
    exception: "Expired or withdrawn notice",
    response: "Remove stale claim and link; approved fallback.",
    owner: "Publication owner",
  },
  {
    exception: "Missing privacy contact",
    response: "No fake email or link; verified support information only.",
    owner: "Privacy / support",
  },
  {
    exception: "No rights channel",
    response: "No submission; explicit unavailable state.",
    owner: "Privacy",
  },
  {
    exception: "Unverified authority",
    response: "No regulator link or endorsement.",
    owner: "Legal",
  },
  {
    exception: "Permission denied / conflict elsewhere",
    response: "No positive access; responsible organization review.",
    owner: "Source / service",
  },
  {
    exception: "Urgent or sensitive submission attempt",
    response: "No fields; direct to responsible verified route, urgent care separately.",
    owner: "Safety / support",
  },
];

export default function PrivacyFaq() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[704px_1fr] gap-[20px] lg:gap-[60px] items-end">
          <div>
            <PillEyebrow>FAQ</PillEyebrow>
            <h2 className="mt-[16px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#16245A]">
              Answers, <span style={GRADIENT_TEXT_LIGHT}>first</span>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[17.5px] leading-[28px] text-[#5B6678] lg:justify-self-end lg:pb-[6px]">
            Every answer is written out on the page.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 lg:grid-cols-[489px_1fr] gap-[28px] lg:gap-[36px] items-start">
          <div
            className="relative h-[340px] sm:h-[440px] lg:h-[520px] overflow-hidden rounded-[32px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(118, 87, 232, 1) 0%, rgba(36, 59, 115, 1) 100%)",
            }}
          >
            <Image
              src="/privacy-permissions/pp-faq.webp"
              alt="A clinician explaining information to a patient"
              fill
              sizes="(max-width: 1024px) 100vw, 489px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[10px]">
            {FAQS.map((item) => (
              <details
                key={item.q}
                open={item.defaultOpen}
                className="group rounded-[20px] border border-[#ECE7FB] bg-white open:border-[#D6CCF7] open:shadow-[0px_16px_36px_0px_rgba(36,59,115,0.08)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-[16px] px-[22px] py-[18px] [&::-webkit-details-marker]:hidden">
                  <span className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[24px] text-[#16245A]">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[16px] bg-[#EEE9FD] font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-none text-[#7657E8] transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="px-[22px] pb-[20px]">
                  <p className="text-[15px] leading-[24px] text-[#273444]">
                    {item.a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>

        <details className="group mt-[28px] overflow-hidden rounded-[24px] border border-[#ECE7FB] bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between px-[24px] py-[20px] [&::-webkit-details-marker]:hidden">
            <span className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold leading-[26px] text-[#16245A]">
              Missing, invalid and failure scenarios
            </span>
            <span
              aria-hidden="true"
              className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-none text-[#7657E8] transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-t border-[#F0ECFB]">
                  <th className="w-[31.8%] px-[24px] py-[12px] text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#5B6678]">
                    Exception
                  </th>
                  <th className="w-[51.2%] px-[24px] py-[12px] text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#5B6678]">
                    Public response
                  </th>
                  <th className="w-[17%] px-[24px] py-[12px] text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#5B6678]">
                    Owner
                  </th>
                </tr>
              </thead>
              <tbody>
                {SCENARIOS.map((row) => (
                  <tr
                    key={row.exception}
                    className="border-t border-[#F0ECFB]"
                  >
                    <th
                      scope="row"
                      className="px-[24px] py-[12px] text-[14px] font-semibold leading-[22.4px] text-[#16245A]"
                    >
                      {row.exception}
                    </th>
                    <td className="px-[24px] py-[12px] text-[14px] leading-[22.4px] text-[#273444]">
                      {row.response}
                    </td>
                    <td className="px-[24px] py-[12px] text-[14px] leading-[22.4px] text-[#273444]">
                      {row.owner}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}
