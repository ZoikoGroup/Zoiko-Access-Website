import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import { HelpSearchRecordsClient } from "@/components/help-search-records";
import { fontInter } from "@/components/help-search-records/fonts";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-hsr-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-hsr-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-hsr-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Help Search — Records | Zoiko Access",
  description:
    "Find reviewed public guidance about health records on Zoiko Access. Public search explains concepts like ownership, access, and retention and never accesses records.",
};

export default function HelpSearchRecordsPage() {
  return (
    <main
      className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable} ${fontInter} w-full bg-[#fffdf8]`}
    >
      <HelpSearchRecordsClient />
    </main>
  );
}
