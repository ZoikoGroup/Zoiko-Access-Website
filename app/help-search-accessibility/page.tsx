import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import { HelpSearchAccessibilityClient } from "@/components/help-search-accessibility";
import { fontInter } from "@/components/help-search-accessibility/fonts";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-hsa-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-hsa-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-hsa-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Help Search — Accessibility | Zoiko Access",
  description:
    "Find reviewed public guidance about accessibility, assistive technology, keyboard navigation, and verified alternatives on Zoiko Access.",
};

export default function HelpSearchAccessibilityPage() {
  return (
    <main
      className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable} ${fontInter} w-full bg-white`}
    >
      <HelpSearchAccessibilityClient />
    </main>
  );
}
