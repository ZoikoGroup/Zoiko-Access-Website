import { Poppins } from "next/font/google";

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-gph-poppins",
  display: "swap",
});

export const fontPoppins = "font-[family-name:var(--font-gph-poppins)]";
