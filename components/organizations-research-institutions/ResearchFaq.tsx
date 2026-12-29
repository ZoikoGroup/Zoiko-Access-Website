import Image from "next/image";
import { fontPoppins } from "@/components/find-care/fonts";
import { Eyebrow } from "./shared";

const FAQS = [
  {
    q: "What is responsible healthcare research collaboration?",
    a: "Institution-specific evaluation of a defined research purpose, applicable authority, ethics, rights, source stewardship and safeguards before any authorized use.",
    open: true,
  },
  {
    q: "Can I access direct patient records here?",
    a: "No. This page provides information only; it does not offer record access, search or upload.",
    open: true,
  },
  {
    q: "What is available today?",
    a: "Educational guidance. No dataset, recruitment, study enrollment or research portal is offered by this page.",
  },
  {
    q: "Does university affiliation grant access?",
    a: "No. Affiliation does not replace separate study, authority, custody, ethics, role and security decisions.",
  },
  {
    q: "Does this page mean a study is ethics-approved?",
    a: "No. Applicable independent review must be determined and documented for the specific study.",
  },
  {
    q: "Who decides whether data may be released?",
    a: "The responsible custodian and authorized decision-makers within approved scope and applicable rules. Ethics or sponsorship alone does not authorize access.",
  },
  {
    q: "Does consent automatically grant research access?",
    a: "No. Applicable basis, scope, rights and other required approvals must be assessed separately.",
  },
  {
    q: "Can I join a study or withdraw here?",
    a: "No. Use the responsible study institution’s verified channels where available; effects of withdrawal depend on applicable arrangements.",
  },
  {
    q: "Is aggregate data always safe to publish?",
    a: "No. Output release requires appropriate authorization and disclosure review; aggregation alone does not guarantee safety.",
  },
  {
    q: "Can researchers collaborate across countries?",
    a: "Only where separately reviewed and authorized under applicable arrangements, source scope and transfer restrictions.",
  },
  {
    q: "Can we discuss a research program?",
    a: "A separate approved staffed business route may be offered when validated. Until then, explore the governance and organization pathways.",
  },
];

export default function ResearchFaq() {
  return (
    <section className="w-full bg-[#F6F9FC] py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="mb-[40px]">
          <div className="mb-[16px]">
            <Eyebrow>FAQ</Eyebrow>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[56px] items-end">
            <h2
              className={`${fontPoppins} text-[30px] sm:text-[36px] font-semibold leading-[43.2px] tracking-[-0.02em] text-[#16245A]`}
            >
              Questions, answered first
            </h2>
            <p className="text-[17px] font-normal leading-[27.2px] text-[#5B6678]">
              Clear answers about what this page does — and doesn’t — offer.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[460px_1fr] xl:grid-cols-[522px_1fr] gap-8 lg:gap-[36px] items-start">
          {/* Left Microscope Photo */}
          <div
            className="relative h-[380px] sm:h-[460px] w-full rounded-[24px] overflow-hidden"
            style={{
              background:
                "linear-gradient(140deg, rgba(53, 80, 184, 1) 0%, rgba(22, 36, 90, 1) 100%)",
            }}
          >
            <Image
              src="/organizations-research-institutions/ri-faq-microscope.webp"
              alt="Scientist examining a sample under a microscope"
              fill
              sizes="(max-width: 1024px) 100vw, 522px"
              className="object-cover"
            />
          </div>

          {/* Right Accordion List */}
          <div className="border-t border-[#E3E8F2]">
            {FAQS.map((item) => (
              <details
                key={item.q}
                open={item.open}
                className="group border-b border-[#E3E8F2]"
              >
                <summary className="list-none py-[18px] px-[4px] flex items-center justify-between gap-4 cursor-pointer [&::-webkit-details-marker]:hidden">
                  <span
                    className={`${fontPoppins} text-[16px] font-semibold leading-[24px] text-[#16245A]`}
                  >
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`${fontPoppins} text-[20px] font-semibold leading-none text-[#7657E8] shrink-0 transition-transform duration-200 group-open:rotate-45`}
                  >
                    +
                  </span>
                </summary>
                <p className="pb-[18px] pl-[4px] pr-[40px] text-[15px] font-normal leading-[24px] text-[#273444]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
