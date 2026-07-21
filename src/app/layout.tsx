import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const SITE_DESCRIPTION =
  "BlackBee Solutions is a digital solutions studio building websites, AI chatbots, business automations, and blog automation for startups and growing businesses.";

export const metadata: Metadata = {
  metadataBase: new URL("https://blackbee.solutions"),
  title: {
    default: "BlackBee Solutions — Digital Solutions Studio",
    template: "%s · BlackBee Solutions",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "website design",
    "website development",
    "AI chatbot integration",
    "business process automation",
    "blog automation",
    "digital studio",
    "BlackBee Solutions",
  ],
  authors: [{ name: "BlackBee Solutions" }],
  openGraph: {
    title: "BlackBee Solutions — Digital Solutions Studio",
    description: SITE_DESCRIPTION,
    url: "https://blackbee.solutions",
    siteName: "BlackBee Solutions",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BlackBee Solutions — Digital Solutions Studio",
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
