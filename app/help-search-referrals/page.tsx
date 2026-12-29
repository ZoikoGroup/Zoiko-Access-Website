import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { HelpSearch, RelatedGuidance } from "@/components/help-search-referrals";

const inter = Inter({ subsets: ["latin"] });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Help search: referrals | Zoiko Access",
  description:
    "Find public guidance about referrals and using Zoiko Access. This search does not look up personal referrals or appointments.",
};

export default function HelpSearchReferralsPage() {
  return (
    <main className={`${inter.className} ${poppins.variable} w-full bg-white`}>
      <HelpSearch />
      <RelatedGuidance />
    </main>
  );
}
