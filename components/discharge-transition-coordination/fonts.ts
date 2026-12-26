import { JetBrains_Mono, Poppins } from "next/font/google";

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-dtc-poppins",
  display: "swap",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dtc-mono",
  display: "swap",
});

export const fontPoppins = "font-[family-name:var(--font-dtc-poppins)]";
export const fontMono = "font-[family-name:var(--font-dtc-mono)]";
