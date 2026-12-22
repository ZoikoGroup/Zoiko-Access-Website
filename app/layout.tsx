import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar/Navbar";
import Footer from "@/components/layout/footer/Footer";
import CareikoWidget from "@/components/careiko/CareikoWidget";
import { SitePreferencesProvider } from "@/components/layout/SitePreferencesContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zoiko Access | Healthcare Access & Navigation Platform",
  description: "Zoiko Access | Home Page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SitePreferencesProvider>
          <Navbar />
          {children}
          <Footer />
        </SitePreferencesProvider>
        <CareikoWidget />
        <noscript>
          <p style={{ padding: "1rem", textAlign: "center" }}>
            The Careiko chat needs JavaScript. Visit the{" "}
            <a href="/help-center">Zoiko Access help centre</a> for contact options.
          </p>
        </noscript>
      </body>
    </html>
  );
}
