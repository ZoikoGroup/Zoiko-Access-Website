import Image from "next/image";
import { fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

type RoleItem = {
  title: string;
  icon: string;
  body: string;
  notImplied: string;
};

const ROLES: RoleItem[] = [
  {
    title: "Scheduler / facility",
    icon: "/patient-access/icon-role-scheduler.svg",
    body: "Source capacity, offered times, confirmation, effective changes and cancellation under local rules.",
    notImplied: "A global shared schedule or guaranteed slot.",
  },
  {
    title: "Clinic administrator",
    icon: "/patient-access/icon-role-admin.svg",
    body: "Scope, local policies, supported request channels, operational ownership.",
    notImplied: "Automatic clinical judgment or universal facilities.",
  },
  {
    title: "Clinician",
    icon: "/patient-access/icon-role-clinician.svg",
    body: "Clinical need, urgency, review and referral decisions under professional authority.",
    notImplied: "A website determining priority.",
  },
  {
    title: "Patient",
    icon: "/patient-access/icon-role-patient.svg",
    body: "Participates in approved request and follow-up; receives information through permitted channels.",
    notImplied: "Eligibility or guaranteed appointment.",
  },
  {
    title: "Caregiver / proxy",
    icon: "/patient-access/icon-role-caregiver.svg",
    body: "May help only where valid delegation, representation and local permission are established.",
    notImplied: "Automatic access, matching or consent.",
  },
  {
    title: "Platform coordinator",
    icon: "/patient-access/icon-role-coordinator.svg",
    body: "Proposed permissioned routing and source-reported status relay within approved scope.",
    notImplied: "Ownership of inventory, booking, clinical need or records.",
  },
];

export default function RolesAndPrivacy() {
  return (
    <section id="roles-privacy" className={`scroll-mt-24 ${fontPoppins}`}>
      <NumberedSectionHeader
        number="09"
        eyebrow="Roles & privacy"
        title="The right role has the right responsibility."
        lead="An authorized scheduling pathway depends on local rules and delegated permissions. The website explains the roles; it does not verify identity or establish clinical privileges."
      />

      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ROLES.map((role) => (
          <div
            key={role.title}
            className="flex flex-col justify-between rounded-[22px] border border-[#E3E8F1] bg-white p-[22px] shadow-[0_8px_22px_rgba(36,59,115,0.03)]"
          >
            <div>
              <div className="flex items-center gap-3">
                <Image
                  src={role.icon}
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 shrink-0"
                />
                <h3 className="text-[15px] font-bold leading-[1.35] text-[#243B73]">
                  {role.title}
                </h3>
              </div>

              <p className="mt-3.5 text-[13.5px] leading-[1.6] text-[#4E5D7C]">
                {role.body}
              </p>
            </div>

            <div className="mt-4 border-t border-[#EDF1F8] pt-3.5">
              <p className="text-[12.5px] leading-[1.55] text-[#5B6886]">
                <span className="font-semibold text-[#243B73]">
                  Does not imply:{" "}
                </span>
                {role.notImplied}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-start gap-3.5 rounded-[18px] border border-[#F1D9A8] bg-[#FFF5E2] p-5">
        <Image
          src="/patient-access/icon-role-privacy.svg"
          alt=""
          width={24}
          height={24}
          className="mt-0.5 h-6 w-6 shrink-0"
        />
        <p className="text-[13.5px] leading-[1.65] text-[#664A1D]">
          <span className="font-bold text-[#4D3610]">Privacy. </span>
          Do not share patient, appointment, referral or health information on
          this page. If you need help with care or an existing appointment, use
          your responsible facility&apos;s approved channels. For emergencies,
          use the appropriate emergency services in your location.
        </p>
      </div>
    </section>
  );
}
