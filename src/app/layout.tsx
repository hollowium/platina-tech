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
  "Platina Tech designs and delivers management software, AI solutions, process automation, custom software, and hardware for industrial, enterprise, and small business clients.";

export const metadata: Metadata = {
  metadataBase: new URL("https://platina.tech"),
  title: {
    default: "Platina Tech — Software, AI & Automation",
    template: "%s · Platina Tech",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "management software",
    "AI solutions",
    "process automation",
    "custom software",
    "hardware",
    "Platina Tech",
  ],
  authors: [{ name: "Platina Tech" }],
  openGraph: {
    title: "Platina Tech — Software, AI & Automation",
    description: SITE_DESCRIPTION,
    url: "https://platina.tech",
    siteName: "Platina Tech",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Platina Tech — Software, AI & Automation",
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
