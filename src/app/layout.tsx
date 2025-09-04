import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ErrorBoundary from "@/components/ui/ErrorBoundary";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Global Finder: Explore Countries Worldwide",
  description:
    "Discover detailed information about any country in the world. Get real-time data, weather, currency rates, and more with Global Finder.",
  keywords:
    "countries, world data, weather, currency converter, country comparison, geography, population, travel information, global statistics",
  authors: [{ name: "Hypacode - Sodiq Atiku (Hatykuxordik)" }],
  creator: "Hypacode - Sodiq Atiku (Hatykuxordik)",
  publisher: "Hypacode - Sodiq Atiku (Hatykuxordik)",
  robots: "index, follow",
  openGraph: {
    title: "Global Finder: Explore Countries Worldwide",
    description:
      "Discover detailed information about any country in the world. Get real-time data, weather, currency rates, and more.",
    type: "website",
    locale: "en_US",
    siteName: "Global Finder",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Finder: Explore Countries Worldwide",
    description:
      "Discover detailed information about any country in the world. Get real-time data, weather, currency rates, and more.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#3b82f6" },
    { media: "(prefers-color-scheme: dark)", color: "#1e40af" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${poppins.variable} font-poppins antialiased`}>
        <ThemeProvider>
          <ErrorBoundary>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </ErrorBoundary>
        </ThemeProvider>
      </body>
    </html>
  );
}
