const TICKER_ITEMS = [
  "Clinical responsibility stays with clinicians",
  "Purpose before access",
  "Evidence before status",
  "Delivery is not a decision",
  "Location is not eligibility",
  "No seals without scope",
  "Help routes only when verified",
];

export default function PrinciplesTicker() {
  return (
    <div
      aria-label="Trust principles summary"
      className="w-full overflow-hidden border-t border-[#2A2F66] bg-[#14183A] py-[18px]"
    >
      <div className="flex w-max items-center gap-[44px] px-[24px] overflow-x-auto no-scrollbar mx-auto max-w-full">
        {TICKER_ITEMS.map((item) => (
          <div
            key={item}
            className="inline-flex shrink-0 items-center gap-[12px] text-[14px] font-medium leading-[23px] whitespace-nowrap"
          >
            <span aria-hidden="true" className="text-[#7FE3C9]">
              ✦
            </span>
            <span className="text-[#C9CDE6]">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
