import { JUMP_NAV_ITEMS } from "./data";

export default function JumpNavBar() {
  return (
    <nav
      aria-label="On this page"
      className="w-full bg-[#243B73] overflow-x-auto"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-3.5 flex items-center justify-start lg:justify-between gap-5 min-w-max">
        {JUMP_NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-[12.5px] font-normal leading-[20px] text-[#C9D3F2] hover:text-white transition-colors whitespace-nowrap"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
