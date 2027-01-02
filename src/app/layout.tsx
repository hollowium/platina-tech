import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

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
    icon: [{ url: "/images/platina-logo.jpg", type: "image/jpeg" }],
    shortcut: "/images/platina-logo.jpg",
    apple: "/images/platina-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${jetbrainsMono.variable} bg-black text-white antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
