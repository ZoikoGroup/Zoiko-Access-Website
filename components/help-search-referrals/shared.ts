export const ASSETS = "/help-search-referrals";
export const POPPINS = "font-[family-name:var(--font-poppins)]";
export const CONTAINER = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]";

/** Moves focus and the viewport to the results heading after new results load. */
export function revealHeading(heading: HTMLHeadingElement | null) {
  heading?.focus({ preventScroll: true });
  heading?.scrollIntoView({ block: "start" });
}
