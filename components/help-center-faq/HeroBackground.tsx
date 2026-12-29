const LINES = Array.from({ length: 9 }, (_, index) => index * 9);

/** Decorative gradient, waves and dots. It ends behind the shortcut cards. */
export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-[58px] top-0 -z-10 overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(45% 60% at 0% 88%, #B9D6FD 0%, transparent 100%), radial-gradient(45% 55% at 100% 85%, #EFCBFA 0%, transparent 100%), radial-gradient(45% 60% at 88% 0%, #DDD0FD 0%, transparent 100%), linear-gradient(100deg, #E3EFFE 0%, #F1ECFE 55%, #EBDCFD 100%)",
      }}
    >
      <svg
        viewBox="0 0 1536 714"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 h-full w-full"
      >
        <path d="M0 482C170 470 300 560 470 640S700 700 760 714H0Z" fill="#fff" fillOpacity=".16" />
        <path d="M0 482C170 470 300 560 470 640S700 700 760 714" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
        <path d="M0 670C160 590 340 580 520 660L620 714H0Z" fill="#8DB8F8" fillOpacity=".25" />
        <path d="M860 660C1100 560 1330 470 1536 355V714H760Z" fill="#fff" fillOpacity=".2" />
        <path d="M860 660C1100 560 1400 420 1536 165" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
        <g stroke="#fff" strokeOpacity=".45">
          {LINES.map((offset) => (
            <path
              key={offset}
              d={`M${380 + offset} ${640 + offset}C520 ${530 + offset} 760 ${510 + offset} 960 ${600 + offset}`}
            />
          ))}
          {LINES.map((offset) => (
            <path key={offset} d={`M${1390 + offset} 0Q${1440 + offset} 90 1536 ${150 - offset}`} />
          ))}
        </g>
      </svg>
      <div className="absolute left-0 top-0 h-[150px] w-[190px] bg-[radial-gradient(#fff_2px,transparent_2.5px)] [background-size:17px_17px] [mask-image:linear-gradient(135deg,#000,transparent_70%)]" />
      <div className="absolute bottom-0 right-0 h-[200px] w-[170px] bg-[radial-gradient(#fff_2px,transparent_2.5px)] [background-size:17px_17px] [mask-image:linear-gradient(315deg,#000,transparent_75%)]" />
    </div>
  );
}
