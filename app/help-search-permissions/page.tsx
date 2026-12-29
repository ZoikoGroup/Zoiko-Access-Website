import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import { HelpSearchClient } from "@/components/help-search-permissions";
import { fontInter } from "@/components/help-search-permissions/fonts";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hsp-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-hsp-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-hsp-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Help Search — Permissions | Zoiko Access",
  description:
    "Find reviewed public guidance about permissions on Zoiko Access. Public search explains roles and concepts and never reads, checks, or changes account permissions.",
};

export default function HelpSearchPermissionsPage() {
  return (
    <main
      className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable} ${fontInter} w-full bg-white`}
    >
      <HelpSearchClient />
    </main>
  );
}
