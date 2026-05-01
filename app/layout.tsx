import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://memreel.ai";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "memreel — The lives we keep.",
    template: "%s · memreel",
  },
  description:
    "memreel is the AI memory company. AI-restored archives, reverent tribute reels, and a private memory agent — for the people we love.",
  applicationName: "memreel",
  keywords: [
    "memorial video",
    "tribute video",
    "AI photo restoration",
    "memory agent",
    "legacy",
    "obituary video",
  ],
  authors: [{ name: "memreel" }],
  openGraph: {
    type: "website",
    siteName: "memreel",
    title: "memreel — The lives we keep.",
    description:
      "AI-restored archives, reverent tribute reels, and a private memory agent — for the people we love.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "memreel — The lives we keep.",
    description:
      "AI-restored archives, reverent tribute reels, and a private memory agent.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1b3a",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
