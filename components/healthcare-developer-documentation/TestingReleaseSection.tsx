import { SquareTerminal } from "lucide-react";
import { Callout, CARD, DocSection, POPPINS } from "./shared";

const EXPECTATIONS = [
  {
    title: "Synthetic testing",
    description:
      "Approved synthetic fixtures and a separately authorized test environment — no real health information.",
  },
  {
    title: "Positive scenarios",
    description:
      "Verify contract fields, permitted scope, response interpretation and evidence.",
  },
  {
    title: "Negative scenarios",
    description:
      "Invalid input, denied scope, duplicate, out-of-order event, timeout, correction and failure.",
  },
  {
    title: "Environment boundary",
    description: "Exact verified environment, access owner, restrictions and expiry.",
  },
  {
    title: "Release review",
    description:
      "Technical, security, privacy, clinical and operational approval independently recorded.",
  },
  {
    title: "Controlled operation",
    description:
      "Monitoring, support, incident ownership, reconciliation, change control and rollback approved.",
  },
];

export default function TestingReleaseSection() {
  return (
    <DocSection
      id="testing-release"
      title="Testing and release readiness"
      description="No public test or production access is verified for this page."
      image="testing-release.webp"
      imageAlt="Engineer working on a laptop among laboratory equipment"
    >
      <ul className="grid grid-cols-1 gap-[11px] sm:grid-cols-2 xl:grid-cols-3">
        {EXPECTATIONS.map((item) => (
          <li key={item.title} className={`${CARD} px-[18px] pb-[15px] pt-[15px]`}>
            <h3
              className={`${POPPINS} text-[15.5px] font-semibold leading-[25px] text-[#0F1222]`}
            >
              {item.title}
            </h3>
            <p className="mt-[3px] text-[14px] leading-[25.4px] text-[#4A5068]">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
      <Callout tone="dark" icon={SquareTerminal} label="No live console">
        No Try-It button, connectivity tester, token generator, credential form
        or network execution on this page.
      </Callout>
    </DocSection>
  );
}
