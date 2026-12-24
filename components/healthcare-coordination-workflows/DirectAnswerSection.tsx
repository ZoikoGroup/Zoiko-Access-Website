export default function DirectAnswerSection() {
  return (
    <section className="w-full bg-white py-[64px] md:py-[80px]">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex items-center gap-2.5 mb-5">
          <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
          <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
            Direct answer
          </span>
        </div>

        {/* Seamless Two-Panel Card matching Figma */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_401px] rounded-[18px] overflow-hidden border border-[#E3E8F1] shadow-[0px_14px_34px_-18px_rgba(36,59,115,0.14)]">
          {/* Left White Panel */}
          <div className="bg-white p-8 lg:px-[36px] lg:py-[40px] flex flex-col justify-center min-w-0">
            <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-4">
              What are healthcare coordination
              <br className="hidden lg:inline" /> workflows?
            </h2>
            <p className="text-[16px] font-normal leading-[25.6px] text-[#273444] xl:whitespace-nowrap">
              A healthcare coordination workflow describes steps, responsibilities and handoffs between
              <br className="hidden lg:inline" /> authorized teams or systems. Zoiko Access is designed to help make these steps understandable
              <br className="hidden lg:inline" /> and, where independently approved, coordinate defined exchanges. The responsible organization
              <br className="hidden lg:inline" /> or clinician retains decision authority and control of its records.
            </p>
          </div>

          {/* Right Persistent Note Panel */}
          <div
            className="p-8 lg:p-[36px] text-white flex flex-col justify-center"
            style={{
              background:
                "linear-gradient(160deg, rgba(36, 59, 115, 1) 0%, rgba(52, 48, 122, 1) 100%)",
            }}
          >
            <div className="inline-flex self-start items-center px-[12px] py-[4px] rounded-full bg-white/10 border border-white/15 mb-4">
              <span className="text-[12px] font-semibold leading-[19.2px] text-white">
                Persistent note
              </span>
            </div>
            <h3 className="text-[18px] font-semibold leading-[24.3px] tracking-[-0.02em] text-white mb-2.5">
              All examples are illustrative
            </h3>
            <p className="text-[14.5px] font-normal leading-[23.2px] text-[#D6DBF0]">
              They do not show actual patient
              <br className="hidden lg:inline" /> information, actual system
              connections
              <br className="hidden lg:inline" /> or local availability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
