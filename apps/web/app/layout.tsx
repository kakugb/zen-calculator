import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import I18nProvider from "@/components/I18nProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Zen Calculator — Free Online Calculators",
  description:
    "Free, fast and simple online calculators for finance, health, maths, physics, construction, statistics and everyday life. No sign-up, no clutter.",
  keywords: [
    "calculator",
    "free calculator",
    "online calculator",
    "BMI calculator",
    "loan calculator",
    "mortgage calculator",
  ],
  openGraph: {
    title: "Zen Calculator — Free Online Calculators",
    description:
      "Free, fast and simple online calculators for finance, health, maths, physics, construction, statistics and everyday life.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Zen Calculator — Free Online Calculators",
    description:
      "Free, fast and simple online calculators for finance, health, maths, physics, construction, statistics and everyday life.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body
        className={`${inter.variable} flex min-h-screen flex-col bg-cream font-sans text-ink`}
      >
        <I18nProvider>
          <div
            className="h-1 w-full bg-gradient-to-r from-sage-600 via-sage-300 to-sage-700"
            aria-hidden="true"
          />
          <Header />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
            {children}
          </main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
