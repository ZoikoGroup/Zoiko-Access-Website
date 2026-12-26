import { fontPoppins } from "./fonts";
import { SheetHeader, constellationBgStyle } from "./ui";

const DIMENSIONS = [
  {
    title: "Patient identity",
    description:
      "Verified source identity and approved matching; mismatch stays unresolved.",
    note: "Public page: no identifier, credential or record verification.",
    highlighted: false,
  },
  {
    title: "Care location",
    description:
      "Declared care context; validity and market relevance checked independently.",
    note: "Public page: optional coarse preference; not residency or entitlement.",
    highlighted: false,
  },
  {
    title: "Tenant",
    description:
      "Authorized institution and tenant scope; isolation checked at service boundary.",
    note: "Public page: no tenant selector, login or discovery.",
    highlighted: false,
  },
  {
    title: "Authorization",
    description:
      "Actor, purpose, resource, action, scope, delegation and current permission verified.",
    note: "Public page: no permission grant, consent capture or task access.",
    highlighted: true,
  },
] as const;

const FAILURE_RULES = [
  {
    title: "Tenant known, permission missing",
    body: "No access inferred; deny.",
  },
  {
    title: "Location changed",
    body: "Re-evaluate context only; never switch identity or tenant.",
  },
  {
    title: "Identity mismatch / stale delegation",
    body: "No unsafe merge or assumed access.",
  },
  {
    title: "Unknown authority",
    body: "No private operation or public claim.",
  },
] as const;

export default function IdentityBoundaries() {
  return (
    <section
      id="identity"
      style={constellationBgStyle}
      className={`scroll-mt-28 border-t border-[#E3E8F1] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="05"
          badge="IDENTITY"
          title="Identity, location, tenant and permission are not interchangeable."
          lead="Where an authorized service exists, each dimension must be verified independently. A preference or affiliation does not establish access."
          imageSrc="/technology-adoption/circle-identity.webp"
          imageAlt="Identity, tenant, and authorization boundaries"
          imageSide="left"
        />

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-12">
          {/* Left Venn diagram */}
          <div className="relative mx-auto flex h-[340px] w-full max-w-[360px] items-center justify-center sm:h-[400px] sm:max-w-[420px]">
            <div className="relative h-full w-full rounded-[205px] border-[1.6px] border-dashed border-[#7657E8]">
              <span className="absolute left-1/2 -top-3.5 -translate-x-1/2 bg-[#7657E8] px-3 py-1 text-[11px] font-bold uppercase leading-[18.15px] tracking-[0.1em] text-white">
                AUTHORIZATION
              </span>

              {/* Identity circle */}
              <div className="absolute left-[8%] top-[15%] flex h-[165px] w-[165px] items-center justify-center rounded-full bg-[#4267D5]/22 pr-8 text-center sm:left-[60px] sm:top-[60px] sm:h-[190px] sm:w-[190px] sm:pr-12">
                <div>
                  <p className="text-[14px] font-bold leading-[23.1px] text-[#243B73]">
                    Identity
                  </p>
                  <p className="text-[11.5px] font-medium leading-[18.98px] text-[#5B6678]">
                    Who is the person?
                  </p>
                </div>
              </div>

              {/* Tenant circle */}
              <div className="absolute right-[8%] top-[15%] flex h-[165px] w-[165px] items-center justify-center rounded-full bg-[#7657E8]/22 pl-8 text-center sm:left-[170px] sm:top-[60px] sm:h-[190px] sm:w-[190px] sm:pl-12">
                <div>
                  <p className="text-[14px] font-bold leading-[23.1px] text-[#243B73]">
                    Tenant
                  </p>
                  <p className="mx-auto max-w-[110px] text-[11.5px] font-medium leading-[18.98px] text-[#5B6678]">
                    Which institution scope?
                  </p>
                </div>
              </div>

              {/* Location circle */}
              <div className="absolute bottom-[10%] left-1/2 flex h-[165px] w-[165px] -translate-x-1/2 items-center justify-center rounded-full bg-[#F3C76B]/35 pt-10 text-center sm:top-[170px] sm:h-[190px] sm:w-[190px] sm:pt-12">
                <div>
                  <p className="text-[14px] font-bold leading-[23.1px] text-[#243B73]">
                    Location
                  </p>
                  <p className="mx-auto max-w-[110px] text-[11.5px] font-medium leading-[18.98px] text-[#5B6678]">
                    What is the care context?
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 dimension cards */}
          <div className="space-y-2.5">
            {DIMENSIONS.map((item) => (
              <div
                key={item.title}
                className={`border px-[18px] py-4 ${
                  item.highlighted
                    ? "border-[#7657E8] bg-[#F7F5FF]"
                    : "border-[#E3E8F1] bg-white"
                }`}
              >
                <h3 className="text-[15px] font-bold leading-[24.75px] text-[#243B73]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13.5px] leading-[22.27px] text-[#5B6678]">
                  {item.description}
                </p>
                <p className="mt-1 text-[12.5px] leading-[20.63px] text-[#A86A12]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom 4 fail-closed danger strips */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FAILURE_RULES.map((rule) => (
            <div key={rule.title} className="bg-[#FDECEB] p-3.5">
              <p className="text-[13.5px] font-bold leading-[22.27px] text-[#B93A34]">
                {rule.title}
              </p>
              <p className="mt-1 text-[12.5px] leading-[20.63px] text-[#7A2925]">
                {rule.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
