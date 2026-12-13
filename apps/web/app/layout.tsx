import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#141e17" },
  ],
};

/**
 * Runs before first paint: applies the saved theme (or the system
 * preference on a first visit) so there is never a flash of the wrong
 * theme. Keep the storage key in sync with components/ThemeToggle.tsx.
 */
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("zen-theme");var dark=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(dark){document.documentElement.classList.add("dark");}document.documentElement.style.colorScheme=dark?"dark":"light";}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the inline script above may add the `dark`
    // class (and color-scheme) before React hydrates.
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        className={`${inter.variable} flex min-h-screen flex-col bg-cream dark:bg-night-900 font-sans text-ink dark:text-parchment`}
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
